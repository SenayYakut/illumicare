"use client";

import { useState } from "react";
import { AnalysisResult } from "@/types";

interface Props {
  result: AnalysisResult;
  onStatusChange: (result: AnalysisResult) => void;
}

export default function ApprovalButtons({ result, onStatusChange }: Props) {
  const [editing, setEditing] = useState(false);
  const [editedExplanation, setEditedExplanation] = useState(result.patientExplanation);

  const handleApprove = () => {
    onStatusChange({ ...result, status: "approved" });
  };

  const handleSaveEdit = () => {
    onStatusChange({
      ...result,
      patientExplanation: editedExplanation,
      status: "edited",
    });
    setEditing(false);
  };

  if (result.status === "approved") {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
          <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="text-green-800 font-semibold">Report Approved</p>
        <p className="text-green-600 text-sm mt-1">This report has been finalized by the physician.</p>
      </div>
    );
  }

  if (result.status === "edited") {
    return (
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
          <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </div>
        <p className="text-blue-800 font-semibold">Report Edited & Finalized</p>
        <p className="text-blue-600 text-sm mt-1">This report was modified and finalized by the physician.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {editing ? (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-3">Edit Patient Explanation</h3>
          <textarea
            value={editedExplanation}
            onChange={(e) => setEditedExplanation(e.target.value)}
            rows={6}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-colors resize-none text-sm"
          />
          <div className="flex gap-3 mt-4">
            <button
              onClick={handleSaveEdit}
              className="flex-1 bg-blue-600 text-white font-semibold py-2.5 px-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Save & Finalize
            </button>
            <button
              onClick={() => {
                setEditing(false);
                setEditedExplanation(result.patientExplanation);
              }}
              className="px-4 py-2.5 border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex gap-3">
          <button
            onClick={handleApprove}
            className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all"
          >
            Approve Report
          </button>
          <button
            onClick={() => setEditing(true)}
            className="flex-1 border-2 border-slate-300 text-slate-700 font-semibold py-3 px-6 rounded-lg hover:bg-slate-50 hover:border-slate-400 transition-all"
          >
            Edit Before Approving
          </button>
        </div>
      )}
    </div>
  );
}
