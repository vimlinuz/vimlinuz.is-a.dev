"use client";

import { useEffect, useRef } from "react";

export default function Particles() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const surface = canvas.current;
    if (!surface) return;
    const enabled = matchMedia(
      "(min-width: 64rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let stop: (() => void) | undefined;
    function sync() {
      stop?.();
      stop = enabled.matches && surface ? attach(surface) : undefined;
    }
    sync();
    enabled.addEventListener("change", sync);
    return () => {
      enabled.removeEventListener("change", sync);
      stop?.();
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 size-full hidden lg:motion-safe:block"
    />
  );
}

function attach(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const dots = Array.from({ length: 180 }, (_, i) => ({
    u: Math.random(),
    v: Math.random(),
    x: 0,
    y: 0,
    radius: 0.6 + Math.random() * 1.1,
    color: ["#c9beff", "#75e4dc", "#9ba8fa"][i % 3],
  }));
  let frame = 0;
  let count = 0;
  let mouseX = -500,
    mouseY = -500;
  let width = 0,
    height = 0;

  // Redraw only while the pointer moves or dots are settling.
  function draw() {
    if (!ctx) return;
    frame = 0;
    ctx.clearRect(0, 0, width, height);
    let moving = false;
    for (let i = 0; i < count; i++) {
      const dot = dots[i];
      const x = dot.u * width,
        y = dot.v * height;
      const dx = x - mouseX,
        dy = y - mouseY;
      const distance = Math.hypot(dx, dy);
      const influence = Math.max(0, 1 - distance / 170);
      const force = (62 * influence ** 2) / Math.max(1, distance);
      const tx = dx * force,
        ty = dy * force;
      const speed = influence ? 0.18 : 0.08;
      dot.x += (tx - dot.x) * speed;
      dot.y += (ty - dot.y) * speed;
      if (Math.abs(tx - dot.x) + Math.abs(ty - dot.y) > 0.1) moving = true;
      ctx.globalAlpha = 0.23 + influence * 0.64;
      ctx.fillStyle = dot.color;
      ctx.beginPath();
      ctx.arc(x + dot.x, y + dot.y, dot.radius + influence, 0, Math.PI * 2);
      ctx.fill();
    }
    if (moving) schedule();
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function resize() {
    const ratio = Math.min(devicePixelRatio, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx?.setTransform(ratio, 0, 0, ratio, 0, 0);
    count = Math.min(dots.length, Math.round((width * height) / 9100));
    schedule();
  }
  function move(event: PointerEvent) {
    mouseX = event.clientX;
    mouseY = event.clientY;
    schedule();
  }
  function leave() {
    mouseX = mouseY = -500;
    schedule();
  }

  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", move);
  window.addEventListener("blur", leave);
  document.documentElement.addEventListener("pointerleave", leave);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", move);
    window.removeEventListener("blur", leave);
    document.documentElement.removeEventListener("pointerleave", leave);
    canvas.width = canvas.height = 0;
  };
}
