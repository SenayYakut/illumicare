import PdfUpload from "@/components/PdfUpload";

export default function AdminPage() {
  return (
    <div className="max-w-xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">
          Upload Policy Documents
        </h1>
        <p className="text-slate-500">
          Upload insurance policy PDFs or text files to expand the knowledge base.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 md:p-8">
        <PdfUpload />
      </div>
    </div>
  );
}
