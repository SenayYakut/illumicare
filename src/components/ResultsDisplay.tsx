"use client";

import { AnalysisResult } from "@/types";

interface Props {
  result: AnalysisResult;
}

function CoverageBadge({ likelihood }: { likelihood: string }) {
  const colors = {
    high: "bg-green-100 text-green-800 border-green-200",
    medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
    low: "bg-red-100 text-red-800 border-red-200",
  };
  const color = colors[likelihood as keyof typeof colors] || colors.medium;

  return (
    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${color}`}>
      {likelihood.charAt(0).toUpperCase() + likelihood.slice(1)} Likelihood
    </span>
  );
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);
}

export default function ResultsDisplay({ result }: Props) {
  const { patientInput } = result;
  const insurancePct = result.estimatedCost.totalCost > 0
    ? Math.round((result.estimatedCost.insurancePays / result.estimatedCost.totalCost) * 100)
    : 0;
  const patientPct = 100 - insurancePct;

  return (
    <div className="space-y-6">
      {/* Patient & Procedure Summary */}
      <div className="bg-gradient-to-br from-teal-600 to-emerald-700 rounded-xl shadow-sm p-6 text-white">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          Patient & Procedure Details
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div>
            <p className="text-teal-200 text-xs uppercase tracking-wide">Patient Age</p>
            <p className="text-lg font-semibold">{patientInput.patientAge} years old</p>
          </div>
          <div>
            <p className="text-teal-200 text-xs uppercase tracking-wide">Insurance Provider</p>
            <p className="text-lg font-semibold">{patientInput.insuranceProvider}</p>
          </div>
          <div>
            <p className="text-teal-200 text-xs uppercase tracking-wide">Plan Type</p>
            <p className="text-lg font-semibold">{patientInput.planType}</p>
          </div>
          <div>
            <p className="text-teal-200 text-xs uppercase tracking-wide">Procedure</p>
            <p className="text-lg font-semibold">{patientInput.procedureName}</p>
          </div>
          <div>
            <p className="text-teal-200 text-xs uppercase tracking-wide">CPT Code</p>
            <p className="text-lg font-semibold">{patientInput.procedureCode}</p>
          </div>
          <div>
            <p className="text-teal-200 text-xs uppercase tracking-wide">Diagnosis</p>
            <p className="text-lg font-semibold">{patientInput.diagnosis}</p>
          </div>
          {patientInput.additionalNotes && (
            <div className="col-span-2 md:col-span-3">
              <p className="text-teal-200 text-xs uppercase tracking-wide">Additional Notes</p>
              <p className="text-sm mt-0.5">{patientInput.additionalNotes}</p>
            </div>
          )}
        </div>
      </div>

      {/* Coverage Overview */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-800">Coverage Analysis</h2>
          <CoverageBadge likelihood={result.coverageLikelihood} />
        </div>

        {/* Visual cost breakdown bar */}
        <div className="mb-5">
          <div className="flex justify-between text-xs text-slate-500 mb-1">
            <span>Insurance: {insurancePct}%</span>
            <span>Patient: {patientPct}%</span>
          </div>
          <div className="w-full h-5 rounded-full bg-slate-100 overflow-hidden flex">
            <div
              className="bg-gradient-to-r from-teal-500 to-emerald-500 h-full rounded-l-full transition-all"
              style={{ width: `${insurancePct}%` }}
            />
            <div
              className="bg-gradient-to-r from-amber-400 to-orange-400 h-full rounded-r-full transition-all"
              style={{ width: `${patientPct}%` }}
            />
          </div>
          <div className="flex justify-between text-xs mt-1">
            <span className="text-teal-600 font-medium">{formatCurrency(result.estimatedCost.insurancePays)}</span>
            <span className="font-medium text-slate-800">Total: {formatCurrency(result.estimatedCost.totalCost)}</span>
            <span className="text-amber-600 font-medium">{formatCurrency(result.estimatedCost.patientPays)}</span>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-50 rounded-lg p-4">
            <p className="text-xs text-slate-500 uppercase tracking-wide">Total Cost</p>
            <p className="text-xl font-bold text-slate-800">{formatCurrency(result.estimatedCost.totalCost)}</p>
          </div>
          <div className="bg-teal-50 rounded-lg p-4">
            <p className="text-xs text-teal-600 uppercase tracking-wide">Insurance Pays</p>
            <p className="text-xl font-bold text-teal-700">{formatCurrency(result.estimatedCost.insurancePays)}</p>
          </div>
          <div className="bg-amber-50 rounded-lg p-4">
            <p className="text-xs text-amber-600 uppercase tracking-wide">Patient Pays</p>
            <p className="text-xl font-bold text-amber-700">{formatCurrency(result.estimatedCost.patientPays)}</p>
          </div>
          <div className="bg-slate-50 rounded-lg p-4">
            <p className="text-xs text-slate-500 uppercase tracking-wide">Deductible Left</p>
            <p className="text-xl font-bold text-slate-800">{formatCurrency(result.estimatedCost.deductibleRemaining)}</p>
          </div>
        </div>
      </div>

      {/* Prior Authorization */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <h2 className="text-lg font-semibold text-slate-800 mb-3">Prior Authorization</h2>
        <div className={`flex items-center gap-2 ${result.priorAuthRequired ? "text-amber-700" : "text-green-700"}`}>
          <span className={`w-3 h-3 rounded-full ${result.priorAuthRequired ? "bg-amber-500" : "bg-green-500"}`} />
          <span className="font-medium">
            {result.priorAuthRequired ? "Required" : "Not Required"}
          </span>
        </div>
        {result.priorAuthDetails && (
          <p className="mt-2 text-sm text-slate-600">{result.priorAuthDetails}</p>
        )}
      </div>

      {/* Patient Explanation */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <h2 className="text-lg font-semibold text-slate-800 mb-3">Patient Explanation</h2>
        <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">{result.patientExplanation}</p>
      </div>

      {/* Alternatives */}
      {result.alternatives.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">Alternative Options</h2>
          <div className="space-y-3">
            {result.alternatives.map((alt, i) => (
              <div key={i} className="border border-slate-100 rounded-lg p-4 bg-slate-50">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-slate-800">{alt.procedureName}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-slate-600">{formatCurrency(alt.estimatedCost)}</span>
                    <CoverageBadge likelihood={alt.coverageLikelihood} />
                  </div>
                </div>
                <p className="text-sm text-slate-500">{alt.reasoning}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Report Draft */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <h2 className="text-lg font-semibold text-slate-800 mb-3">Report Draft</h2>
        <div className="bg-slate-50 rounded-lg p-4 text-sm text-slate-700 leading-relaxed whitespace-pre-wrap font-mono">
          {result.reportDraft}
        </div>
      </div>

      {/* Policy Sources */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <h2 className="text-lg font-semibold text-slate-800 mb-3">Policy Sources Referenced</h2>
        <ul className="space-y-1">
          {result.relevantPolicySections.map((section, i) => (
            <li key={i} className="text-sm text-slate-500 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
              {section}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
