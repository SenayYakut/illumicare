import { PatientInput, PolicyChunk } from "@/types";
import { vectorStore } from "./vectorStore";
import { samplePolicies } from "./policyData";

let initialized = false;

export function initializeRAG() {
  if (initialized) return;
  vectorStore.addChunks(samplePolicies);
  initialized = true;
}

export function retrieveRelevantPolicies(input: PatientInput, topK: number = 5): PolicyChunk[] {
  initializeRAG();

  const query = [
    input.procedureName,
    input.procedureCode,
    input.diagnosis,
    input.insuranceProvider,
    input.planType,
    input.additionalNotes || "",
  ].join(" ");

  return vectorStore.search(query, topK, input.insuranceProvider);
}

export function buildContextFromChunks(chunks: PolicyChunk[]): string {
  return chunks
    .map((c) => `[${c.provider} - ${c.section}]\n${c.content}`)
    .join("\n\n---\n\n");
}

export function chunkText(
  text: string,
  provider: string,
  fileName: string
): PolicyChunk[] {
  const paragraphs = text.split(/\n{2,}/);
  const chunks: PolicyChunk[] = [];

  let currentSection = "General";
  let chunkIndex = 0;

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed || trimmed.length < 20) continue;

    if (trimmed.length < 80 && !trimmed.endsWith(".")) {
      currentSection = trimmed;
      continue;
    }

    const keywords = extractKeywords(trimmed);
    chunks.push({
      id: `${fileName}-${chunkIndex++}`,
      provider,
      section: currentSection,
      content: trimmed,
      keywords,
    });
  }

  return chunks;
}

function extractKeywords(text: string): string[] {
  const medicalTerms = [
    "mri", "ct scan", "surgery", "therapy", "physical therapy",
    "knee replacement", "hip replacement", "deductible", "copay",
    "prior authorization", "imaging", "diagnostic", "prescription",
    "emergency", "preventive", "rehabilitation", "mental health",
    "outpatient", "inpatient", "specialist", "radiology",
    "mammogram", "colonoscopy", "vaccination", "laboratory",
  ];

  const lower = text.toLowerCase();
  return medicalTerms.filter((term) => lower.includes(term));
}
