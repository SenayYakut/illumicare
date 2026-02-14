import { PatientInput, MiniMaxMessage } from "@/types";
import { PolicyChunk } from "@/types";

const OPENAI_API_URL = "https://api.openai.com/v1/chat/completions";

export async function callMiniMax(messages: MiniMaxMessage[]): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not set");
  }

  const response = await fetch(OPENAI_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages,
      max_tokens: 2048,
      temperature: 0.3,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`OpenAI API error (${response.status}): ${errorText}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || "";
}

export function buildAnalysisPrompt(
  input: PatientInput,
  policyContext: string
): MiniMaxMessage[] {
  const systemPrompt = `You are IllumiCare, an AI healthcare cost transparency assistant. You help doctors understand insurance coverage for their patients.

Given patient information and relevant insurance policy excerpts, analyze the coverage and provide a structured JSON response.

You MUST respond with ONLY valid JSON in this exact format:
{
  "coverageLikelihood": "high" | "medium" | "low",
  "estimatedCost": {
    "totalCost": number,
    "insurancePays": number,
    "patientPays": number,
    "deductibleRemaining": number
  },
  "priorAuthRequired": boolean,
  "priorAuthDetails": "string or null",
  "alternatives": [
    {
      "procedureName": "string",
      "estimatedCost": number,
      "coverageLikelihood": "high" | "medium" | "low",
      "reasoning": "string"
    }
  ],
  "patientExplanation": "A clear, simple explanation for the patient about their coverage and costs",
  "reportDraft": "A professional summary report for the doctor's records"
}

Be accurate based on the policy data provided. If unsure, indicate medium likelihood and note the uncertainty in the explanation.`;

  const userPrompt = `Patient Information:
- Age: ${input.patientAge}
- Diagnosis: ${input.diagnosis}
- Procedure: ${input.procedureName} (CPT: ${input.procedureCode})
- Insurance: ${input.insuranceProvider} (${input.planType})
${input.additionalNotes ? `- Additional Notes: ${input.additionalNotes}` : ""}

Relevant Insurance Policy Sections:
${policyContext}

Analyze this case and provide the structured JSON response.`;

  return [
    { role: "system", content: systemPrompt },
    { role: "user", content: userPrompt },
  ];
}
