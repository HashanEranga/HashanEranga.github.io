export type DomainIconKey =
  | "sparkles"
  | "database"
  | "brain"
  | "chart"
  | "sliders"
  | "server"
  | "cloud"
  | "code"
  | "network"
  | "shield"
  | "camera"
  | "lock"
  | "activity"
  | "eye";

export interface SignalMetric {
  value: string;
  label: string;
  detail: string;
  icon: DomainIconKey | "book" | "graduation" | "briefcase";
  accent?: "emerald" | "amber" | "neutral";
}

export interface SkillGroup {
  id: string;
  category: string;
  shortLabel: string;
  icon: DomainIconKey;
  summary: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  isCurrent?: boolean;
  headline: string;
  bullets: string[];
  tags: string[];
}

export interface PipelineStage {
  label: string;
  sublabel: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  tagline: string;
  keyStat: string;
  icon: DomainIconKey;
  status?: string;
  category: "genai" | "ml";
  categoryLabel: string;
  year: string;
  stack: string[];
  repoName?: string;
  repoUrl?: string;
  bullets: string[];
  highlights: string[];
  pipeline: PipelineStage[];
  relatedPublicationIds?: string[];
}

export interface PublicationMetric {
  label: string;
  value: string;
  sub?: string;
}

export interface PublicationItem {
  id: string;
  slug: string;
  type: "journal" | "conference";
  typeLabel: string;
  venueShort: string;
  venueFull: string;
  venueTitle: string;
  publisher?: string;
  volume?: string;
  issue?: string;
  firstPage?: string;
  lastPage?: string;
  publicationDateIso: string;
  dateLabel: string;
  year: string;
  authorsList: string[];
  authorsPrefix: string;
  authorHighlight: string;
  authorsSuffix: string;
  title: string;
  doi?: string;
  doiUrl?: string;
  summary: string;
  metrics: PublicationMetric[];
  comparison?: {
    label: string;
    modelLabel: string;
    modelValue: number;
    baselineLabel: string;
    baselineValue: number;
    unit: string;
    pValue: string;
  };
  bibtex: string;
  citationText: string;
  relatedProjectId?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  ongoing?: boolean;
  bullets?: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export interface LeadershipItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  bullets?: string[];
}

const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
  "erangahashanperera@gmail.com";

export const profile = {
  name: "Hashan Eranga",
  alternateNames: ["Hashan Eranga Perera", "H. E. Perera", "A. L. H. E. Perera"],
  initials: "HE",
  title: "AI Engineer",
  headline: "AI Engineer | Generative AI, RAG, Agentic AI & Machine Learning",
  focusAreas: [
    "Generative AI",
    "RAG",
    "Agentic AI",
    "Machine Learning",
  ] as const,
  location: "Colombo, Sri Lanka",
  phone: "+94 777 128 598",
  phoneHref: "tel:+94777128598",
  email: CONTACT_EMAIL,
  emailHref: `mailto:${CONTACT_EMAIL}`,
  website: "https://hashaneranga.github.io",
  websiteLabel: "hashaneranga.github.io",
  github: "https://github.com/HashanEranga",
  githubLabel: "github.com/HashanEranga",
  linkedin: "https://www.linkedin.com/in/hashaneranga",
  linkedinLabel: "linkedin.com/in/hashaneranga",
  researchGate: "https://www.researchgate.net/profile/Hashan-Perera-4",
  researchGateLabel: "ResearchGate",
  cvPdfPath: "/HashanEranga_AI_Engineer_CV.pdf",
  portraitWebp: "/images/hashan-eranga.webp",
  portraitJpg: "/images/hashan-eranga.jpg",
  ogImage: "/images/og-card.png",
  summary:
    "AI-focused Senior Software Engineer with 5 years of experience in software engineering and applied AI, and data science and machine learning project work since 2021. Builds LLM applications, RAG pipelines, and AI agents that run in production in enterprise healthcare software, including an LLM-based patient progress notes generator. Works with Semantic Kernel, LangChain, and MCP for agent development, and Langfuse for LLM observability. Co-author of peer-reviewed machine learning research in Nutrition & Food Science; experienced in fine-tuning, model evaluation, computer vision, and predictive modelling in Python, with MLOps foundations in Kubernetes, Docker, CI/CD, and model serving. Currently reading for an MSc in Artificial Intelligence.",
  shortPitch:
    "Building production LLM agents, RAG pipelines, and clinical AI systems—backed by 5 years of software engineering, peer-reviewed ML research, and an ongoing MSc in Artificial Intelligence.",
  summaryHighlights: [
    "Production LLM applications, RAG pipelines & AI agents in enterprise healthcare software",
    "Semantic Kernel, LangChain, MCP for agent orchestration & Langfuse for LLM observability",
    "Co-author of peer-reviewed ML research in Nutrition & Food Science (Emerald), BIIRC & iPURSE",
    "Fine-tuning, model evaluation, computer vision & MLOps in Kubernetes, Docker, CI/CD & FastAPI",
  ],
} as const;

export const signalMetrics: SignalMetric[] = [
  {
    value: "5 Years",
    label: "Applied AI & Software Eng",
    detail: "ML & Data Science since 2021",
    icon: "briefcase",
    accent: "emerald",
  },
  {
    value: "3 Papers",
    label: "Peer-Reviewed Research",
    detail: "Emerald Journal · BIIRC · iPURSE",
    icon: "book",
    accent: "amber",
  },
  {
    value: "8 Systems",
    label: "AI, Agentic & ML Projects",
    detail: "5 GenAI / Agents · 3 ML & Vision",
    icon: "sparkles",
    accent: "neutral",
  },
  {
    value: "MSc AI",
    label: "Kingston University, UK",
    detail: "Clinical AI agent safety dissertation",
    icon: "graduation",
    accent: "emerald",
  },
];

export const publications: PublicationItem[] = [
  {
    id: "nfs-2026",
    slug: "estimating-glycemic-load-machine-learning",
    type: "journal",
    typeLabel: "Peer-Reviewed Journal Article",
    venueShort: "Nutrition & Food Science · Emerald",
    venueFull: "Nutrition & Food Science (Emerald), Dec. 2026",
    venueTitle: "Nutrition & Food Science",
    publisher: "Emerald",
    publicationDateIso: "2026/12",
    dateLabel: "Dec. 2026",
    year: "2026",
    authorsList: ["S. K. Bhagya", "L. M. Bandara", "H. E. Perera"],
    authorsPrefix: "S. K. Bhagya, L. M. Bandara, ",
    authorHighlight: "H. E. Perera",
    authorsSuffix: " et al.",
    title:
      "Estimating glycemic load from food composition data: development and independent evaluation of a machine learning model",
    doi: "10.1108/NFS-05-2026-0250",
    doiUrl: "https://doi.org/10.1108/NFS-05-2026-0250",
    summary:
      "Evaluated 6 models on 775 foods (RF R² = 0.80); outperformed published equation on a 74-food independent set (RMSE = 7.75 vs. 10.48, p = 0.000124).",
    metrics: [
      { label: "Models Evaluated", value: "6", sub: "on 775 foods" },
      { label: "Random Forest R²", value: "0.80", sub: "development set" },
      { label: "Independent RMSE", value: "7.75", sub: "vs. 10.48 equation" },
      { label: "Significance", value: "p = 0.000124", sub: "74-food test set" },
    ],
    comparison: {
      label: "Independent Evaluation RMSE (74-food test set, lower is better)",
      modelLabel: "ML Model (RF)",
      modelValue: 7.75,
      baselineLabel: "Published Equation",
      baselineValue: 10.48,
      unit: "RMSE",
      pValue: "p = 0.000124",
    },
    bibtex: `@article{bhagya2026estimating,
  author  = {Bhagya, S. K. and Bandara, L. M. and Perera, H. E. and others},
  title   = {Estimating glycemic load from food composition data: development and independent evaluation of a machine learning model},
  journal = {Nutrition \\& Food Science},
  publisher = {Emerald},
  year    = {2026},
  month   = {dec},
  doi     = {10.1108/NFS-05-2026-0250}
}`,
    citationText:
      'S. K. Bhagya, L. M. Bandara, H. E. Perera et al., "Estimating glycemic load from food composition data: development and independent evaluation of a machine learning model," Nutrition & Food Science, Emerald, Dec. 2026. doi:10.1108/NFS-05-2026-0250.',
    relatedProjectId: "predictgl",
  },
  {
    id: "biirc-2025",
    slug: "mlp-glycemic-load-estimation-biirc-2025",
    type: "conference",
    typeLabel: "Conference Paper",
    venueShort: "BIIRC 2025",
    venueFull: "Proc. 3rd BIIRC, Vol. 1(3), pp. 182–186, 2025",
    venueTitle: "Proceedings of the 3rd BIIRC",
    volume: "1",
    issue: "3",
    firstPage: "182",
    lastPage: "186",
    publicationDateIso: "2025",
    dateLabel: "2025",
    year: "2025",
    authorsList: ["N. K. B. L. M. Bandara", "G. S. K. Bhagya", "A. L. H. E. Perera"],
    authorsPrefix: "N. K. B. L. M. Bandara, G. S. K. Bhagya, ",
    authorHighlight: "A. L. H. E. Perera",
    authorsSuffix: " et al.",
    title:
      "Development of a Multilayer Perceptron Architecture to Improve Glycemic Load Estimation from Nutritional Features over Traditional Machine Learning Models",
    summary:
      "Custom MLP improved GL estimation (R² = 0.84, RMSE = 8.14) over RF, XGBoost, and SVR.",
    metrics: [
      { label: "Custom MLP R²", value: "0.84", sub: "improved fit" },
      { label: "Custom MLP RMSE", value: "8.14", sub: "GL estimation" },
      { label: "Baselines Beaten", value: "RF · XGB · SVR", sub: "traditional ML" },
    ],
    bibtex: `@inproceedings{bandara2025mlp,
  author    = {Bandara, N. K. B. L. M. and Bhagya, G. S. K. and Perera, A. L. H. E. and others},
  title     = {Development of a Multilayer Perceptron Architecture to Improve Glycemic Load Estimation from Nutritional Features over Traditional Machine Learning Models},
  booktitle = {Proceedings of the 3rd BIIRC},
  volume    = {1},
  number    = {3},
  pages     = {182--186},
  year      = {2025}
}`,
    citationText:
      'N. K. B. L. M. Bandara, G. S. K. Bhagya, A. L. H. E. Perera et al., "Development of a Multilayer Perceptron Architecture to Improve Glycemic Load Estimation from Nutritional Features over Traditional Machine Learning Models," Proc. 3rd BIIRC, Vol. 1(3), pp. 182–186, 2025.',
    relatedProjectId: "predictgl",
  },
  {
    id: "ipurse-2025",
    slug: "predictgl-ai-web-application-ipurse-2025",
    type: "conference",
    typeLabel: "Conference Paper",
    venueShort: "iPURSE 2025",
    venueFull: "Proc. Peradeniya Univ. Int. Research Symp. (iPURSE), Vol. 26, 2025",
    venueTitle: "Proceedings of the Peradeniya University International Research Symposium (iPURSE)",
    volume: "26",
    publicationDateIso: "2025",
    dateLabel: "2025",
    year: "2025",
    authorsList: ["G. S. K. Bhagya", "N. K. B. L. M. Bandara", "A. L. H. E. Perera"],
    authorsPrefix: "G. S. K. Bhagya, N. K. B. L. M. Bandara, ",
    authorHighlight: "A. L. H. E. Perera",
    authorsSuffix: " et al.",
    title:
      "PredictGL: An AI-Driven Web Application for Glycemic Load Prediction Using Nutritional Composition Data",
    summary:
      "Validated PredictGL via usability (n = 40; 90% higher confidence) and expert (n = 31) evaluations.",
    metrics: [
      { label: "Usability Study", value: "n = 40", sub: "user cohort" },
      { label: "Higher Confidence", value: "90%", sub: "reported in study" },
      { label: "Expert Evaluation", value: "n = 31", sub: "domain reviewers" },
    ],
    bibtex: `@inproceedings{bhagya2025predictgl,
  author    = {Bhagya, G. S. K. and Bandara, N. K. B. L. M. and Perera, A. L. H. E. and others},
  title     = {PredictGL: An AI-Driven Web Application for Glycemic Load Prediction Using Nutritional Composition Data},
  booktitle = {Proceedings of the Peradeniya University International Research Symposium (iPURSE)},
  volume    = {26},
  year      = {2025}
}`,
    citationText:
      'G. S. K. Bhagya, N. K. B. L. M. Bandara, A. L. H. E. Perera et al., "PredictGL: An AI-Driven Web Application for Glycemic Load Prediction Using Nutritional Composition Data," Proc. Peradeniya Univ. Int. Research Symp. (iPURSE), Vol. 26, 2025.',
    relatedProjectId: "predictgl",
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "csi-senior",
    role: "Senior Software Engineer",
    company: "Cloud Solutions International",
    period: "April 2025 – Present",
    location: "Colombo, Sri Lanka",
    isCurrent: true,
    headline:
      "Production LLM healthcare notes generator, Semantic Kernel & MCP agents, RAG pipelines, AI guardrails, and Kubernetes delivery.",
    bullets: [
      "Co-developed an LLM-based patient progress notes generator, now in production",
      "Build production Semantic Kernel agents in .NET with tool calling, orchestration, and MCP-exposed services",
      "Develop production RAG pipelines over internal documents: ingestion, chunking, embeddings, and vector search",
      "Integrate OpenAI, Azure OpenAI, and local models behind one layer to swap models on cost, latency, and quality",
      "Define AI evaluation and guardrails: rubric scoring, grounding checks, and cost and latency budgets before rollout",
      "Apply MLOps-aligned delivery practices: containerised services, Kubernetes deployment, and CI/CD releases",
      "Lead enterprise application design; mentor engineers on responsible AI-assisted development",
    ],
    tags: [
      "Semantic Kernel",
      ".NET",
      "MCP",
      "RAG",
      "Azure OpenAI",
      "OpenAI",
      "Guardrails",
      "Kubernetes",
      "CI/CD",
    ],
  },
  {
    id: "csi-se",
    role: "Software Engineer",
    company: "Cloud Solutions International",
    period: "February 2023 – April 2025",
    location: "Colombo, Sri Lanka",
    headline:
      "Full-stack enterprise healthcare features (.NET & Angular), Docker/Kubernetes containerisation, and database modernisation.",
    bullets: [
      "Developed full-stack features for large-scale enterprise healthcare applications using .NET and Angular",
      "Built and maintained containerised environments with Docker and Kubernetes, including multi-stage image builds",
      "Modernised legacy modules and improved database schemas, queries, and runtime performance",
    ],
    tags: [".NET", "Angular", "Docker", "Kubernetes", "SQL", "Enterprise Healthcare"],
  },
  {
    id: "future-labs",
    role: "Associate Software Engineer",
    company: "Future Labs",
    period: "August 2022 – February 2023",
    location: "Colombo, Sri Lanka",
    headline:
      "Cloud-native web and mobile engineering with hands-on machine learning, data analytics, and DevOps pipelines.",
    bullets: [
      "Developed cloud-native web and mobile applications across the full development lifecycle",
      "Gained hands-on experience in machine learning, data analytics, and DevOps pipelines",
    ],
    tags: ["Cloud-Native", "Machine Learning", "Data Analytics", "DevOps"],
  },
  {
    id: "spark-teams",
    role: "Software Engineer Intern",
    company: "Spark Teams",
    period: "January 2022 – June 2022",
    location: "Malabe, Sri Lanka",
    headline:
      "Cross-functional software development with technical, marketing, and business analysis teams.",
    bullets: [
      "Developed software with technical, marketing, and business analysis teams",
    ],
    tags: ["Cross-Functional Engineering", "Software Development"],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "prompt-tune-rag-bench",
    title: "Prompting vs. Fine-Tuning vs. RAG Benchmark",
    shortTitle: "Prompting vs. Fine-Tuning vs. RAG",
    tagline:
      "End-to-end benchmark comparing prompting, QLoRA fine-tuning, and FAISS RAG scored by an independent LLM judge.",
    keyStat: "100 Qs · ~1,000 answers",
    icon: "chart",
    category: "genai",
    categoryLabel: "Generative & Agentic AI",
    year: "2026",
    stack: ["Python", "FAISS", "Ollama", "QLoRA", "pandas"],
    repoName: "prompt-tune-rag-bench",
    repoUrl: "https://github.com/HashanEranga/prompt-tune-rag-bench",
    bullets: [
      "Compared three AI approaches on 100 held-out questions across about 10 models, producing roughly 1,000 answers",
      "Built the RAG pipeline end to end, fine-tuned three model sizes, and scored outputs with an independent LLM judge",
    ],
    highlights: ["100 held-out questions", "~10 models · ~1,000 answers", "3 fine-tuned model sizes"],
    pipeline: [
      { label: "3 Approaches", sublabel: "Prompt · QLoRA · RAG" },
      { label: "FAISS + Ollama", sublabel: "~10 Models" },
      { label: "100 Held-Out Qs", sublabel: "~1,000 Answers" },
      { label: "LLM Judge", sublabel: "Independent Scoring" },
    ],
  },
  {
    id: "hashforge",
    title: "HashForge: Multi-Agent Engineering Platform",
    shortTitle: "HashForge",
    tagline:
      "22-stage autonomous engineering pipeline with 18 role-based agents, cross-review, and 4 human sign-off gates.",
    keyStat: "22 stages · 18 agents",
    icon: "network",
    category: "genai",
    categoryLabel: "Generative & Agentic AI",
    year: "2026",
    stack: ["Claude Code", "Agent Orchestration"],
    bullets: [
      "Designed a 22-stage pipeline with 18 role-based agents, independent cross-review, and four human sign-off points",
    ],
    highlights: ["22-stage pipeline", "18 role-based agents", "4 human sign-off points"],
    pipeline: [
      { label: "22 Stages", sublabel: "Structured Lifecycle" },
      { label: "18 Agents", sublabel: "Role-Based" },
      { label: "Cross-Review", sublabel: "Independent Audit" },
      { label: "4 Sign-Offs", sublabel: "Human-in-the-Loop" },
    ],
  },
  {
    id: "tickmark",
    title: "Tickmark: Audit Risk Review Platform",
    shortTitle: "Tickmark",
    tagline:
      "ISA 240 financial audit LangGraph workflow combining rules-first scoring, specialist agents, and a figure verifier.",
    keyStat: "ISA 240 · LangGraph",
    icon: "shield",
    status: "Design Stage",
    category: "genai",
    categoryLabel: "Generative & Agentic AI",
    year: "2026",
    stack: ["LangChain", "LangGraph", "Multi-Agent Architecture", "Financial Data"],
    repoName: "tickmark",
    repoUrl: "https://github.com/HashanEranga/tickmark",
    bullets: [
      "Authored architecture and specifications for ranking high-risk journal entries under the ISA 240 audit standard",
      "Designed a LangGraph workflow with rules-first scoring, specialist agents that explain each flag, and a verifier that rejects unsupported figures",
    ],
    highlights: ["ISA 240 audit standard", "Rules-first scoring", "Unsupported-figure verifier"],
    pipeline: [
      { label: "Journal Entries", sublabel: "ISA 240 Standard" },
      { label: "Rules-First", sublabel: "Risk Scoring" },
      { label: "Specialists", sublabel: "Flag Explanations" },
      { label: "Verifier", sublabel: "Rejects Unsupported" },
    ],
  },
  {
    id: "traffic-congestion-analyser",
    title: "Traffic Congestion Analyser",
    shortTitle: "Traffic Congestion Analyser",
    tagline:
      "Multimodal GPT-4o-mini vision system classifying traffic congestion and detecting faulty cameras as structured JSON.",
    keyStat: "GPT-4o-mini Vision",
    icon: "camera",
    category: "genai",
    categoryLabel: "Generative & Agentic AI",
    year: "2026",
    stack: ["C#", "Semantic Kernel", "Azure OpenAI"],
    repoName: "MultiModel_TrafficCongestion_Describer_App",
    repoUrl:
      "https://github.com/HashanEranga/MultiModel_TrafficCongestion_Describer_App",
    bullets: [
      "Classifies congestion and detects faulty cameras from images using GPT-4o-mini vision, with structured JSON output",
    ],
    highlights: ["GPT-4o-mini vision", "Faulty camera detection", "Structured JSON output"],
    pipeline: [
      { label: "Camera Frame", sublabel: "Image Input" },
      { label: "Semantic Kernel", sublabel: "C# Orchestration" },
      { label: "GPT-4o-mini", sublabel: "Azure OpenAI Vision" },
      { label: "JSON Output", sublabel: "Congestion & Health" },
    ],
  },
  {
    id: "hashcode-pr-reviewer",
    title: "HashCode: AI Pull Request Reviewer",
    shortTitle: "HashCode PR Reviewer",
    tagline:
      "Privacy-first CLI pull request reviewer powered by local Ollama LLMs so proprietary code never leaves the network.",
    keyStat: "100% Local LLM",
    icon: "lock",
    category: "genai",
    categoryLabel: "Generative & Agentic AI",
    year: "2026",
    stack: ["Python", "Typer", "Ollama"],
    repoName: "HashCode_PR_Reviewer",
    repoUrl: "https://github.com/HashanEranga/HashCode_PR_Reviewer",
    bullets: [
      "Reviews pull requests on a local LLM, so proprietary code never leaves the network",
    ],
    highlights: ["Local LLM via Ollama", "Zero external code egress", "Python Typer CLI"],
    pipeline: [
      { label: "PR Diff", sublabel: "Local Repository" },
      { label: "Typer CLI", sublabel: "Python Runner" },
      { label: "Local Ollama", sublabel: "On-Network LLM" },
      { label: "Code Review", sublabel: "Private Feedback" },
    ],
  },
  {
    id: "predictgl",
    title: "PredictGL: Glycemic Load Prediction Platform",
    shortTitle: "PredictGL",
    tagline:
      "FastAPI ML-serving platform, MongoDB store, and Angular app delivering portion-adjusted mixed-meal glycemic load predictions.",
    keyStat: "3 Published Papers",
    icon: "activity",
    category: "ml",
    categoryLabel: "Machine Learning & Data Science",
    year: "2025–2026",
    stack: ["Python", "scikit-learn", "FastAPI", "MongoDB", "Angular"],
    repoName: "glycemic_load_backend",
    repoUrl: "https://github.com/HashanEranga/glycemic_load_backend",
    bullets: [
      "Built the FastAPI ML-serving backend, MongoDB store, and Angular web interface for the PredictGL research project",
      "Delivers portion-adjusted and additive mixed-meal glycemic load predictions from food macronutrient profiles",
    ],
    highlights: ["FastAPI ML serving", "Mixed-meal GL predictions", "3 published papers"],
    pipeline: [
      { label: "Macronutrients", sublabel: "Portion Profile" },
      { label: "FastAPI + ML", sublabel: "scikit-learn Serving" },
      { label: "MongoDB", sublabel: "Food Data Store" },
      { label: "Angular App", sublabel: "Mixed-Meal GL" },
    ],
    relatedPublicationIds: ["nfs-2026", "biirc-2025", "ipurse-2025"],
  },
  {
    id: "brain-tumour-mri",
    title: "Brain Tumour Detection from MRI",
    shortTitle: "Brain Tumour MRI CNN",
    tagline:
      "Convolutional neural network and OpenCV contour-cropping pipeline classifying tumours across 2,473 MRI images.",
    keyStat: "2,473 MRI images",
    icon: "brain",
    category: "ml",
    categoryLabel: "Machine Learning & Data Science",
    year: "2021",
    stack: ["TensorFlow/Keras", "OpenCV", "scikit-learn"],
    repoName: "ML-Project-Brain-Tumor-Detection",
    repoUrl: "https://github.com/HashanEranga/ML-Project-Brain-Tumor-Detection",
    bullets: [
      "Trained a convolutional neural network to classify tumours on 2,473 original and augmented MRI images",
      "Built preprocessing pipeline: contour-based brain cropping, normalisation, augmentation, and train/val/test splits",
    ],
    highlights: ["2,473 MRI images", "Contour-based cropping", "CNN classifier"],
    pipeline: [
      { label: "MRI Scans", sublabel: "2,473 Images" },
      { label: "OpenCV Prep", sublabel: "Crop & Normalise" },
      { label: "Data Splits", sublabel: "Augment & Split" },
      { label: "Keras CNN", sublabel: "Tumour Classifier" },
    ],
  },
  {
    id: "diabetic-retinopathy",
    title: "Diabetic Retinopathy Image Analysis",
    shortTitle: "Diabetic Retinopathy Analysis",
    tagline:
      "Retinal image preprocessing pipeline using contour detection, histogram equalisation, wavelet transforms, and augmentation.",
    keyStat: "Wavelets + OpenCV",
    icon: "eye",
    category: "ml",
    categoryLabel: "Machine Learning & Data Science",
    year: "2021",
    stack: ["Python", "OpenCV", "Keras", "PyWavelets"],
    repoName: "ML-Project-Diabetic-Retinopathy-Detection",
    repoUrl:
      "https://github.com/HashanEranga/ML-Project-Diabetic-Retinopathy-Detection",
    bullets: [
      "Prepared retinal images using contour detection, histogram equalisation, wavelet transforms, and augmentation",
    ],
    highlights: ["Wavelet transforms", "Histogram equalisation", "Retinal preprocessing"],
    pipeline: [
      { label: "Retinal Input", sublabel: "Fundus Images" },
      { label: "Contour + Hist", sublabel: "OpenCV Equalisation" },
      { label: "PyWavelets", sublabel: "Wavelet Transform" },
      { label: "Augmentation", sublabel: "Keras Ready" },
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "genai-agents",
    category: "Generative & Agentic AI",
    shortLabel: "Agentic AI",
    icon: "sparkles",
    summary: "Production LLM applications, tool-calling agents, and structured multi-agent workflows.",
    items: [
      "LLMs",
      "Prompt Engineering",
      "LangChain",
      "Semantic Kernel",
      "Tool/Function Calling",
      "Model Context Protocol (MCP)",
      "Multi-Agent Orchestration",
      "Structured Output",
    ],
  },
  {
    id: "rag-vector",
    category: "RAG & Vector Search",
    shortLabel: "RAG & Search",
    icon: "database",
    summary: "End-to-end grounded retrieval over internal knowledge corpora.",
    items: [
      "Document Ingestion",
      "Chunking",
      "Embeddings",
      "FAISS",
      "Chroma",
      "Grounded Question Answering",
    ],
  },
  {
    id: "ml-dl",
    category: "ML & Deep Learning",
    shortLabel: "ML & Deep Learning",
    icon: "brain",
    summary: "Predictive tabular modelling, neural networks, and computer vision.",
    items: [
      "scikit-learn",
      "TensorFlow/Keras",
      "CNNs",
      "MLPs",
      "Random Forest",
      "XGBoost",
      "OpenCV",
    ],
  },
  {
    id: "data-science",
    category: "Data Science",
    shortLabel: "Data Science",
    icon: "chart",
    summary: "Statistical exploration, data hygiene, and experimental pipelines in Python.",
    items: [
      "Python",
      "pandas",
      "NumPy",
      "Matplotlib",
      "Data Cleaning",
      "Missing-Value Imputation",
      "Outlier Analysis",
    ],
  },
  {
    id: "finetuning-eval",
    category: "Fine-Tuning & Evaluation",
    shortLabel: "Fine-Tuning & Eval",
    icon: "sliders",
    summary: "Parameter-efficient adaptation and rigorous pre-release evaluation.",
    items: [
      "OpenAI Fine-Tuning API",
      "LoRA/QLoRA",
      "LLM-as-Judge",
      "Faithfulness Scoring",
    ],
  },
  {
    id: "llmops-mlops",
    category: "LLMOps & MLOps Foundations",
    shortLabel: "LLMOps & MLOps",
    icon: "server",
    summary: "Observability, containerised serving, and latency/cost governance.",
    items: [
      "Langfuse (LLM tracing and observability)",
      "Kubernetes",
      "Docker",
      "CI/CD",
      "Model Serving with FastAPI",
      "Pre-Release Evaluation",
      "Cost and Latency Tracking",
    ],
  },
  {
    id: "models-cloud",
    category: "Models & Cloud AI",
    shortLabel: "Models & Cloud AI",
    icon: "cloud",
    summary: "Multi-provider frontier and local open-weight model integration.",
    items: [
      "Azure OpenAI",
      "OpenAI",
      "Anthropic Claude",
      "Google Gemini",
      "Llama and Qwen through Ollama",
    ],
  },
  {
    id: "software-eng",
    category: "Software Engineering",
    shortLabel: "Software Eng",
    icon: "code",
    summary: "Enterprise full-stack architecture, APIs, microservices, and cloud systems.",
    items: [
      "Python",
      "C#/.NET",
      "TypeScript",
      "Angular",
      "SQL",
      "REST APIs",
      "Microservices",
      "Azure",
    ],
  },
];

export const education: EducationItem[] = [
  {
    id: "msc-ai",
    institution: "Kingston University, UK",
    degree: "MSc Artificial Intelligence – Ongoing",
    period: "September 2026 – Present",
    location: "Colombo, Sri Lanka",
    ongoing: true,
    bullets: [
      "Dissertation: LoRA fine-tuning and runtime monitoring to detect patient-state errors in clinical AI agents",
      "Modules include Big Data & Data Mining, Data Analytics & Visualisation, and Ethics & Regulation of AI",
    ],
  },
  {
    id: "bsc-ce",
    institution: "University of Peradeniya",
    degree: "BSc. (Hons) in Computer Engineering (3.4 GPA)",
    period: "2017 – 2022",
    location: "Peradeniya, Sri Lanka",
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "Develop Agentic .NET Applications Using Semantic Kernel",
    issuer: "Udemy",
    year: "2026",
  },
  {
    title: "Fundamentals of Agentic AI",
    issuer: "BuildrLabs, programme coursework",
    year: "2026",
  },
  {
    title: "Containerization & Container Orchestration (Docker & Kubernetes)",
    issuer: "DataCamp",
    year: "2025",
  },
  {
    title: "Artificial Intelligence in Embedded Systems",
    issuer: "Professional Certificate",
    year: "2021",
  },
  {
    title: "Fundamentals of TinyML",
    issuer: "edX",
    year: "2021",
  },
];

export const leadership: LeadershipItem[] = [
  {
    role: "Casual Instructor",
    organization: "University of Peradeniya – Faculty of Engineering",
    period: "May 2021 – October 2022",
    location: "Peradeniya, Sri Lanka",
    bullets: ["Delivered lectures and labs; mentored final-year projects"],
  },
  {
    role: "Project Lead – Technical Activities Sub-Committee",
    organization: "IEEE Sri Lanka Section – Student Activities Committee (SLSAC)",
    period: "March 2022 – February 2023",
    location: "Sri Lanka",
  },
];
