export interface PatientInput {
  patientAge: number;
  diagnosis: string;
  procedureCode: string;
  procedureName: string;
  insuranceProvider: string;
  planType: string;
  additionalNotes?: string;
}

export interface AnalysisResult {
  id: string;
  timestamp: string;
  patientInput: PatientInput;
  coverageLikelihood: "high" | "medium" | "low";
  estimatedCost: {
    totalCost: number;
    insurancePays: number;
    patientPays: number;
    deductibleRemaining: number;
  };
  priorAuthRequired: boolean;
  priorAuthDetails?: string;
  alternatives: Alternative[];
  patientExplanation: string;
  reportDraft: string;
  relevantPolicySections: string[];
  status: "pending" | "approved" | "edited";
}

export interface Alternative {
  procedureName: string;
  estimatedCost: number;
  coverageLikelihood: "high" | "medium" | "low";
  reasoning: string;
}

export interface PolicyChunk {
  id: string;
  provider: string;
  section: string;
  content: string;
  keywords: string[];
}

export interface VectorEntry {
  chunk: PolicyChunk;
  vector: number[];
}

export interface MiniMaxMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface UploadResult {
  success: boolean;
  chunksAdded: number;
  fileName: string;
}
