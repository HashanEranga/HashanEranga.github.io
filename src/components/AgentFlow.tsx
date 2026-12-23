"use client";

import { useState } from "react";

const steps = [
  { name: "Score", by: "code", count: "400,000 entries", text: "Rules and statistics score every ledger entry. The same ledger always gives the same ranking, and no model is paid to read 400,000 rows." },
  { name: "Select", by: "code", count: "300 entries", text: "The highest-ranked entries go into the working paper. Agents can explain this list, but they can never change it." },
  { name: "Route", by: "agent", count: "1 router", text: "A router suggests which specialists each entry needs. A guard in code then checks that every flagged criterion has its specialist." },
  { name: "Investigate", by: "agent", count: "3 specialists", text: "Specialists for accounts and amounts, poster and timing, and narration work in parallel. They read the ledger through a fixed set of read-only queries." },
  { name: "Write", by: "agent", count: "1 writer", text: "A writer turns the findings into a plain explanation. It cites the audit criterion and the source record, and shows any disagreement." },
  { name: "Verify", by: "code", count: "Every figure", text: "Code rejects any draft that cites a figure or an entry missing from the evidence. If the model is down, a template explanation ships instead." },
] as const;

export default function AgentFlow() {
  const [active, setActive] = useState(5);
  return (
    <div className="flow">
      <ol>
        {steps.map((s, i) => (
          <li key={s.name}>
            <button type="button" data-by={s.by} aria-pressed={i === active} onClick={() => setActive(i)}>
              <strong>{s.name}</strong>
              <span>{s.count}</span>
              <small>{s.by === "code" ? "Code" : "Agent"}</small>
            </button>
          </li>
        ))}
      </ol>
      <p aria-live="polite">{steps[active].text}</p>
    </div>
  );
}
