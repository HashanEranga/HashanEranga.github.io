'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const skills: Record<string, string[]> = {
  "Generative & Agentic AI": ["LLMs", "Prompt Engineering", "Semantic Kernel", "LangChain", "MCP", "Tool Calling", "Multi-Agent Orchestration"],
  "RAG & Model Evaluation": ["Embeddings", "FAISS", "Chroma", "LoRA / QLoRA", "OpenAI Fine-Tuning", "LLM-as-Judge", "Langfuse"],
  "Machine Learning & Data Science": ["Python", "scikit-learn", "TensorFlow / Keras", "OpenCV", "pandas", "NumPy", "Matplotlib"],
  "Models & Cloud AI": ["Azure OpenAI", "OpenAI", "Anthropic Claude", "Google Gemini", "Ollama"],
  "Software Engineering": ["C#", ".NET / ASP.NET Core", "TypeScript", "Angular", "FastAPI", "REST APIs", "Microservices"],
  "Cloud, DevOps & Data": ["Microsoft Azure", "Docker", "Kubernetes", "CI/CD", "SQL", "MongoDB", "Git"]
};

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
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
            <h2 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-4">
              Technical Skills
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              From LLM systems and machine learning to enterprise delivery
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {Object.entries(skills).map(([category, categorySkills], categoryIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, x: categoryIndex % 2 === 0 ? -30 : 30 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: categoryIndex % 2 === 0 ? -30 : 30 }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
                className="bg-slate-900/50 rounded-lg p-6 border border-slate-700"
              >
                <h3 className="text-2xl font-bold text-white mb-6">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {categorySkills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}