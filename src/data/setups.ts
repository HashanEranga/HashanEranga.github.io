/** Averages per setup, from results/master_table.csv in the prompt-tune-rag-bench repository. */
type Method = "RAG" | "Fine-tuned" | "Prompted";
export const setups: { name: string; method: Method; score: number; latency: number; flags: number; label?: "left" | "right" }[] = [
  { name: "GPT-4.1", method: "RAG", score: 4.24, latency: 5.98, flags: 3, label: "right" },
  { name: "Llama 3.1 8B", method: "RAG", score: 3.97, latency: 1.2, flags: 5, label: "right" },
  { name: "Llama 3.1 8B", method: "Fine-tuned", score: 2.53, latency: 1.77, flags: 12 },
  { name: "GPT-4.1", method: "Prompted", score: 2.44, latency: 2.27, flags: 14, label: "right" },
  { name: "Gemini Flash", method: "Prompted", score: 2.18, latency: 1.99, flags: 18 },
  { name: "Qwen 3.5 9B", method: "Prompted", score: 2.04, latency: 8.68, flags: 19, label: "left" },
  { name: "Llama 3.1 8B", method: "Prompted", score: 1.93, latency: 2.43, flags: 26 },
  { name: "Qwen 2.5 1.5B", method: "Fine-tuned", score: 1.9, latency: 1.23, flags: 19 },
  { name: "Qwen 2.5 3B", method: "Fine-tuned", score: 1.87, latency: 1.32, flags: 25 },
  { name: "Qwen 2.5 0.5B", method: "Fine-tuned", score: 1.84, latency: 0.94, flags: 23 },
];
