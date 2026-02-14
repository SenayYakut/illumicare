import DoctorForm from "@/components/DoctorForm";

export default function Home() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">
          Coverage Analysis
        </h1>
        <p className="text-slate-500">
          Enter patient and procedure information to get an AI-powered insurance coverage analysis.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 md:p-8">
        <DoctorForm />
      </div>
    </div>
  );
}
