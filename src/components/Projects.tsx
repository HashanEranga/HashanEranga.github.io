'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Github } from 'lucide-react';

type Project = {
  name: string;
  year: string;
  description: string;
  technologies: string[];
  repo?: string;
};

const projectGroups: { title: string; projects: Project[] }[] = [
  {
    title: "Generative & Agentic AI",
    projects: [
      {
        name: "Prompting vs. Fine-Tuning vs. RAG",
        year: "2026",
        description: "A benchmark that answers 100 held-out questions three ways across about 10 models, with roughly 1,000 answers scored by an independent LLM judge.",
        technologies: ["Python", "FAISS", "Ollama", "QLoRA", "pandas"],
        repo: "prompt-tune-rag-bench"
      },
      {
        name: "HashForge",
        year: "2026",
        description: "A multi-agent engineering platform with a 22-stage pipeline, 18 role-based agents, independent cross-review, and four human sign-off points.",
        technologies: ["Claude Code", "Agent Orchestration"]
      },
      {
        name: "Tickmark (design stage)",
        year: "2026",
        description: "Architecture and specifications for ranking high-risk journal entries under ISA 240. Rules rank the entries, agents explain each flag, and a verifier rejects unsupported figures.",
        technologies: ["LangChain", "LangGraph", "Multi-Agent Design"],
        repo: "tickmark"
      },
      {
        name: "Traffic Congestion Analyser",
        year: "2026",
        description: "Classifies traffic congestion and detects faulty cameras from images using GPT-4o-mini vision, returning structured JSON.",
        technologies: ["C#", "Semantic Kernel", "Azure OpenAI"],
        repo: "MultiModel_TrafficCongestion_Describer_App"
      },
      {
        name: "HashCode PR Reviewer",
        year: "2026",
        description: "A command-line tool that reviews pull requests on a local LLM, so proprietary code never leaves the network.",
        technologies: ["Python", "Typer", "Ollama"],
        repo: "HashCode_PR_Reviewer"
      }
    ]
  },
  {
    title: "Machine Learning & Data Science",
    projects: [
      {
        name: "Glycemic Load Prediction",
        year: "2025",
        description: "A Random Forest regression model that predicts glycemic load from food nutrients and portion size, served through a REST API with a web interface.",
        technologies: ["scikit-learn", "FastAPI", "MongoDB"],
        repo: "glycemic_load_backend"
      },
      {
        name: "Brain Tumour Detection from MRI",
        year: "2021",
        description: "A convolutional neural network trained on 2,473 original and augmented MRI images, with contour-based brain cropping.",
        technologies: ["TensorFlow/Keras", "OpenCV", "scikit-learn"],
        repo: "ML-Project-Brain-Tumor-Detection"
      },
      {
        name: "Data Cleaning & Exploratory Analysis",
        year: "2021",
        description: "Cleaning five public datasets covering retail, housing, jobs, sports, and films, including imputation and outlier treatment.",
        technologies: ["pandas", "NumPy", "Matplotlib"],
        repo: "MachineLearning-DataCleaning"
      }
    ]
  }
];

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.05,
  });

  return (
    <section className="py-20 bg-slate-800">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-4 pb-1">
              Projects
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              LLM systems, AI agents, and machine learning work
            </p>
          </div>

          <div className="max-w-6xl mx-auto space-y-12">
            {projectGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-2xl font-bold text-white mb-6">{group.title}</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {group.projects.map((project) => (
                    <article
                      key={project.name}
                      className="flex flex-col bg-slate-900/50 rounded-lg p-6 border border-slate-700 hover:border-blue-500/30 transition-colors duration-300"
                    >
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <h4 className="text-lg font-bold text-white">{project.name}</h4>
                        <span className="text-slate-400 text-sm mt-1">{project.year}</span>
                      </div>
                      <p className="text-slate-300 text-sm leading-relaxed mb-4 flex-grow">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs border border-blue-500/30"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      {project.repo && (
                        <a
                          href={`https://github.com/HashanEranga/${project.repo}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.name} source code on GitHub`}
                          className="inline-flex items-center space-x-2 text-blue-400 hover:text-blue-300 text-sm font-medium mt-4"
                        >
                          <Github size={16} />
                          <span>View code</span>
                        </a>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
