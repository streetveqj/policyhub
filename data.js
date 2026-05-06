// ============================================================
//  PolicyHub — data.js
//  Edit this file to add, update or remove policies.
//  You do NOT need to touch index.html or admin.html.
// ============================================================

const POLICYHUB_CONFIG = {

  // ── Organisation name shown in the header ──
  orgName: "Your Organisation",
  orgTagline: "Policy & Document Library",

  // ── Admin password (change this before going live!) ──
  // NOTE: For a SharePoint-hosted static site this is
  // client-side only — suitable for internal NGO use.
  adminPassword: "PolicyAdmin2026",

  // ── Categories ──
  categories: [
    { id: "hr",      label: "Human Resources",  icon: "👥" },
    { id: "finance", label: "Finance",           icon: "💰" },
    { id: "it",      label: "IT & Security",     icon: "💻" },
    { id: "ops",     label: "Operations",        icon: "🏢" },
    { id: "health",  label: "Health & Safety",   icon: "🏥" },
  ],

  // ── Policies ──
  // To add a policy: copy one block, change the fields, save.
  // 'file' is the PDF filename inside the /docs/ folder.
  // status: "live" | "draft" | "review"
  policies: [
    {
      id: 1,
      title: "Annual Leave Policy",
      category: "hr",
      description: "Guidelines on annual leave entitlement, application procedures and manager approval workflow for all staff.",
      file: "annual-leave-policy.pdf",
      version: "v3.0",
      updated: "2026-04-12",
      status: "live",
      owner: "HR Manager"
    },
    {
      id: 2,
      title: "Code of Conduct",
      category: "hr",
      description: "Expected standards of professional behaviour, ethics, conflicts of interest and disciplinary procedures.",
      file: "code-of-conduct.pdf",
      version: "v2.2",
      updated: "2026-03-02",
      status: "live",
      owner: "HR Manager"
    },
    {
      id: 3,
      title: "Recruitment & Hiring Policy",
      category: "hr",
      description: "End-to-end recruitment process, equal opportunities requirements, interview standards and offer procedures.",
      file: "recruitment-policy.pdf",
      version: "v1.4",
      updated: "2026-01-15",
      status: "live",
      owner: "HR Manager"
    },
    {
      id: 4,
      title: "Grievance & Disciplinary Policy",
      category: "hr",
      description: "Formal procedures for raising grievances, conducting disciplinary proceedings and appeal rights.",
      file: "grievance-disciplinary.pdf",
      version: "v2.0",
      updated: "2025-11-20",
      status: "live",
      owner: "HR Manager"
    },
    {
      id: 5,
      title: "Expense Reimbursement Policy",
      category: "finance",
      description: "Procedures for submitting business expenses, approval authority limits and reimbursement timelines.",
      file: "expense-reimbursement.pdf",
      version: "v1.8",
      updated: "2026-02-28",
      status: "live",
      owner: "Finance Director"
    },
    {
      id: 6,
      title: "Procurement Policy",
      category: "finance",
      description: "Supplier selection, competitive tendering thresholds, conflict of interest rules and approval authority.",
      file: "procurement-policy.pdf",
      version: "v2.0",
      updated: "2026-02-01",
      status: "live",
      owner: "Finance Director"
    },
    {
      id: 7,
      title: "Financial Controls & Authorisation",
      category: "finance",
      description: "Internal financial controls, signatory limits, bank mandates and delegation of authority framework.",
      file: "financial-controls.pdf",
      version: "v3.1",
      updated: "2026-01-10",
      status: "live",
      owner: "Finance Director"
    },
    {
      id: 8,
      title: "IT Acceptable Use Policy",
      category: "it",
      description: "Rules governing use of company IT equipment, software licences, email and internet access.",
      file: "it-acceptable-use.pdf",
      version: "v2.0",
      updated: "2026-01-15",
      status: "review",
      owner: "IT Manager"
    },
    {
      id: 9,
      title: "Data Privacy & PDPO Compliance",
      category: "it",
      description: "Hong Kong PDPO obligations, personal data handling, retention schedules and breach reporting procedures.",
      file: "data-privacy-pdpo.pdf",
      version: "v1.5",
      updated: "2026-04-05",
      status: "live",
      owner: "IT Manager"
    },
    {
      id: 10,
      title: "Cyber Security Policy",
      category: "it",
      description: "Password standards, device encryption, phishing awareness and incident response procedures.",
      file: "cyber-security.pdf",
      version: "v1.2",
      updated: "2025-12-01",
      status: "live",
      owner: "IT Manager"
    },
    {
      id: 11,
      title: "Remote Working Policy",
      category: "ops",
      description: "Eligibility criteria, performance expectations, equipment provision and home working risk assessment.",
      file: "remote-working.pdf",
      version: "v2.1",
      updated: "2026-03-20",
      status: "draft",
      owner: "Operations Manager"
    },
    {
      id: 12,
      title: "Travel & Accommodation Policy",
      category: "ops",
      description: "Booking procedures, class of travel, per diem rates and approval requirements for business travel.",
      file: "travel-policy.pdf",
      version: "v1.6",
      updated: "2026-02-14",
      status: "live",
      owner: "Operations Manager"
    },
    {
      id: 13,
      title: "Environmental & Sustainability Policy",
      category: "ops",
      description: "Commitment to reducing environmental impact, waste management and sustainable procurement principles.",
      file: "environmental-policy.pdf",
      version: "v1.0",
      updated: "2025-10-01",
      status: "live",
      owner: "Operations Manager"
    },
    {
      id: 14,
      title: "Safeguarding Policy",
      category: "health",
      description: "Protecting beneficiaries and vulnerable persons from harm — reporting obligations and mandatory training.",
      file: "safeguarding.pdf",
      version: "v4.0",
      updated: "2026-04-08",
      status: "live",
      owner: "Programme Director"
    },
    {
      id: 15,
      title: "Health & Safety Policy",
      category: "health",
      description: "Workplace health and safety obligations, risk assessment requirements and accident reporting procedures.",
      file: "health-safety.pdf",
      version: "v2.3",
      updated: "2026-03-15",
      status: "live",
      owner: "Operations Manager"
    },
    {
      id: 16,
      title: "Anti-Bribery & Corruption Policy",
      category: "finance",
      description: "Zero tolerance approach to bribery, gifts and hospitality rules, and whistleblowing procedures.",
      file: "anti-bribery.pdf",
      version: "v2.0",
      updated: "2026-01-20",
      status: "live",
      owner: "Finance Director"
    },
    {
      id: 17,
      title: "Whistleblowing Policy",
      category: "hr",
      description: "Confidential reporting channels for concerns about misconduct, fraud or serious wrongdoing.",
      file: "whistleblowing.pdf",
      version: "v1.3",
      updated: "2025-09-10",
      status: "live",
      owner: "CEO"
    },
  ]
};
