"use client";

import { useCallback, useRef, useState } from "react";
import { seeded, useCanvas } from "@/components/useCanvas";

/** Skill names match src/data/site.ts. `at` is the cluster centre on the unit sphere. */
const clusters = [
  { name: "Agents", at: [0.72, 0.3, 0.62], terms: ["AI agents", "Semantic Kernel", "LangChain", "MCP", "Tool calling", "Orchestration"] },
  { name: "Retrieval", at: [-0.62, 0.34, 0.7], terms: ["RAG", "Embeddings", "FAISS", "Chroma", "Chunking"] },
  { name: "Evaluation", at: [0.02, -0.66, 0.74], terms: ["LLM-as-judge", "Langfuse", "Faithfulness", "LoRA", "QLoRA"] },
  { name: "Machine learning", at: [-0.72, -0.24, -0.64], terms: ["scikit-learn", "TensorFlow", "Random Forest", "OpenCV", "pandas", "Python"] },
  { name: "Engineering", at: [0.62, -0.1, -0.76], terms: ["Kubernetes", "Docker", ".NET", "Azure", "FastAPI", "TypeScript", "Angular"] },
];

type Point = { x: number; y: number; z: number; c: number; r: number; term?: string; alpha: number; sx: number; sy: number; depth: number };

function buildPoints() {
  const random = seeded(11);
  const spread = () => (random() + random() + random() - 1.5) * 0.42;
  const points: Point[] = [];
  clusters.forEach((cluster, c) => {
    const add = (scale: number, r: number, term?: string) =>
      points.push({
        x: cluster.at[0] + spread() * scale, y: cluster.at[1] + spread() * scale, z: cluster.at[2] + spread() * scale,
        c, r, term, alpha: 0, sx: 0, sy: 0, depth: 0,
      });
    for (let i = 0; i < 330; i++) add(0.55 + random() * 0.95, 1.1 + random() * 1.9);
    cluster.terms.forEach((term) => add(1.35, 4.6, term));
  });
  return points;
}

const turn = (from: number, to: number) => Math.atan2(Math.sin(to - from), Math.cos(to - from));

export default function VectorField() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const legend = useRef<HTMLUListElement>(null);
  const view = useRef({ yaw: 0.15, pitch: 0.08, goal: null as number | null, drag: null as number | null, last: 0 });
  const [active, setActive] = useState<number | null>(null);
  const chosen = useRef<number | null>(null);

  const setup = useCallback(() => {
    const points = buildPoints();
    const terms = points.filter((point) => point.term);
    const query = { x: 0, y: 0, ready: false };

    return ({ ctx, w, h, t, pointer, still }: Parameters<ReturnType<Parameters<typeof useCanvas>[2]>>[0]) => {
      const v = view.current;
      const step = still ? 0 : Math.min(t - v.last, 0.05);
      v.last = t;
      if (v.goal !== null) {
        const left = turn(v.yaw, v.goal);
        v.yaw += still ? left : left * Math.min(1, step * 5);
        if (Math.abs(left) < 0.01) v.goal = null;
      } else if (v.drag === null && chosen.current === null) {
        v.yaw += step * 0.09;
      }

      // Swatch colours come from CSS, so the drawing follows the theme.
      const { color: ink, backgroundColor: ground } = getComputedStyle(canvas.current!);
      const colours = [...legend.current!.querySelectorAll("i")].map((swatch) => getComputedStyle(swatch).color);

      const wide = w > 900;
      // On wide screens the field sits between the key and the portrait.
      const right = wide ? (canvas.current!.parentElement!.querySelector<HTMLElement>(".portrait")?.getBoundingClientRect().left ?? w) : w;
      const cx = wide ? (right + 240) / 2 : w * 0.5;
      const cy = h * (wide ? 0.47 : 0.5);
      const size = wide ? Math.min((right - 240) * 0.33, h * 0.36) : Math.min(w * 0.33, h * 0.32);
      const stretch = wide ? 1.2 : 1;

      const idleX = cx + Math.sin(t * 0.33) * size * stretch * 0.8;
      const idleY = cy + Math.sin(t * 0.47 + 1) * size * 0.55;
      const near = pointer.inside && pointer.y < h;
      const ease = still || !query.ready ? 1 : near ? 0.35 : 0.04;
      query.x += ((near ? pointer.x : idleX) - query.x) * ease;
      query.y += ((near ? pointer.y : idleY) - query.y) * ease;
      query.ready = true;

      const [sinY, cosY, sinP, cosP] = [Math.sin(v.yaw), Math.cos(v.yaw), Math.sin(v.pitch), Math.cos(v.pitch)];
      for (const p of points) {
        const x = p.x * cosY + p.z * sinY;
        const z = p.z * cosY - p.x * sinY;
        const y = p.y * cosP - z * sinP;
        p.depth = z * cosP + p.y * sinP;
        const scale = 2.9 / (2.9 - p.depth);
        p.sx = cx + x * size * stretch * scale;
        p.sy = cy - y * size * scale;
      }

      for (const p of points) {
        if (p.term) continue;
        const pull = Math.max(0, 1 - Math.hypot(p.sx - query.x, p.sy - query.y) / (size * 0.55));
        ctx.globalAlpha = Math.min(1, 0.3 + (p.depth + 1.3) * 0.24 + pull * 0.4);
        ctx.fillStyle = colours[p.c];
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, p.r * (1 + p.depth * 0.25) * (1 + pull * 1.3), 0, 7);
        ctx.fill();
      }

      // The four nearest skills to the query, as a vector search returns them.
      const nearest = [...terms]
        .sort((a, b) => Math.hypot(a.sx - query.x, a.sy - query.y) - Math.hypot(b.sx - query.x, b.sy - query.y))
        .slice(0, 4);
      ctx.lineCap = "round";
      nearest.forEach((p, i) => {
        ctx.globalAlpha = 0.95 - i * 0.15;
        ctx.strokeStyle = colours[p.c];
        ctx.lineWidth = 3 - i * 0.5;
        ctx.beginPath();
        ctx.moveTo(query.x, query.y);
        ctx.lineTo(p.sx, p.sy);
        ctx.stroke();
      });

      const boxes: number[][] = [];
      const family = getComputedStyle(canvas.current!).fontFamily;
      const rest = terms.filter((p) => !nearest.includes(p)).sort((a, b) => b.depth - a.depth);
      for (const p of [...nearest, ...rest]) {
        const hot = nearest.includes(p);
        const picked = chosen.current === p.c;
        const font = (hot ? 17 : 14) * (wide ? 1 : 0.88);
        ctx.font = `${hot ? 700 : 500} ${font}px ${family}`;
        const width = ctx.measureText(p.term!).width;
        const left = p.sx + 10 + width > right - 8 ? p.sx - 10 - width : p.sx + 10;
        const box = [left - 6, p.sy - font * 0.8, left + width + 6, p.sy + font * 0.8];
        const free = left > 4 && left + width < right && box[1] > 0 && boxes.every((b) => box[2] < b[0] || box[0] > b[2] || box[3] < b[1] || box[1] > b[3]);
        const show = free && (hot || picked || p.depth > 0.35);
        if (show) boxes.push(box);
        const goal = show ? (hot || picked ? 1 : 0.72) : 0;
        p.alpha += (goal - p.alpha) * (still ? 1 : 0.14);

        ctx.fillStyle = colours[p.c];
        ctx.globalAlpha = hot || picked ? 1 : 0.55 + Math.max(0, p.depth) * 0.35;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, p.r * (hot ? 1.5 : 1) * (1 + p.depth * 0.2), 0, 7);
        ctx.fill();
        if (p.alpha > 0.02) {
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = ink;
          ctx.textBaseline = "middle";
          // An outline in the page colour keeps the label readable over the dots.
          ctx.strokeStyle = ground;
          ctx.lineWidth = 5;
          ctx.lineJoin = "round";
          ctx.strokeText(p.term!, left, p.sy);
          ctx.fillText(p.term!, left, p.sy);
        }
      }

      ctx.globalAlpha = 1;
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(query.x, query.y, 6, 0, 7);
      ctx.fill();
      ctx.globalAlpha = 1;
    };
  }, []);

  useCanvas(canvas, ".hero", setup);

  const pick = (index: number) => {
    const next = active === index ? null : index;
    setActive(next);
    chosen.current = next;
    if (next !== null) {
      const [x, , z] = clusters[index].at;
      view.current.goal = -Math.atan2(x, z);
    }
  };

  return (
    <>
      <canvas
        ref={canvas}
        className="field"
        aria-hidden="true"
        onPointerDown={(event) => {
          view.current.drag = event.clientX;
          view.current.goal = null;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          const v = view.current;
          if (v.drag === null) return;
          v.yaw += (event.clientX - v.drag) * 0.006;
          v.drag = event.clientX;
        }}
        onPointerUp={() => { view.current.drag = null; }}
        onPointerCancel={() => { view.current.drag = null; }}
      />
      <div className="field-key">
        <p>My skills as a vector space. Point anywhere to find the nearest ones.</p>
        <ul ref={legend}>
          {clusters.map((cluster, index) => (
            <li key={cluster.name}>
              <button type="button" aria-pressed={active === index} onClick={() => pick(index)}>
                <i style={{ color: `var(--c${index + 1})` }} />{cluster.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
