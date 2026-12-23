export const site = {
  url: "https://hashaneranga.github.io",
  name: "Hashan Eranga",
  title: "Hashan Eranga | AI Engineer and Senior Software Engineer, Sri Lanka",
  description:
    "Hashan Eranga is a Senior Software Engineer in Colombo, Sri Lanka, who builds LLM applications, RAG pipelines, and AI agents, and measures how well they work.",
  /** Set by the owner as the CONTACT_EMAIL repository variable. The email line is hidden when it is empty. */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  phone: "+94 777 128 598",
  linkedin: "https://www.linkedin.com/in/hashaneranga",
  github: "https://github.com/HashanEranga",
};

export const experience = [
  {
    title: "Senior Software Engineer",
    company: "Cloud Solutions International",
    place: "Colombo, Sri Lanka",
    start: "Apr 2025",
    end: "present",
    points: [
      "Co-developed an LLM-based patient progress notes generator, now in production.",
      "Build production Semantic Kernel agents in .NET with tool calling, orchestration, and internal services exposed through MCP.",
      "Develop RAG pipelines over internal documents: ingestion, chunking, embeddings, and vector search.",
      "Integrate OpenAI, Azure OpenAI, and local models behind one layer, so models can be swapped on cost, latency, and quality.",
      "Define evaluation and guardrails before rollout: rubric scoring, grounding checks, and cost and latency budgets.",
      "Deliver containerised services through Kubernetes and CI/CD, and mentor engineers on responsible AI-assisted development.",
    ],
  },
  {
    title: "Software Engineer",
    company: "Cloud Solutions International",
    place: "Colombo, Sri Lanka",
    start: "Feb 2023",
    end: "Apr 2025",
    points: [
      "Developed full-stack features for large-scale enterprise healthcare applications with .NET and Angular.",
      "Built and maintained containerised environments with Docker and Kubernetes.",
      "Modernised legacy modules and improved database schemas, queries, and runtime performance.",
    ],
  },
  {
    title: "Associate Software Engineer",
    company: "Future Labs",
    place: "Colombo, Sri Lanka",
    start: "Aug 2022",
    end: "Feb 2023",
    points: [
      "Developed cloud-native web and mobile applications across the full development lifecycle.",
      "Gained hands-on experience in machine learning, data analytics, and DevOps pipelines.",
    ],
  },
  {
    title: "Software Engineer Intern",
    company: "Spark Teams",
    place: "Malabe, Sri Lanka",
    start: "Jan 2022",
    end: "Jun 2022",
    points: ["Developed software with technical, marketing, and business analysis teams."],
  },
  {
    title: "Casual Instructor",
    company: "University of Peradeniya",
    place: "Peradeniya, Sri Lanka",
    start: "May 2021",
    end: "Oct 2022",
    points: ["Delivered engineering lectures and labs, and mentored final-year projects."],
  },
];

export const skills = [
  { area: "Generative and agentic AI", items: "LLMs, prompt engineering, Semantic Kernel, LangChain, tool calling, Model Context Protocol (MCP), multi-agent orchestration, structured output" },
  { area: "RAG and vector search", items: "Document ingestion, chunking, embeddings, FAISS, Chroma, grounded question answering" },
  { area: "Fine-tuning and evaluation", items: "OpenAI fine-tuning API, LoRA and QLoRA, LLM-as-judge, faithfulness scoring" },
  { area: "Machine learning and data science", items: "Python, scikit-learn, TensorFlow and Keras, CNNs, Random Forest, OpenCV, pandas, NumPy, Matplotlib" },
  { area: "LLMOps and MLOps foundations", items: "Langfuse tracing, Docker, Kubernetes, CI/CD, model serving with FastAPI, cost and latency tracking" },
  { area: "Models", items: "Azure OpenAI, OpenAI, Anthropic Claude, Google Gemini, Llama and Qwen through Ollama" },
  { area: "Software engineering", items: "C#, .NET, TypeScript, Angular, SQL, REST APIs, microservices, Microsoft Azure" },
];

export const education = [
  {
    title: "MSc Artificial Intelligence",
    school: "Kingston University, UK",
    when: "Sep 2026 to present",
    note: "Dissertation on LoRA fine-tuning and runtime monitoring to detect patient-state errors in clinical AI agents.",
  },
  {
    title: "BSc (Hons) Computer Engineering",
    school: "University of Peradeniya",
    when: "2017 to 2022",
    note: "Faculty of Engineering, GPA 3.4.",
  },
];

export const certifications = [
  { name: "Develop Agentic .NET Applications Using Semantic Kernel", issuer: "Udemy", year: "2026" },
  { name: "Fundamentals of Agentic AI", issuer: "BuildrLabs, programme coursework", year: "2026" },
  { name: "Containerization and Container Orchestration (Docker and Kubernetes)", issuer: "DataCamp", year: "2025" },
  { name: "Artificial Intelligence in Embedded Systems", issuer: "Professional Certificate", year: "2021" },
  { name: "Fundamentals of TinyML", issuer: "edX", year: "2021" },
];
