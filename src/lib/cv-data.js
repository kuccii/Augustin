// All site content lives here: pages and the pages read from these exports.

export const SITE_NAME = "Augustin Kimonyo";
export const SITE_TITLE = "Gender and Social Inclusion Expert and Master Trainer";
export const SITE_URL = "https://augustin.nutekh.com";
export const LOCATION = "Kigali, Rwanda";
export const CONTACT_EMAIL = "akimonyo1@gmail.com";
export const CV_URL = "/files/Augustin_Kimonyo_CV.pdf";

export const TAGLINE =
  "Gender and Social Inclusion expert and Master Trainer. 18 years across 25 countries, turning policy into practice and men into allies for equality.";

export const SUMMARY =
  "Master Trainer in Gender Mainstreaming, Engaging Men and Boys (Positive Masculinity) and SGBV. I have led institutional gender audits, national policy formulations and cross-sectoral action plans for governments, UN agencies and partners including the African Development Bank and Equimundo, grounded in evidence-based research and data triangulation.";

export const SKILL_TAGS = [
  "Gender mainstreaming", "Positive masculinity", "SGBV prevention", "Gender audits",
  "National policy design", "Gender responsive budgeting", "GALS", "MenEngage approach",
];

export const STATS = [
  { value: "18", label: "Years of international consultancy" },
  { value: "25", label: "Countries of work experience" },
  { value: "4", label: "Working languages" },
  { value: "60+", label: "Training workshops facilitated" },
];

// Experience, grouped by kind of work. Each project: [year, title, client, role].
export const WORKSTREAMS = [
  {
    slug: "policy",
    title: "Gender policy and national strategy",
    short: "Policy",
    summary:
      "Formulation and revision of national gender and gender-based violence policies and strategic plans, working with ministries, UN agencies and civil society partners in Rwanda.",
    projects: [
      ["2023", "FAWE Rwanda Safeguarding Policy", "FAWE Rwanda", "National Gender Consultant"],
      ["2020–21", "Revision of the National Policy against GBV (2011)", "MIGEPROF, CARE Rwanda, LIWOHA", "National Consultant / Lead"],
      ["2017", "Engendering the National Strategy for Transformation (NST1)", "UN Women and GMO", "Gender Consultant"],
      ["2016", "National Gender Strategic Plan 2016 to 2020", "MIGEPROF", "Gender Consultant"],
      ["2013", "Gender Policy for the Institute for Legal Practice and Development", "ILPD, Nyanza", "Consultant / Gender Expert"],
      ["2009–10", "Revision of the 2004 National Gender Policy into the National Gender Policy 2010", "MIGEPROF", "Consultant (Lead)"],
    ],
  },
  {
    slug: "strategy",
    title: "Institutional strategies and action plans",
    short: "Strategy",
    summary:
      "Gender mainstreaming strategies and action plans that turn institutional commitments into clear priorities, for government bodies, development partners and projects.",
    projects: [
      ["2026", "Gender Mainstreaming Strategy aligned with PSDYE 2024 to 2029", "MINICOM / GIZ FAST", "Senior Gender Mainstreaming Expert"],
      ["2024–25", "GESI in land restoration ecosystems, seven districts", "Biocem RD Ltd", "GESI Expert"],
      ["2023", "Country Gender Action Plan, Rwanda-Belgian Cooperation 2024 to 2029", "Enabel", "GESI Expert"],
      ["2023", "Gender and Anti-GBV/SEA/SH Action Plan, Volcanoes Community Climate Resilience Project", "Ministry of Environment", "GESI Expert"],
      ["2021", "Gender Mainstreaming Strategy for the Rwanda Utilities Regulatory Authority", "RURA", "Gender Consultant"],
    ],
  },
  {
    slug: "audits",
    title: "Gender audits and country assessments",
    short: "Audits",
    summary:
      "Institutional gender audits and country-level assessments in Central and West Africa, covering gender, child protection, GBV/SEA/SH, disability and gender statistics.",
    projects: [
      ["2022", "Audit of gender, child protection, GBV/SEA/SH and disability, Caritas Goma, DRC", "Caritas Goma", "GESI Expert"],
      ["2020", "Gender Profile for Chad", "Chad Government and African Development Bank", "International Gender Expert"],
      ["2019", "Gender statistics assessment for Senegal", "OECD / PARIS21", "International GESI Expert"],
    ],
  },
  {
    slug: "evaluation",
    title: "Evaluation of programmes and policies",
    short: "Evaluation",
    summary:
      "Evaluations of gender strategies, one-stop services, humanitarian response and men's engagement programmes, from national reviews to cross-country studies.",
    projects: [
      ["2022", "External evaluation of the Great Lakes humanitarian response, Burundi and Rwanda", "Red Cross Rwanda and Croix Rouge Burundi", "International / National Gender Expert"],
      ["2018", "Evaluation of the Agriculture Gender Mainstreaming Strategy 2010", "MINAGRI", "Gender Consultant"],
      ["2016", "Evaluation of the national scale up of Isange One Stop Centers", "UN Women Rwanda", "Gender Consultant"],
      ["2015", "Cross-country evaluation of Engaging Men: Niger, Rwanda, Tanzania, Uganda", "CARE International Rwanda", "National Gender Expert"],
      ["2009", "National evaluation of the Beijing Declaration and Platform for Action", "GMO and UNIFEM", "Lead author"],
    ],
  },
  {
    slug: "research",
    title: "Research on masculinities and gender-based violence",
    short: "Research",
    summary:
      "Surveys and formative research on masculinities, gender-based violence and women's participation, informing programmes and policy in Rwanda and the region.",
    projects: [
      ["2021", "Women’s participation in local politics: the role of men and masculinities", "RWAMREC", "Gender Consultant"],
      ["2019", "Perceived GBV/SEA/SH root causes and Isange One Stop Center service delivery", "MIGEPROF", "Gender Consultant"],
      ["2013", "Formative research on MenCare+ and GBV/HIV research", "Promundo, RWAMREC, UNESCO", "Gender Consultant"],
      ["2012", "Masculinity and gender equality surveys in Goma, DRC and Mali", "Promundo, Sonke, CARE", "Consulting team member"],
      ["2010", "First survey on masculinity and GBV in Rwanda", "RWAMREC and UNDP", "National Gender Expert"],
    ],
  },
];

// Training and facilitation, grouped by theme. Each item: [year, title, organisation].
export const TRAINING_GROUPS = [
  {
    slug: "masculinity",
    title: "Engaging men and positive masculinity",
    items: [
      ["2024", "Gender transformative approach and positive masculinity for the national elections authority, Bangui", "ANE, Central African Republic"],
      ["2024", "Engaging men in male dominated industries, coaching in Tunis and Nigeria", "USAID and Equimundo"],
      ["2023", "MenEngage training for electricity companies in Ghana and Liberia", "USAID and Equimundo"],
      ["2014", "Engaging men to address GBV, Tonkolili, Sierra Leone", "Concern Worldwide"],
      ["2012", "Gender mainstreaming through the MenEngage approach in aquaculture, Penang", "Malaysia"],
    ],
  },
  {
    slug: "sgbv",
    title: "SGBV prevention and response",
    items: [
      ["2023", "GBV desk training for 50 military members, Benin", "Living Peace DRC"],
      ["2021", "SGBV training of national trainers in Bangui, Lusaka and Kinshasa", "ICGLR-RTF and GIZ"],
      ["2019", "SGBV training of national trainers, Congo Brazzaville", "ICGLR-RTF and World Bank"],
      ["2017", "Community dialogue on land grabbing and GBV, Mukono, Uganda", "Three Stones and IJM"],
    ],
  },
  {
    slug: "gals",
    title: "GALS and livelihoods",
    items: [
      ["2026", "GALS and positive masculinity workshops with seed cooperatives, Rwanda and Naivasha, Kenya", "ICRAF"],
      ["2023", "Men’s allyship tools added to GALS for the National Oil Palm Project, Uganda", "CIFOR"],
    ],
  },
  {
    slug: "budgeting",
    title: "Gender responsive planning and budgeting",
    items: [
      ["2009", "Gender responsive budgeting for planners of all 30 districts of Rwanda", "MINECOFIN, MIGEPROF, UNIFEM"],
    ],
  },
];

// Three assignments shown on the home page. `title` matches a project title above.
export const FEATURED = [
  {
    title: "Revision of the National Policy against GBV (2011)",
    slug: "policy",
    meta: "2020 to 2021 · MIGEPROF with CARE Rwanda and LIWOHA",
    tags: ["Policy", "Team Lead", "Cabinet Paper"],
    img: "https://media.base44.com/images/public/6b06de967b24647fcdb26144/4061524c8d61861c6171e55efe62f22a_generated_947a1c58.png",
    imgFallback: "/images/featured-1.svg",
  },
  {
    title: "Gender Mainstreaming Strategy, PSDYE 2024 to 2029",
    slug: "strategy",
    meta: "2026 · MINICOM / GIZ FAST · Kigali",
    tags: ["Strategy", "Private sector", "KPIs"],
    img: "https://media.base44.com/images/public/6b06de967b24647fcdb26144/b214cd69d02f885e718d71ba0de7a555_generated_57e07e23.png",
    imgFallback: "/images/featured-2.svg",
  },
  {
    title: "GESI in Land Restoration Ecosystems",
    slug: "strategy",
    meta: "2024 to 2025 · Biocem RD Ltd · Seven districts",
    tags: ["GESI", "Fieldwork", "Social inclusion"],
    img: "https://media.base44.com/images/public/6b06de967b24647fcdb26144/c2c35dd167bd4e2b6e565c4a4011ca48_generated_bbd17200.png",
    imgFallback: "/images/featured-3.svg",
  },
];

// Short endorsements from clients or partners, shown on the home page when the list is not empty.
// Add real quotes only, with permission: { quote, name, role, org }.
export const TESTIMONIALS = [];

export const EDUCATION = [
  ["2004–2005", "MA, Gender Studies (research based)", "University of Cape Town"],
  ["2003–2004", "Honours Degree in Gender and Transformation", "University of Cape Town"],
  ["1989–1994", "Licence in English and Language Literature", "Université du Burundi"],
];

export const CERTS = [
  ["2017", "Master Trainers in SGBV, certificate by Maastricht University, hosted by ICGLR-RTF, Kampala"],
  ["2013", "Conflict resolution and peace building, United States Institute of Peace"],
];

export const MEMBERSHIPS = [
  "Rwanda Men Resource Centre (RWAMREC): Member and former Board Member",
  "Living Peace Institute Rwanda: Founding Member and Board Member",
];

export const LANGUAGES = [
  ["Kinyarwanda", "Mother tongue"],
  ["English", "Excellent"],
  ["French", "Excellent"],
  ["Kiswahili", "Very good"],
];

export const COUNTRIES = [
  "Rwanda", "India", "Sierra Leone", "UK", "USA", "Israël", "Burundi", "Malaysia", "Mali", "Malawi",
  "Senegal", "South Africa", "South Sudan", "Tanzania", "Uganda", "Congo Brazzaville", "DRC", "Chad",
  "Zambia", "Central African Republic", "Burkina Faso", "Nigeria", "Ghana", "Tunisia", "Benin", "Kenya",
];

export const PARTNERS = [
  "African Development Bank", "Equimundo", "UN Women", "UNFPA", "UNDP", "GIZ", "Enabel", "USAID",
  "World Bank", "CARE", "FAO", "ICRAF", "CIFOR", "MIGEPROF", "GMO",
];
