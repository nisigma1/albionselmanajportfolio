export const portfolio = {
  person: {
    name: "Albion Selmanaj",
    title: "Accounting & Finance Specialist",
    email: "selmanajalbion03@gmail.com",
    emailHref:
      "https://mail.google.com/mail/?view=cm&fs=1&to=selmanajalbion03%40gmail.com",
    phoneDisplay: "+383 49 533 890",
    phoneHref: "tel:+38349533890",
    location: "Ulpianë, Prishtinë",
    locationShort: "Prishtinë, Kosovo",
  },
  navigation: [
    { label: "Profile", href: "#profile", sectionId: "profile" },
    { label: "Experience", href: "#experience", sectionId: "experience" },
    { label: "Expertise", href: "#expertise", sectionId: "expertise" },
    { label: "Education", href: "#education", sectionId: "education" },
    { label: "Languages", href: "#languages", sectionId: "languages" },
    { label: "Contact", href: "#contact", sectionId: "contact" },
  ],
  hero: {
    eyebrow: "Accounting & Finance Specialist | 2026 Portfolio",
    statement:
      "Economics graduate with practical experience in Accounts Payable, General Accounting, financial administration, reconciliations, and financial reporting.",
    visualLabels: [
      "Accounts Payable",
      "QuickBooks Online",
      "U.S. GAAP",
      "Financial Reporting",
      "Account Reconciliation",
    ],
  },
  profile: {
    heading: "Precision, accountability and practical financial experience.",
    paragraphs: [
      "Economics graduate with practical experience in Accounts Payable, General Accounting, and financial administration. Experienced in processing vendor invoices, preparing journal entries, recording accruals and prepayments, performing account reconciliations, and supporting month-end closing activities.",
      "Skilled in QuickBooks Online, ProData, and Microsoft Excel, with experience working in a U.S. GAAP accounting environment. Detail-oriented and committed to maintaining accurate financial records and supporting efficient financial operations.",
    ],
    summary: [
      { label: "Focus", value: "Accounting and Finance" },
      { label: "Primary focus", value: "Accounts Payable" },
      { label: "Working environment", value: "U.S. GAAP" },
      { label: "Location", value: "Prishtinë, Kosovo" },
    ],
  },
  experience: [
    {
      company: "Everett Sky and Core Group",
      period: "August 2026–Present",
      roles: [
        {
          title: "Accountant",
          responsibilities: [],
        },
      ],
    },
    {
      company: "Hellocare by Solaborate",
      period: "Until July 2026",
      roles: [
        {
          title: "Accounting Intern",
          specialization: "Accounts Payable — U.S. GAAP Environment",
          responsibilities: [
            "Processed vendor invoices and managed Accounts Payable activities.",
            "Prepared journal entries and assisted with account reconciliations.",
            "Recorded accruals, prepayments, and expense classifications.",
            "Supported month-end closing and financial reporting processes.",
            "Utilized QuickBooks Online within a U.S. GAAP accounting environment.",
          ],
        },
      ],
    },
    {
      company: "BKT Kosova",
      period: "2024–2025",
      roles: [
        {
          title: "General Administration Intern",
          responsibilities: [
            "Assisted with daily administrative operations and document management.",
            "Processed and maintained administrative records and documentation.",
            "Supported internal departments with data entry and record-keeping tasks.",
            "Assisted in handling banking documentation and customer-related records.",
          ],
        },
        {
          title: "Finance Department Intern",
          responsibilities: [
            "Assisted with financial documentation and reporting activities.",
            "Worked with income statements, balance sheets, and supporting financial records.",
            "Supported document verification, organization, and finance department operations.",
            "Maintained accurate financial records and ensured proper documentation procedures.",
          ],
        },
      ],
    },
  ],
  expertise: [
    {
      category: "Accounting operations",
      index: "01",
      items: [
        {
          name: "Accounts Payable",
          description:
            "Processing vendor invoices and maintaining accurate payable records.",
        },
        {
          name: "Invoice Processing",
          description:
            "Reviewing, classifying, documenting, and recording vendor invoices.",
        },
        {
          name: "Journal Entries",
          description:
            "Preparing and supporting accurate journal entry workflows.",
        },
        {
          name: "Account Reconciliation",
          description: "Comparing, reviewing, and validating account records.",
        },
        {
          name: "Accruals and Prepayments",
          description:
            "Supporting the correct recording and classification of financial periods.",
        },
      ],
    },
    {
      category: "Financial administration",
      index: "02",
      items: [
        {
          name: "Financial Reporting",
          description:
            "Supporting month-end closing activities and financial documentation.",
        },
        {
          name: "Vendor Management",
          description:
            "Maintaining organized vendor documentation and Accounts Payable records.",
        },
        {
          name: "Record Accuracy",
          description:
            "Maintaining complete, accurate, and properly organized financial records.",
        },
      ],
    },
    {
      category: "Tools",
      index: "03",
      items: [
        {
          name: "QuickBooks Online",
          description: "Supporting accounting workflows in a U.S. GAAP environment.",
        },
        {
          name: "Microsoft Excel",
          description:
            "Organizing, reviewing, and supporting financial and administrative records.",
        },
        {
          name: "ProData Accounting Software",
          description:
            "Practical experience with accounting and record-management workflows.",
        },
      ],
    },
    {
      category: "Core professional quality",
      index: "04",
      items: [
        {
          name: "Attention to Detail",
          description:
            "A methodical approach to financial documentation, accuracy, and consistency.",
        },
      ],
    },
  ],
  education: {
    degree: "Bachelor’s Degree",
    faculty: "Faculty of Economics",
    department: "Marketing Department",
    institution: "University of Prishtina “Hasan Prishtina”",
    period: "2021–2025",
  },
  certifications: [
    {
      institution: "KAF Institute",
      program: "Accounting Technician Program",
      detail: "ACCA-Based Curriculum",
      period: "2025–Ongoing",
      ongoing: true,
    },
    {
      institution: "PAC-Consulting",
      program: "Practical Accounting & ProData Training",
      period: "2025",
      ongoing: false,
    },
  ],
  languages: [
    { language: "Albanian", level: "Native" },
    { language: "English", level: "Fluent — Oxford Certified" },
  ],
  interests: [
    "Accounting & Finance",
    "Financial Analysis",
    "Economic Trends",
    "Professional Development",
    "Fitness & Sports",
  ],
  contact: {
    heading: "Let’s connect.",
    supporting:
      "For professional communication regarding accounting, finance, and administrative opportunities.",
  },
} as const;

export const metadataContent = {
  siteUrl: "https://www.albionselmanaj.com",
  title: "Albion Selmanaj | Accounting & Finance Specialist",
  description:
    "Portfolio of Albion Selmanaj, an Accounting and Finance specialist with practical experience in Accounts Payable, financial administration, QuickBooks Online, account reconciliation, and U.S. GAAP accounting workflows.",
  themeColor: "#0c2630",
} as const;
