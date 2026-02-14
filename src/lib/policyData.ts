import { PolicyChunk } from "@/types";

export const samplePolicies: PolicyChunk[] = [
  // BlueCross BlueShield
  {
    id: "bcbs-general-1",
    provider: "BlueCross BlueShield",
    section: "General Coverage",
    content:
      "BlueCross BlueShield PPO Plan covers medically necessary diagnostic imaging including MRI, CT scans, and X-rays. In-network providers are covered at 80% after deductible. Out-of-network coverage is 60% after deductible. Annual deductible is $1,500 individual / $3,000 family.",
    keywords: ["mri", "ct scan", "x-ray", "imaging", "diagnostic", "deductible", "ppo"],
  },
  {
    id: "bcbs-prior-auth-1",
    provider: "BlueCross BlueShield",
    section: "Prior Authorization Requirements",
    content:
      "Prior authorization is required for: MRI and CT scans (non-emergency), all elective surgeries, physical therapy beyond 20 sessions per year, specialty medications, and durable medical equipment over $500. Authorization requests are processed within 5 business days. Urgent requests within 24 hours.",
    keywords: ["prior authorization", "mri", "surgery", "physical therapy", "approval"],
  },
  {
    id: "bcbs-surgery-1",
    provider: "BlueCross BlueShield",
    section: "Surgical Procedures",
    content:
      "Knee replacement surgery (CPT 27447) is covered when medically necessary with documented failure of conservative treatment for at least 6 months. Coverage: 80% in-network after deductible. Estimated total cost: $30,000-$50,000. Patient responsibility: approximately $6,000-$10,000 in-network. Requires prior authorization and pre-surgical consultation.",
    keywords: ["knee replacement", "surgery", "27447", "orthopedic", "joint"],
  },
  {
    id: "bcbs-pt-1",
    provider: "BlueCross BlueShield",
    section: "Physical Therapy",
    content:
      "Physical therapy is covered up to 30 sessions per calendar year with a physician referral. Copay: $40 per session in-network. No prior authorization required for the first 20 sessions. Sessions 21-30 require prior authorization with documented medical necessity. Out-of-network physical therapy is covered at 50% after deductible.",
    keywords: ["physical therapy", "rehabilitation", "copay", "sessions"],
  },
  {
    id: "bcbs-preventive-1",
    provider: "BlueCross BlueShield",
    section: "Preventive Care",
    content:
      "Annual wellness exams, mammograms (age 40+), colonoscopies (age 45+), and vaccinations are covered at 100% with no cost sharing when using in-network providers. Blood work and lab tests ordered during preventive visits are fully covered.",
    keywords: ["preventive", "wellness", "mammogram", "colonoscopy", "vaccination", "screening"],
  },

  // Aetna
  {
    id: "aetna-general-1",
    provider: "Aetna",
    section: "General Coverage",
    content:
      "Aetna Choice POS II Plan provides comprehensive coverage with in-network benefits at 85% after deductible. Annual deductible: $1,000 individual / $2,500 family. Out-of-pocket maximum: $6,000 individual / $12,000 family. Emergency room copay: $250 (waived if admitted).",
    keywords: ["aetna", "deductible", "copay", "emergency", "pos"],
  },
  {
    id: "aetna-imaging-1",
    provider: "Aetna",
    section: "Diagnostic Imaging",
    content:
      "Aetna covers diagnostic imaging including MRI ($800-$2,500 depending on body part and facility), CT scans ($500-$1,500), and ultrasounds ($200-$500). In-network: 85% covered after deductible. Prior authorization required for all MRI and CT scans except emergency. Preferred imaging centers offer lower negotiated rates.",
    keywords: ["mri", "ct scan", "ultrasound", "imaging", "diagnostic", "radiology"],
  },
  {
    id: "aetna-surgery-1",
    provider: "Aetna",
    section: "Surgical Procedures",
    content:
      "Aetna covers medically necessary surgical procedures at 85% in-network after deductible. Knee replacement (CPT 27447): estimated $35,000-$55,000 total, patient responsibility $5,250-$8,250 in-network. Hip replacement (CPT 27130): estimated $32,000-$45,000 total. All elective surgeries require prior authorization submitted at least 14 days before the procedure.",
    keywords: ["surgery", "knee replacement", "hip replacement", "27447", "27130", "orthopedic"],
  },
  {
    id: "aetna-pt-1",
    provider: "Aetna",
    section: "Rehabilitation Services",
    content:
      "Physical therapy, occupational therapy, and speech therapy covered up to 60 combined visits per year. Copay: $35 per visit in-network. Prior authorization required after 20 visits. Outpatient rehabilitation in specialized facilities covered at 85% after deductible. Home health therapy available for qualifying conditions.",
    keywords: ["physical therapy", "occupational therapy", "rehabilitation", "therapy"],
  },
  {
    id: "aetna-mental-1",
    provider: "Aetna",
    section: "Mental Health Services",
    content:
      "Mental health and substance abuse services covered at parity with medical/surgical benefits. Outpatient therapy: $30 copay per visit in-network. Inpatient mental health: 85% covered after deductible. No prior authorization for initial outpatient visits. Telehealth mental health sessions available at same cost as in-person.",
    keywords: ["mental health", "therapy", "psychiatry", "counseling", "behavioral health"],
  },

  // UnitedHealthcare
  {
    id: "uhc-general-1",
    provider: "UnitedHealthcare",
    section: "General Coverage",
    content:
      "UnitedHealthcare Choice Plus plan covers in-network services at 80% after deductible. Annual deductible: $1,250 individual / $2,750 family. Out-of-pocket maximum: $7,000 individual / $14,000 family. Copay for primary care: $30, specialist: $50.",
    keywords: ["uhc", "united", "deductible", "copay", "choice plus"],
  },
  {
    id: "uhc-imaging-1",
    provider: "UnitedHealthcare",
    section: "Imaging Services",
    content:
      "UnitedHealthcare covers diagnostic imaging with prior authorization for MRI and CT scans. MRI estimated cost: $1,000-$3,000. Patient responsibility in-network: 20% after deductible. Freestanding imaging centers typically cost 40-60% less than hospital-based imaging. UHC has a preferred imaging network with guaranteed lower rates.",
    keywords: ["mri", "ct scan", "imaging", "diagnostic", "radiology"],
  },
  {
    id: "uhc-surgery-1",
    provider: "UnitedHealthcare",
    section: "Surgical Benefits",
    content:
      "Knee replacement surgery (CPT 27447) covered at 80% in-network after deductible. Estimated total cost: $28,000-$48,000. Centers of Excellence program offers bundled pricing at $25,000-$35,000 with travel benefits. Prior authorization required 21 days before elective surgery. Second opinion may be required for surgeries over $30,000.",
    keywords: ["knee replacement", "surgery", "27447", "orthopedic", "centers of excellence"],
  },
  {
    id: "uhc-pt-1",
    provider: "UnitedHealthcare",
    section: "Physical Therapy Benefits",
    content:
      "Physical therapy covered up to 25 sessions per year with physician referral. $45 copay per session in-network. Prior authorization required after initial evaluation for treatment plans exceeding 12 sessions. Virtual physical therapy sessions available at $20 copay. Coverage extends to 50 sessions for post-surgical rehabilitation.",
    keywords: ["physical therapy", "rehabilitation", "post-surgical", "virtual"],
  },
  {
    id: "uhc-prescription-1",
    provider: "UnitedHealthcare",
    section: "Prescription Drug Coverage",
    content:
      "Four-tier prescription drug coverage. Tier 1 (generic): $10 copay. Tier 2 (preferred brand): $35 copay. Tier 3 (non-preferred brand): $70 copay. Tier 4 (specialty): 20% coinsurance up to $250 per fill. Mail-order pharmacy offers 90-day supply at 2.5x copay. Prior authorization required for specialty medications.",
    keywords: ["prescription", "medication", "drug", "pharmacy", "generic", "brand"],
  },
];

export function getPolicyChunks(): PolicyChunk[] {
  return samplePolicies;
}

export function getProviders(): string[] {
  return [...new Set(samplePolicies.map((p) => p.provider))];
}
