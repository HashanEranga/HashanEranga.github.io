"use client";

import { useEffect, type RefObject } from "react";

export type Pointer = { x: number; y: number; inside: boolean };
export type Frame = { ctx: CanvasRenderingContext2D; w: number; h: number; t: number; pointer: Pointer; still: boolean };

/**
 * Runs a canvas drawing loop. It stops while the canvas is off screen. With reduced motion, `still` is true and a
 * frame is drawn only when the pointer, size, or theme changes.
 */
export function useCanvas(
  ref: RefObject<HTMLCanvasElement | null>,
  /** Pointer events are read from the closest ancestor that matches this selector. */
  area: string,
  setup: () => (frame: Frame) => void,
) {
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    const target = canvas?.closest<HTMLElement>(area);
    if (!canvas || !ctx || !target) return;

    const draw = setup();
    const pointer: Pointer = { x: 0, y: 0, inside: false };
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    let w = 0, h = 0, id = 0, visible = false;

    const frame = (now: number) => {
      id = 0;
      if (!visible || !w || !h) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);
      draw({ ctx, w, h, t: motion.matches ? 6 : now / 1000, pointer, still: motion.matches });
      if (!motion.matches) request();
    };
    const request = () => { if (!id) id = requestAnimationFrame(frame); };

    const size = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      request();
    });
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; request(); });
    const theme = new MutationObserver(request);
    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
      pointer.inside = true;
      request();
    };
    const leave = () => { pointer.inside = false; request(); };

    size.observe(canvas);
    seen.observe(canvas);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    motion.addEventListener("change", request);
    scheme.addEventListener("change", request);
    target.addEventListener("pointermove", move);
    target.addEventListener("pointerleave", leave);
    target.addEventListener("pointercancel", leave);
    return () => {
      cancelAnimationFrame(id);
      size.disconnect();
      seen.disconnect();
      theme.disconnect();
      motion.removeEventListener("change", request);
      scheme.removeEventListener("change", request);
      target.removeEventListener("pointermove", move);
      target.removeEventListener("pointerleave", leave);
      target.removeEventListener("pointercancel", leave);
    };
  }, [ref, area, setup]);
}

/** Repeatable random numbers, so a drawing looks the same on every visit. */
export function seeded(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
