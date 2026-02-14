"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnalysisResult } from "@/types";
import ResultsDisplay from "@/components/ResultsDisplay";
import ApprovalButtons from "@/components/ApprovalButtons";

export default function ResultsPage() {
  const router = useRouter();
  const [result, setResult] = useState<AnalysisResult | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("analysisResult");
    if (stored) {
      setResult(JSON.parse(stored));
    }
  }, []);

  const handleStatusChange = (updated: AnalysisResult) => {
    setResult(updated);
    sessionStorage.setItem("analysisResult", JSON.stringify(updated));
  };

  if (!result) {
    return (
      <div className="text-center py-16">
        <p className="text-slate-500 mb-4">No analysis results found.</p>
        <button
          onClick={() => router.push("/")}
          className="text-teal-600 font-medium hover:text-teal-700"
        >
          Start a new analysis
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Analysis Results</h1>
          <p className="text-sm text-slate-500 mt-1">
            {result.patientInput.procedureName} &mdash; {result.patientInput.insuranceProvider}
          </p>
        </div>
        <button
          onClick={() => router.push("/")}
          className="text-sm text-teal-600 hover:text-teal-700 font-medium"
        >
          New Analysis
        </button>
      </div>

      <ApprovalButtons result={result} onStatusChange={handleStatusChange} />

      <div className="mt-6">
        <ResultsDisplay result={result} />
      </div>
    </div>
  );
}
