import { NextRequest, NextResponse } from "next/server";
import { PatientInput, AnalysisResult } from "@/types";
import { retrieveRelevantPolicies, buildContextFromChunks } from "@/lib/rag";
import { callMiniMax, buildAnalysisPrompt } from "@/lib/minimax";

export async function POST(request: NextRequest) {
  try {
    const input: PatientInput = await request.json();

    if (!input.procedureName || !input.insuranceProvider || !input.diagnosis) {
      return NextResponse.json(
        { error: "Missing required fields: procedureName, insuranceProvider, diagnosis" },
        { status: 400 }
      );
    }

    // Step 1: Retrieve relevant policy chunks via RAG
    const relevantChunks = retrieveRelevantPolicies(input);
    const policyContext = buildContextFromChunks(relevantChunks);

    // Step 2: Build prompt and call MiniMax
    const messages = buildAnalysisPrompt(input, policyContext);
    const llmResponse = await callMiniMax(messages);

    // Step 3: Parse the JSON response
    let analysis;
    try {
      const jsonMatch = llmResponse.match(/```(?:json)?\s*([\s\S]*?)```/) || [null, llmResponse];
      const jsonStr = jsonMatch[1]?.trim() || llmResponse.trim();
      analysis = JSON.parse(jsonStr);
    } catch {
      console.error("Failed to parse LLM response:", llmResponse);
      return NextResponse.json(
        { error: "Failed to parse analysis response. Please try again." },
        { status: 500 }
      );
    }

    // Step 4: Build the full result
    const result: AnalysisResult = {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      patientInput: input,
      coverageLikelihood: analysis.coverageLikelihood || "medium",
      estimatedCost: analysis.estimatedCost || {
        totalCost: 0,
        insurancePays: 0,
        patientPays: 0,
        deductibleRemaining: 0,
      },
      priorAuthRequired: analysis.priorAuthRequired ?? false,
      priorAuthDetails: analysis.priorAuthDetails || undefined,
      alternatives: analysis.alternatives || [],
      patientExplanation: analysis.patientExplanation || "Analysis could not be completed.",
      reportDraft: analysis.reportDraft || "Report generation failed.",
      relevantPolicySections: relevantChunks.map((c) => `${c.provider} - ${c.section}`),
      status: "pending",
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error("Analysis error:", error);
    const message = error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
