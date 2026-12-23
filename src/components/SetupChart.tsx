"use client";

import { useState } from "react";

type Method = "RAG" | "Fine-tuned" | "Prompted";
const setups: { name: string; method: Method; score: number; latency: number; flags: number; label?: "left" | "right" }[] = [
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
const MAX = 10;

export default function SetupChart() {
  const [active, setActive] = useState(1);
  const now = setups[active];

  return (
    <figure className="scatter">
      <figcaption>
        <strong>Quality against speed, all 10 setups</strong>
        <span className="legend">
          <span data-method="RAG">RAG</span><span data-method="Fine-tuned">Fine-tuned</span><span data-method="Prompted">Prompted</span>
        </span>
      </figcaption>
      <div className="plot">
        {[1, 2, 3, 4, 5].map((y) => <span key={y} className="gy" style={{ bottom: `${((y - 1) / 4) * 100}%` }}>{y}</span>)}
        {[0, 2, 4, 6, 8, 10].map((x) => <span key={x} className="gx" style={{ left: `${(x / MAX) * 100}%` }}>{x === 10 ? "10 s" : x}</span>)}
        {setups.map((s, i) => (
          <button
            key={s.method + s.name}
            type="button"
            data-method={s.method}
            data-label={s.label}
            aria-pressed={i === active}
            aria-label={`${s.method}, ${s.name}: score ${s.score}, ${s.latency} seconds`}
            style={{ left: `${(s.latency / MAX) * 100}%`, bottom: `${((s.score - 1) / 4) * 100}%` }}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            {s.label && <span>{s.name}</span>}
          </button>
        ))}
      </div>
      <p className="axis">Average seconds per answer. Vertical axis: average judge score, 1 to 5.</p>
      <p className="readout" aria-live="polite">
        <strong>{now.method}, {now.name}</strong>
        <span>Score {now.score.toFixed(2)}</span><span>{now.latency.toFixed(2)} s</span><span>{now.flags}% safety flags</span>
      </p>
    </figure>
  );
}
