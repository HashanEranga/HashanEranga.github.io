"use client";

import { useCallback, useRef } from "react";
import { seeded, useCanvas, type Frame } from "@/components/useCanvas";
import { setups } from "@/data/setups";

const INK = "#12142b";
type Draw = (frame: Frame) => void;
type Text = (ctx: CanvasRenderingContext2D, size: number, weight?: number) => void;

/** Eases a value toward the pointer, or along a slow idle path when no pointer is present. */
function follower() {
  let x = -1, y = -1;
  return ({ w, h, t, pointer, still }: Frame) => {
    const inside = pointer.inside && pointer.x > -40;
    const gx = inside ? pointer.x : w * (0.5 + Math.sin(t * 0.5) * 0.36);
    const gy = inside ? pointer.y : h * (0.5 + Math.sin(t * 0.8) * 0.26);
    const ease = still || x < 0 ? 1 : inside ? 0.25 : 0.05;
    x += (gx - x) * ease;
    y += (gy - y) * ease;
    return { x, y };
  };
}

/** Ten setups as bars at their measured judge score. The bar under the pointer widens. */
function scores(text: Text): Draw {
  const at = follower();
  const order = [...setups].sort((a, b) => a.score - b.score);
  const weight = order.map(() => 1);
  return (f) => {
    const { ctx, w, h } = f;
    const p = at(f);
    const hit = Math.max(0, Math.min(9, Math.floor((p.x / w) * 10)));
    order.forEach((_, i) => { weight[i] += ((i === hit ? 3.4 : 1) - weight[i]) * (f.still ? 1 : 0.14); });
    const gap = 6;
    const unit = (w - gap * 9) / weight.reduce((sum, n) => sum + n, 0);
    const top = 64;
    let x = 0;
    order.forEach((s, i) => {
      const bw = unit * weight[i];
      const bh = (h - top) * (s.score / 5);
      ctx.fillStyle = INK;
      ctx.globalAlpha = i === hit ? 1 : s.method === "RAG" ? 0.78 : 0.26;
      ctx.beginPath();
      ctx.roundRect(x, h - bh, bw, bh, [8, 8, 0, 0]);
      ctx.fill();
      x += bw + gap;
    });
    const now = order[hit];
    ctx.globalAlpha = 1;
    text(ctx, 40, 800);
    ctx.fillText(now.score.toFixed(2), 0, 24);
    const offset = ctx.measureText("0.00").width + 14;
    text(ctx, 16, 600);
    ctx.fillText(now.name, offset, 14);
    text(ctx, 14, 500);
    ctx.fillText(now.method, offset, 34);
  };
}

/** 18 agents travel through four sign-off gates. */
function gates(text: Text): Draw {
  const at = follower();
  const random = seeded(4);
  const agents = Array.from({ length: 18 }, (_, i) => ({ lane: (i / 17) * 2 - 1, at: random(), speed: 0.03 + random() * 0.025 }));
  return (f) => {
    const { ctx, w, h, t } = f;
    const p = at(f);
    const mid = h / 2;
    const path = (lane: number, u: number) => {
      const x = u * w;
      const open = Math.abs(Math.sin(Math.PI * u * 5)) ** 0.75;
      const near = Math.exp(-(((x - p.x) / (w * 0.13)) ** 2));
      return mid + lane * open * h * (0.27 + near * 0.18);
    };
    ctx.strokeStyle = INK;
    ctx.fillStyle = INK;
    ctx.lineWidth = 1.5;
    for (const a of agents) {
      ctx.globalAlpha = 0.35;
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) ctx.lineTo((i / 120) * w, path(a.lane, i / 120));
      ctx.stroke();
      const u = (a.at + t * a.speed) % 1;
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(u * w, path(a.lane, u), 5, 0, 7);
      ctx.fill();
    }
    text(ctx, 16, 700);
    ctx.textAlign = "center";
    [1, 2, 3, 4].forEach((n) => {
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc((n / 5) * w, mid, 17, 0, 7);
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.fillText(String(n), (n / 5) * w, mid + 1);
    });
    ctx.textAlign = "left";
  };
}

/** 300 of 400,000 entries is one dot in 1,333. The pointer is a lens. */
function ledger(): Draw {
  const at = follower();
  const COUNT = 1333;
  const PICK = 0.62;
  return (f) => {
    const { ctx, w, h, t } = f;
    const p = at(f);
    const columns = Math.ceil(Math.sqrt((COUNT * w) / h));
    const rows = Math.ceil(COUNT / columns);
    const cell = Math.min(w / columns, h / rows);
    const chosen = Math.floor(rows * 0.38) * columns + Math.floor(columns * PICK);
    const reach = Math.min(w, h) * 0.3;
    ctx.fillStyle = INK;
    for (let i = 0; i < COUNT; i++) {
      if (i === chosen) continue;
      const x = (i % columns) * cell + cell / 2;
      const y = Math.floor(i / columns) * cell + cell / 2;
      const pull = Math.max(0, 1 - Math.hypot(x - p.x, y - p.y) / reach);
      ctx.globalAlpha = 0.28 + pull * 0.4;
      ctx.beginPath();
      ctx.arc(x + (x - p.x) * pull * 0.22, y + (y - p.y) * pull * 0.22, cell * (0.15 + pull * 0.24), 0, 7);
      ctx.fill();
    }
    const x = (chosen % columns) * cell + cell / 2;
    const y = Math.floor(chosen / columns) * cell + cell / 2;
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#d3202f";
    ctx.beginPath();
    ctx.arc(x, y, cell * 0.52, 0, 7);
    ctx.fill();
    ctx.strokeStyle = "#d3202f";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(x, y, cell * (1.35 + (f.still ? 0 : Math.sin(t * 2.4) * 0.25)), 0, 7);
    ctx.stroke();
  };
}

/** A pull request diff. The line under the pointer opens. */
function diff(text: Text): Draw {
  const at = follower();
  const random = seeded(23);
  const lines = Array.from({ length: 13 }, (_, i) => ({
    mark: [2, 3, 8].includes(i) ? "-" : [4, 5, 6, 9].includes(i) ? "+" : "",
    indent: [0, 1, 2, 2, 2, 2, 3, 1, 2, 2, 1, 1, 0][i],
    parts: Array.from({ length: 2 + Math.floor(random() * 3) }, () => 0.07 + random() * 0.15),
  }));
  const weight = lines.map(() => 1);
  return (f) => {
    const { ctx, w, h } = f;
    const p = at(f);
    const hit = Math.max(0, Math.min(lines.length - 1, Math.floor((p.y / h) * lines.length)));
    lines.forEach((_, i) => { weight[i] += ((i === hit ? 2.3 : 1) - weight[i]) * (f.still ? 1 : 0.14); });
    const unit = h / weight.reduce((sum, n) => sum + n, 0);
    let y = 0;
    lines.forEach((line, i) => {
      const lh = unit * weight[i];
      ctx.fillStyle = INK;
      if (line.mark || i === hit) {
        ctx.globalAlpha = i === hit ? 1 : line.mark === "+" ? 0.16 : 0.08;
        ctx.beginPath();
        ctx.roundRect(0, y + 2, w, lh - 4, 6);
        ctx.fill();
      }
      ctx.fillStyle = i === hit ? "#fff" : INK;
      ctx.globalAlpha = 1;
      text(ctx, 18, 700);
      if (i === hit) ctx.fillStyle = "#fff";
      ctx.fillText(line.mark === "-" ? "−" : line.mark, 12, y + lh / 2 + 1);
      let x = 40 + line.indent * w * 0.055;
      const bar = Math.min(unit * 0.34, 12) * (i === hit ? 1.4 : 1);
      ctx.globalAlpha = i === hit ? 0.95 : line.mark === "-" ? 0.3 : 0.62;
      for (const part of line.parts) {
        ctx.beginPath();
        ctx.roundRect(x, y + lh / 2 - bar / 2, part * w, bar, bar / 2);
        ctx.fill();
        x += part * w + 9;
      }
      y += lh;
    });
    ctx.globalAlpha = 1;
  };
}

/** A random forest: many rough step functions and their average. */
function forest(): Draw {
  const at = follower();
  const random = seeded(8);
  const STEPS = 72;
  const trees = Array.from({ length: 26 }, () => {
    const values: number[] = [];
    let level = 0;
    for (let i = 0; i <= STEPS; i++) {
      if (i === 0 || random() < 0.3) level = 0.12 + 0.72 / (1 + Math.exp(-(i / STEPS - 0.45) * 8)) + (random() - 0.5) * 0.34;
      values.push(level);
    }
    return values;
  });
  const mean = trees[0].map((_, i) => trees.reduce((sum, tree) => sum + tree[i], 0) / trees.length);
  return (f) => {
    const { ctx, w, h } = f;
    const p = at(f);
    const pull = (i: number) => Math.exp(-((((i / STEPS) * w - p.x) / (w * 0.16)) ** 2));
    const y = (value: number) => h - value * h;
    ctx.strokeStyle = INK;
    ctx.lineJoin = "round";
    ctx.lineWidth = 1.5;
    ctx.globalAlpha = 0.32;
    for (const tree of trees) {
      ctx.beginPath();
      tree.forEach((value, i) => {
        // Near the pointer, the trees close in on their average.
        const v = value + (mean[i] - value) * pull(i) * 0.85;
        const x = (i / STEPS) * w;
        if (i) ctx.lineTo(x, y(tree[i - 1] + (mean[i] - tree[i - 1]) * pull(i) * 0.85));
        ctx.lineTo(x, y(v));
      });
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.lineWidth = 5;
    ctx.beginPath();
    mean.forEach((value, i) => ctx.lineTo((i / STEPS) * w, y(value)));
    ctx.stroke();
    const i = Math.max(0, Math.min(STEPS, Math.round((p.x / w) * STEPS)));
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc((i / STEPS) * w, y(mean[i]), 11, 0, 7);
    ctx.fill();
  };
}

const art: Record<string, { draw: (text: Text) => Draw; caption: string }> = {
  "rag-vs-fine-tuning-vs-prompting": { draw: scores, caption: "Judge score out of 5 for each setup" },
  "hashforge-multi-agent-platform": { draw: gates, caption: "18 agents, four human sign-offs" },
  "tickmark-audit-journal-entry-review": { draw: ledger, caption: "300 of 400,000 entries is one dot in 1,333" },
  "local-llm-code-review-cli": { draw: diff, caption: "One pull request, read line by line" },
  "glycemic-load-prediction": { draw: forest, caption: "Many rough trees, one steady average" },
};

export default function ProjectArt({ slug }: { slug: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const setup = useCallback(() => {
    const family = getComputedStyle(canvas.current!).fontFamily;
    return art[slug].draw((ctx, size, weight = 600) => {
      ctx.font = `${weight} ${size}px ${family}`;
      ctx.textBaseline = "middle";
      ctx.fillStyle = INK;
    });
  }, [slug]);
  useCanvas(canvas, ".panel", setup);
  return (
    <figure className="art">
      <canvas ref={canvas} aria-hidden="true" />
      <figcaption>{art[slug].caption}</figcaption>
    </figure>
  );
}
