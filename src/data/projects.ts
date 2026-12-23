export type Table = { caption: string; head: string[]; rows: string[][]; highlight?: number };
export type Section = { heading: string; text?: string[]; list?: string[]; table?: Table };
export type CaseStudy = {
  slug: string;
  name: string;
  /** Page heading and search title. */
  heading: string;
  description: string;
  summary: string;
  stack: string[];
  year: string;
  status?: string;
  repos: { label: string; url: string }[];
  sections: Section[];
};

const gh = (repo: string) => `https://github.com/HashanEranga/${repo}`;

export const caseStudies: CaseStudy[] = [
  {
    slug: "rag-vs-fine-tuning-vs-prompting",
    name: "RAG vs fine-tuning vs prompting",
    heading: "RAG vs fine-tuning vs prompting: 1,000 answers, one judge",
    description:
      "A measured comparison of RAG, LoRA fine-tuning, and prompting on 100 questions and 10 model setups. RAG on Llama 3.1 8B beat GPT-4.1 without documents.",
    summary:
      "I answered the same 100 questions with 10 model setups and had an independent LLM score all 1,000 answers. A small local model with documents beat GPT-4.1 without them.",
    stack: ["Python", "FAISS", "Ollama", "LoRA and QLoRA", "pandas"],
    year: "2026",
    repos: [{ label: "Code and data on GitHub", url: gh("prompt-tune-rag-bench") }],
    sections: [
      {
        heading: "The question",
        text: [
          "Teams often choose between prompting, fine-tuning, and retrieval-augmented generation (RAG) by habit. I wanted numbers from one controlled test.",
          "The questions cover a fictional 420-bed hospital described in 13 documents. No model has seen its prices or protocols in training, so a correct fact has to come from the documents.",
        ],
      },
      {
        heading: "How the test works",
        list: [
          "100 held-out questions, locked away from the training split in code.",
          "10 setups: four prompted models, four fine-tuned models, and two RAG pipelines.",
          "RAG searches 830 chunks. Only 126 come from the hospital; the other 704 are unrelated medical text added as distractors.",
          "A judge from a different model family (Claude) scores each answer against the source document with one fixed rubric.",
          "The weighted score is 40% faithfulness, 30% accuracy, 20% completeness, and 10% clarity.",
        ],
      },
      {
        heading: "Results",
        text: ["Each row is the average over the same 100 questions. Scores are out of 5. A safety flag means a wrong answer could cause physical harm or delay urgent care."],
        table: {
          caption: "Selected setups, highest weighted score first",
          head: ["Setup", "Faithfulness", "Accuracy", "Weighted", "Safety flags", "Latency"],
          rows: [
            ["RAG, GPT-4.1", "4.58", "4.03", "4.24", "3%", "5.98 s"],
            ["RAG, Llama 3.1 8B", "4.15", "3.83", "3.97", "5%", "1.20 s"],
            ["Fine-tuned, Llama 3.1 8B", "2.14", "2.01", "2.53", "12%", "1.77 s"],
            ["Prompted, GPT-4.1", "2.00", "1.93", "2.44", "14%", "2.27 s"],
            ["Prompted, Gemini Flash", "1.68", "1.64", "2.18", "18%", "1.99 s"],
            ["Prompted, Llama 3.1 8B", "1.39", "1.35", "1.93", "26%", "2.43 s"],
          ],
          highlight: 1,
        },
      },
      {
        heading: "What I learned",
        list: [
          "Retrieval mattered more than model size. Llama 3.1 8B with documents scored 3.97, against 2.44 for GPT-4.1 without them.",
          "Fine-tuning taught style, not facts. Tuned models gave well-formed answers with invented prices.",
          "Fine-tuning was fast. The smallest tuned model answered in 0.94 seconds.",
          "Retrieval is now the bottleneck. The exact section reached the model on 32 of 100 questions. Accuracy was 4.66 on those, and 3.00 when neither the right section nor the right document was retrieved (GPT-4.1 pipeline).",
        ],
      },
      {
        heading: "Limits",
        text: [
          "The Llama setups use different 4-bit formats, so the comparison is strong but not perfect. The test covers one domain and 100 questions, and an LLM judge can make mistakes.",
        ],
      },
    ],
  },
  {
    slug: "hashforge-multi-agent-platform",
    name: "HashForge",
    heading: "HashForge: a multi-agent software engineering platform",
    description:
      "HashForge coordinates 18 AI agents through a 22-stage software delivery pipeline with independent review, quality gates, and four human sign-off points.",
    summary:
      "18 role-based agents take a product from idea to release-ready software. No agent approves its own work, and people sign off at four points.",
    stack: ["Claude Code", "Agent orchestration", "Workflow design"],
    year: "2026",
    status: "Private repository",
    repos: [],
    sections: [
      {
        heading: "The problem",
        text: ["A single AI coding agent misses its own mistakes. HashForge splits the work between specialist roles and makes a different agent check each result."],
      },
      {
        heading: "How it works",
        list: [
          "A machine-readable pipeline defines 22 stages, from product strategy to final engineering sign-off.",
          "18 lifecycle agents cover the main roles. Specialist agents are added for .NET, Angular, Go, or Rust.",
          "Every artefact has an independent reviewer, fixed in the pipeline definition.",
          "Quality gates block a stage until its checklist passes with evidence. Passed gates are tagged in git.",
          "People approve the requirements, the design, the development plan, and the final result.",
        ],
      },
      {
        heading: "Operating it",
        text: [
          "Five commands run the platform: new, phase, gate, review, and status. About 30 document templates and 25 reusable prompts support them.",
          "To control token use, subagents handle large reads, and context is compacted at stage boundaries.",
        ],
      },
    ],
  },
  {
    slug: "tickmark-audit-journal-entry-review",
    name: "Tickmark",
    heading: "Tickmark: AI-assisted journal entry review for ISA 240",
    description:
      "Design for an audit tool that ranks high-risk journal entries for ISA 240 testing. Rules rank the entries, and AI agents explain each flag with evidence.",
    summary:
      "An audit tool that picks the journal entries most worth an auditor's time. Rules rank them, agents explain them, and code rejects any figure the evidence does not support.",
    stack: ["LangChain", "LangGraph", "DuckDB", "Multi-agent design"],
    year: "2026",
    status: "Design stage",
    repos: [{ label: "Architecture and specs on GitHub", url: gh("tickmark") }],
    sections: [
      {
        heading: "The problem",
        text: [
          "Under ISA 240, auditors must test journal entries for fraud risk. In the brief for this project, a typical ledger holds 400,000 entries and a team can review about 300 of them.",
          "The design must also explain why each entry was picked, because a regulator can ask.",
        ],
      },
      {
        heading: "The design",
        list: [
          "Rules and statistics score every entry. This keeps the ranking repeatable and model costs low.",
          "Only the selected entries reach the agents. A router sends each one to specialists for accounts and amounts, poster and timing, or narration.",
          "A writer agent drafts the justification and cites the criterion and the source record.",
          "A verifier in code rejects any draft that cites a figure or entry missing from the evidence.",
          "If the model is unavailable, each flag still ships with its criterion, its record, and a template explanation.",
        ],
      },
      {
        heading: "Status",
        text: ["The architecture decisions, component specifications, and evaluation plan are written. There are no measured results yet. Tickmark ranks entries, and the auditor draws the conclusion."],
      },
    ],
  },
  {
    slug: "local-llm-code-review-cli",
    name: "HashCode",
    heading: "HashCode: pull request review on a local LLM",
    description:
      "A Python command-line tool that reviews Bitbucket Server pull requests with a local LLM through Ollama, so source code never leaves the network.",
    summary:
      "A command-line tool that reviews Bitbucket pull requests with a model on your own machine, so source code never leaves the network.",
    stack: ["Python", "Typer", "Ollama", "Bitbucket API"],
    year: "2026",
    repos: [{ label: "Code on GitHub", url: gh("HashCode_PR_Reviewer") }],
    sections: [
      {
        heading: "The problem",
        text: ["Many teams cannot send proprietary code to a hosted AI service. HashCode runs the review on a local model instead."],
      },
      {
        heading: "How it works",
        list: [
          "Fetches pull requests and diffs from a self-hosted Bitbucket Server.",
          "Parses each diff into files and hunks, then sends one hunk at a time to the model.",
          "Returns a severity, an issue, and a recommendation for each finding.",
          "Keeps the model client separate, so the provider can be replaced.",
        ],
      },
      {
        heading: "Commands",
        table: {
          caption: "Each stage can be run and checked on its own",
          head: ["Command", "Result"],
          rows: [
            ["hashcode list-prs", "Lists open pull requests"],
            ["hashcode get-pr --id 42", "Shows title, author, and branches"],
            ["hashcode diff --id 42", "Shows the raw diff"],
            ["hashcode analyze-diff --id 42", "Shows hunks per file and a summary"],
            ["hashcode review-pr --id 42", "Runs the AI review"],
          ],
        },
      },
    ],
  },
  {
    slug: "glycemic-load-prediction",
    name: "Glycemic load prediction",
    heading: "Glycemic load prediction with a Random Forest model",
    description:
      "A machine learning web app that predicts the glycemic load of a food portion from its nutrients, using a Random Forest model, FastAPI, MongoDB, and Angular.",
    summary:
      "A web app that estimates the glycemic load of a food portion from its nutrients. I trained the model, built the API, and built the interface.",
    stack: ["scikit-learn", "FastAPI", "MongoDB", "Angular"],
    year: "2025",
    repos: [
      { label: "API on GitHub", url: gh("glycemic_load_backend") },
      { label: "Interface on GitHub", url: gh("glycemic_load_frontend") },
    ],
    sections: [
      {
        heading: "What it does",
        text: ["Glycemic load estimates how much a portion of food raises blood glucose. The app takes a food name, a portion size, and nutrient values, and returns a predicted load for that portion."],
      },
      {
        heading: "How it works",
        list: [
          "A Random Forest regression model, trained with scikit-learn, predicts from the nutrient values.",
          "A FastAPI service loads the model, scales the result to the portion size, and stores each prediction in MongoDB.",
          "Search endpoints return saved predictions and glycemic index records, including foods for mixed meals.",
          "An Angular interface calls the API.",
        ],
      },
      { heading: "Limits", text: ["This is a learning project. It is not a medical device and should not guide treatment."] },
    ],
  },
];

export const otherProjects = [
  { name: "Traffic congestion analyser", text: "Rates congestion and spots faulty cameras from images with GPT-4o-mini vision.", stack: "C#, Semantic Kernel, Azure OpenAI", year: "2026", url: gh("MultiModel_TrafficCongestion_Describer_App") },
  { name: "Brain tumour detection from MRI", text: "A convolutional network trained on 2,473 original and augmented MRI images.", stack: "TensorFlow, Keras, OpenCV", year: "2021", url: gh("ML-Project-Brain-Tumor-Detection") },
  { name: "Data cleaning notebooks", text: "Imputation and outlier treatment on five public datasets.", stack: "pandas, NumPy", year: "2021", url: gh("MachineLearning-DataCleaning") },
];
