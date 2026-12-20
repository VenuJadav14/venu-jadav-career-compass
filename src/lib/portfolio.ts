// All site content lives here so it is easy to update in one place.
// Rule: only real, verifiable facts. No invented dates, metrics, IDs or achievements.

export const profile = {
  name: "Venu Pipavath",
  short: "VJ",
  title: "Financial Crime & Compliance Professional",
  domain: "venupipavath.in",
  email: "venujadavjv@gmail.com",
  linkedin: "https://www.linkedin.com/in/venujadav/",
  location: "Hyderabad, India",
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
] as const;

export const footerNav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

export const highlights = [
  { key: "aml", title: "AML / KYC", text: "Due Diligence & Client Risk" },
  { key: "sanctions", title: "Sanctions", text: "Screening & Compliance" },
  { key: "monitoring", title: "Transaction Monitoring", text: "Alert Review & Investigation" },
  { key: "fraud", title: "Fraud Detection", text: "Risk Identification & Prevention" },
] as const;

export const aboutTags = [
  "Hyderabad, India",
  "Financial Crime & Compliance",
  "MBA — Finance & Business Analytics (Pursuing)",
];

export const skillGroups = [
  {
    title: "AML & Customer Risk",
    skills: ["AML / KYC", "CDD", "EDD", "CIP", "UBO Verification", "Risk Assessment"],
  },
  {
    title: "Sanctions & Regulatory",
    skills: ["OFAC", "Sanctions Screening", "FATCA / CRS", "Global Regulatory Frameworks"],
  },
  {
    title: "Investigations",
    skills: [
      "Transaction Monitoring",
      "Fraud Detection",
      "Alert Review",
      "Case Investigation",
      "Adverse Media Screening",
      "PEP Screening",
    ],
  },
  { title: "Tools", skills: ["Microsoft Excel", "Google Sheets"] },
];

export const experience = [
  {
    company: "Revolut",
    role: "FinCrime Analyst (Core)",
    period: "September 2026 – Present",
    points: [
      "Conduct enhanced due diligence for higher-risk customers and entities.",
      "Identify and verify UBOs and controllers.",
      "Review customer ownership structures, source of funds and source of wealth.",
      "Perform PEP, sanctions and adverse media screening.",
      "Prepare due diligence summaries and support risk escalation.",
    ],
  },
  {
    company: "HSBC",
    role: "KYC/AML Compliance Analyst",
    period: "June 2025 – September 2026",
    points: [
      "Conduct KYC, CDD and EDD reviews for the UK market.",
      "Perform periodic and trigger-based reviews.",
      "Verify ultimate beneficial ownership.",
      "Assess customer risk and identify potential financial crime indicators.",
      "Conduct sanctions, PEP and adverse media screening.",
      "Maintain accurate compliance records and meet review timelines.",
    ],
  },
  {
    company: "Wipro Technologies",
    role: "Associate Fraud Detection",
    period: "June 2024 – June 2025",
    points: [
      "Perform transaction monitoring and fraud detection.",
      "Conduct CDD/EDD and customer risk assessments.",
      "Perform sanctions, PEP and adverse media screening.",
      "Review suspicious activity and escalate high-risk cases.",
      "Support investigation documentation and compliance processes.",
    ],
  },
];

// Educational, illustrative case studies only. Never real customers or employer work.
export const projects = [
  {
    number: "01",
    title: "Customer Risk Assessment",
    summary:
      "A walkthrough of how a customer profile is built, tested against risk indicators and classified.",
    sections: [
      {
        label: "Objective",
        text: "Show how a customer's risk level is determined from who they are, what they do and where they operate.",
      },
      {
        label: "Analytical approach",
        text: "Profile the customer, map ownership to the ultimate beneficial owners, and weigh risk indicators such as geography, industry, product use and expected activity.",
      },
      {
        label: "Review process",
        text: "Apply standard CDD first, then EDD where indicators call for it: source of funds, source of wealth, and PEP, sanctions and adverse media screening.",
      },
      {
        label: "Illustrative outcome",
        text: "A documented low, medium or high classification with the rationale and the review cycle that follows from it.",
      },
    ],
  },
  {
    number: "02",
    title: "Sanctions Screening",
    summary:
      "A walkthrough of how a screening alert is reviewed, from the first name match to the final decision.",
    sections: [
      {
        label: "Objective",
        text: "Show how a potential sanctions match is confirmed or discounted with a clear, defensible record.",
      },
      {
        label: "Analytical approach",
        text: "Assess the name match, then compare secondary identifiers such as date of birth, nationality, address and registration details.",
      },
      {
        label: "Review process",
        text: "Separate false positives from possible true matches, record which identifiers differ, and escalate anything that cannot be discounted.",
      },
      {
        label: "Illustrative outcome",
        text: "An alert closed as a false positive with documented reasoning, or escalated with the supporting evidence attached.",
      },
    ],
  },
  {
    number: "03",
    title: "Transaction Monitoring",
    summary:
      "A walkthrough of how a monitoring alert is investigated against the customer's expected behaviour.",
    sections: [
      {
        label: "Objective",
        text: "Show how unusual account activity is examined and either explained or escalated.",
      },
      {
        label: "Analytical approach",
        text: "Compare the activity pattern with the customer's profile and history, looking at values, frequency, counterparties and jurisdictions.",
      },
      {
        label: "Review process",
        text: "Identify transactions that do not fit, test them against risk indicators such as structuring or rapid movement of funds, and gather context.",
      },
      {
        label: "Illustrative outcome",
        text: "A case note that sets out the activity, the indicators considered and the decision to close or escalate.",
      },
    ],
  },
];

// Highlights: every figure here is taken from the resume. Do not add unverified metrics.
export const achievements = [
  {
    figure: "2+",
    title: "Years in financial crime",
    text: "Experience across Revolut, HSBC and Wipro Technologies in fintech and banking.",
  },
  {
    figure: "~80",
    title: "Customer reviews a month",
    text: "Managed independently at HSBC while meeting TAT, SLA and quality targets.",
  },
  {
    figure: "~375",
    title: "Accounts reviewed weekly",
    text: "Reviewed at Wipro Technologies for suspicious activity and potential fraud indicators.",
  },
  {
    figure: "Multi",
    title: "Market coverage",
    text: "UK-market reviews at HSBC, Mexico-market accounts at Revolut, US and non-US accounts at Wipro.",
  },
];

// Add a `date` to a credential only from the certificate itself.
export const certifications: { name: string; issuer: string; date?: string }[] = [
  { name: "AML/CFT & KYC Compliance", issuer: "PRO AML" },
  { name: "Mastering Regulatory Reporting: SAR/STR Compliance", issuer: "Professional certificate" },
  { name: "Global Banking & Markets Simulation", issuer: "HSBC" },
  { name: "Risk & Fraud Detection", issuer: "Goldman Sachs" },
];

export const education = [
  {
    degree: "MBA — Finance & Business Analytics",
    school: "Jain University",
    detail: "Pursuing",
  },
  {
    degree: "Bachelor of Science",
    school: "Girraj Government College, Telangana University",
    detail: "2022 · CGPA 7.12 / 10",
  },
];
