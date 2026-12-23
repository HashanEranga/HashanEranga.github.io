"use client";

import { useState } from "react";
import bench from "@/data/bench.json";

/** Notes on the two cases where RAG lost to the plain prompt. */
const notes: Record<string, string> = {
  "sgh-su-001-q016":
    "RAG failed here. The answer sits in a price table, and the search returned three unrelated sections. The model correctly refused to guess. The prompted model guessed right.",
  "sgh-lab-001-q040":
    "The judge was too strict here. The RAG answer quotes a real section that the search returned, but the judge only saw the reference document and marked the quote as invented.",
};

const sentence = (text: string) => (text === text.toUpperCase() ? text[0] + text.slice(1).toLowerCase() : text);

export default function TraceExplorer() {
  const [index, setIndex] = useState(0);
  const [full, setFull] = useState(false);
  const item = bench[index];
  const hit = (r: { doc: string; section: string }) => r.doc === item.source.doc && r.section === item.source.section;

  return (
    <div className="trace">
      <div className="trace-pick">
        <label htmlFor="trace-question">Question</label>
        <select
          id="trace-question"
          value={index}
          onChange={(event) => { setIndex(Number(event.target.value)); setFull(false); }}
        >
          {bench.map((q, i) => <option key={q.id} value={i}>{q.question}</option>)}
        </select>
        <button type="button" onClick={() => { setIndex((index + 1) % bench.length); setFull(false); }}>
          Next question
        </button>
      </div>

      <div className="trace-body" key={item.id} aria-live="polite">
        <div className="trace-search">
          <h3>What the search found</h3>
          <ol>
            {item.retrieved.map((r) => (
              <li key={r.doc + r.section}>
                <span>{sentence(r.section)}</span>
                <small>{r.doc}{hit(r) && ", exact section"}</small>
                <span className="sim"><i style={{ width: `${r.score * 100}%` }} aria-hidden="true" /></span>
                <b>{r.score.toFixed(2)}</b>
              </li>
            ))}
          </ol>
          <p className="truth"><strong>Correct answer</strong>{item.reference}</p>
        </div>

        <div className="trace-answers">
          {item.answers.map((a) => (
            <article key={a.method} className={a.score >= 4 ? "good" : a.score < 3 ? "bad" : ""}>
              <header>
                <h3>{a.method}</h3>
                <p><b>{a.score.toFixed(1)}</b> out of 5</p>
              </header>
              <p className={full ? "said" : "said clamp"}>{a.text}</p>
              <p className={full ? "why" : "why clamp"}><strong>Judge</strong>{a.reason}</p>
              <p className="tags">{a.latency.toFixed(1)} s{a.flag && <em>Safety flag</em>}</p>
            </article>
          ))}
        </div>
        {notes[item.id] && <p className="trace-note">{notes[item.id]}</p>}
      </div>

      <div className="trace-foot">
        <p>Real logs from my benchmark. One model, Llama 3.1 8B, used three ways. The hospital is fictional.</p>
        <button type="button" aria-expanded={full} onClick={() => setFull(!full)}>
          {full ? "Shorten answers" : "Show full answers"}
        </button>
      </div>
    </div>
  );
}
