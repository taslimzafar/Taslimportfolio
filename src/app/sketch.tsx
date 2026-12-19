"use client";

import { useEffect, useRef, useState } from "react";

const TAU = Math.PI * 2;
const { sin, cos, hypot } = Math;
const forms = ["Trefoil", "Cinquefoil", "Sevenfold"];

// Sample a tube in the normal plane of a (2,q) torus knot.
function geometry(q: number) {
  const paths = [];
  for (let i = 0; i < 420; i++) {
    const t = (TAU * i) / 420,
      a = 2 * t,
      b = q * t;
    const r = 1.48 + 0.65 * cos(b),
      dr = -0.65 * q * sin(b);
    const x = r * cos(a),
      y = r * sin(a),
      z = 0.76 * sin(b);
    const dx = dr * cos(a) - 2 * r * sin(a),
      dy = dr * sin(a) + 2 * r * cos(a),
      dz = 0.76 * q * cos(b);
    const m = hypot(dx, dy),
      l = hypot(m, dz);
    const ring = [];
    for (let j = 0; j < 42; j++) {
      const v = (TAU * j) / 42,
        radius = q === 3 ? 0.43 : 0.34;
      const u = radius * cos(v),
        w = radius * sin(v);
      ring.push([
        x - (dy * u) / m - (dx * dz * w) / (m * l),
        y + (dx * u) / m - (dy * dz * w) / (m * l),
        z + (m * w) / l,
      ]);
    }
    paths.push(ring);
  }
  return paths;
}

export function Sketch() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [form, setForm] = useState(0);
  const [running, setRunning] = useState(false);
  const angle = useRef(0);
  const tilt = useRef([0, 0]);
  const q = form * 2 + 3;
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setRunning(!media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rings = geometry(q);
    let frame = 0,
      last = 0,
      visible = true;
    function paint(now: number) {
      if (!ctx) return;
      if (running && visible) frame = requestAnimationFrame(paint);
      if (now && now - last < 39) return;
      if (now && running) angle.current += Math.min(now - last, 70) * 0.00019;
      last = now;
      const W = canvas.width,
        H = canvas.height;
      const a = 0.52 + angle.current + tilt.current[0],
        b = 0.42 + 0.18 * sin(angle.current * 1.8) + tilt.current[1];
      const ca = cos(a),
        sa = sin(a),
        cb = cos(b),
        sb = sin(b);
      const scale = Math.min(W, H) * 0.183;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      const palette = [
        "#2867ba",
        "#2979cb",
        "#238cce",
        "#2aa1cd",
        "#35b7c7",
        "#46cabe",
        "#62e6c0",
        "#93f9d7",
        "#ceffe8",
      ];
      for (let i = 0; i < rings.length; i++) {
        const ring = rings[i];
        const depth =
          ring[0][2] * cb + (ring[0][0] * sa + ring[0][1] * ca) * sb;
        const shade = Math.max(
          0,
          Math.min(8, Math.floor((depth + 1.9) * 2.35)),
        );
        ctx.fillStyle = ctx.strokeStyle = palette[shade];
        ctx.globalAlpha = 0.4 + 0.06 * shade;
        ctx.beginPath();
        for (let j = 0; j < ring.length; j++) {
          const [x, y, z] = ring[j],
            v = x * sa + y * ca;
          const f = (scale * 8) / (8 - v * sb - z * cb);
          const px = W * 0.5 + (x * ca - y * sa) * f,
            py = H * 0.5 + (v * cb - z * sb) * f;
          ctx.lineTo(px, py);
          const dot = (0.008 + (j % 7 === 0 ? 0.009 : 0)) * f;

          ctx.fillRect(px, py, dot, dot);
        }
        ctx.closePath();
        ctx.lineWidth = Math.max(0.65, scale * 0.0045);
        ctx.globalAlpha = 0.095 + shade * 0.027;
        ctx.stroke();
      }
    }
    function resize() {
      const ratio = Math.min(devicePixelRatio, 1.65);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      cancelAnimationFrame(frame);
      paint(0);
    }
    const size = new ResizeObserver(resize);
    size.observe(canvas);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) paint(0);
    });
    observer.observe(canvas);
    function move(e: PointerEvent) {
      if (!running || e.pointerType !== "mouse") return;
      const box = canvas.getBoundingClientRect();
      tilt.current = [
        ((e.clientX - box.left) / box.width - 0.5) * 0.65,
        ((e.clientY - box.top) / box.height - 0.5) * 0.7,
      ];
    }
    canvas.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      observer.disconnect();
      canvas.removeEventListener("pointermove", move);
    };
  }, [q, running]);
  return (
    <div className="sketch">
      <canvas
        ref={ref}
        role="img"
        aria-label={
          forms[form] + " knot rendered from a three-dimensional curve"
        }
      />
      <div className="console">
        <button
          className="code"
          title="Change the knot"
          aria-label={"Change 3D knot. Current shape: " + forms[form]}
          onClick={() => setForm((form + 1) % 3)}
        >
          <span key={form}>
            <em>drawKnot</em>(2, <strong>{q}</strong>)
          </span>
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M3 7h5l8 10h5m-4-4 4 4-4 4M3 17h5l2-3m4-5 2-2h5m-4-4 4 4-4 4" />
          </svg>
        </button>
        <button
          className="motion"
          onClick={() => setRunning(!running)}
          aria-label={running ? "Pause animation" : "Play animation"}
        >
          {running ? "Ⅱ" : "▶"}
        </button>
      </div>
    </div>
  );
}
