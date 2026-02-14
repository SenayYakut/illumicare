# IllumiCare - AI Healthcare Cost Transparency Assistant

IllumiCare helps doctors instantly analyze insurance coverage for their patients. Input patient and procedure details, and get a structured cost breakdown, prior authorization requirements, alternative options, and a patient-friendly explanation — all powered by AI and RAG over insurance policy data.

Built for the **Women in Tech Hackathon**.

## Features

- **Coverage Analysis** — AI-powered cost breakdown with insurance vs. patient responsibility
- **RAG Pipeline** — Retrieves relevant insurance policy sections using TF-IDF vector search
- **Prior Authorization Detection** — Flags when prior auth is needed with submission details
- **Alternative Suggestions** — Lower-cost or less-invasive procedure alternatives
- **Doctor Approval Flow** — Approve or edit AI-generated reports before finalizing
- **Policy Upload** — Upload PDF/TXT insurance documents to expand the knowledge base
- **Visual Cost Breakdown** — Color-coded bar showing insurance vs. patient cost split

## Tech Stack

- **Frontend**: Next.js 15, React 19, Tailwind CSS 4
- **Backend**: Next.js API Routes
- **LLM**: OpenAI GPT-4o-mini
- **Vector Store**: In-memory TF-IDF with cosine similarity
- **PDF Parsing**: pdf-parse

## Getting Started

### Prerequisites

- Node.js 18+
- OpenAI API key

### Installation

```bash
git clone https://github.com/your-username/illumicare.git
cd illumicare
npm install
```

### Configuration

Create a `.env.local` file:

```
OPENAI_API_KEY=your_openai_api_key_here
```

### Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Usage

1. **Analyze** — Fill in patient age, insurance provider, plan type, procedure code/name, and diagnosis. Click "Analyze Coverage" to get results.
2. **Review** — See cost breakdown, prior auth status, alternatives, and a patient explanation.
3. **Approve** — Approve the report as-is, or edit the patient explanation before finalizing.
4. **Upload Policies** — Go to the Upload Policies page to add new insurance policy PDFs or text files.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout with IllumiCare branding
│   ├── page.tsx                # Doctor input form
│   ├── results/page.tsx        # Results display + approval flow
│   ├── admin/page.tsx          # PDF upload page
│   └── api/
│       ├── analyze/route.ts    # POST - RAG + LLM analysis
│       └── upload/route.ts     # POST - PDF/TXT upload + ingest
├── components/
│   ├── DoctorForm.tsx          # Patient info form
│   ├── ResultsDisplay.tsx      # Coverage results with visual breakdown
│   ├── ApprovalButtons.tsx     # Approve/Edit flow
│   └── PdfUpload.tsx           # Policy document upload
├── lib/
│   ├── minimax.ts              # OpenAI API client
│   ├── rag.ts                  # RAG pipeline (chunk, embed, retrieve)
│   ├── vectorStore.ts          # In-memory TF-IDF vector store
│   └── policyData.ts           # Sample insurance policy data
└── types/
    └── index.ts                # TypeScript interfaces
```

## Sample Insurance Data

Includes policy data for three providers:
- **BlueCross BlueShield** — PPO plan with 80% in-network coverage
- **Aetna** — POS plan with 85% in-network coverage
- **UnitedHealthcare** — Choice Plus plan with 80% in-network coverage

Covers procedures including knee/hip replacement, MRI, CT scans, physical therapy, mental health, preventive care, and prescriptions.
