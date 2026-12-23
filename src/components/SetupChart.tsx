"use client";

import { useState } from "react";
import { setups } from "@/data/setups";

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
