"use client";

import { useEffect, useRef, useState } from "react";

interface CustomCursorProps {
  swarmReady: boolean;
}

/**
 * Desktop custom cursor + ambient multiplayer cursor swarm inspired by the reference video.
 */
export function CustomCursor({ swarmReady }: CustomCursorProps) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hovering, setHovering] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    setIsDesktop(finePointer);
    if (!finePointer) return;

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, active: false };
    let cx = -100;
    let cy = -100;

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("a, button, [data-interactive]");
      setHovering(Boolean(interactive));
    };

    window.addEventListener("mousemove", onMove, { passive: true });

    let cursorRaf = 0;
    const tickCursor = () => {
      if (mouse.active && cursorRef.current) {
        cx += (mouse.x - cx) * 0.28;
        cy += (mouse.y - cy) * 0.28;
        cursorRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      }
      cursorRaf = requestAnimationFrame(tickCursor);
    };
    cursorRaf = requestAnimationFrame(tickCursor);

    // Ambient Cursor Swarm Canvas
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    let width = (canvas ? (canvas.width = window.innerWidth) : 0);
    let height = (canvas ? (canvas.height = window.innerHeight) : 0);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const COUNT = 14;
    const agents = Array.from({ length: COUNT }, (_, i) => {
      const angle = (i / COUNT) * Math.PI * 2;
      return {
        x: width / 2 + Math.cos(angle) * 28,
        y: height / 2 + Math.sin(angle) * 28,
        vx: Math.cos(angle) * (2.2 + Math.random() * 2.2),
        vy: Math.sin(angle) * (2.2 + Math.random() * 2.2),
        tx: Math.random() * width,
        ty: Math.random() * height,
        speed: 0.65 + Math.random() * 0.75,
        scale: 0.68 + Math.random() * 0.3,
        isRed: i % 4 === 0,
        timer: Math.random() * 160,
      };
    });

    const onClick = (e: MouseEvent) => {
      for (const a of agents) {
        const dx = a.x - e.clientX;
        const dy = a.y - e.clientY;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < 300) {
          const push = ((300 - dist) / 300) * 5;
          a.vx += (dx / dist) * push;
          a.vy += (dy / dist) * push;
        }
      }
    };
    window.addEventListener("click", onClick);

    let swarmRaf = 0;
    const tickSwarm = () => {
      if (ctx) {
        ctx.clearRect(0, 0, width, height);
        for (const a of agents) {
          if (!swarmReady) {
            const dx = width / 2 - a.x;
            const dy = height / 2 - a.y;
            a.vx += dx * 0.008 - dy * 0.004;
            a.vy += dy * 0.008 + dx * 0.004;
            a.vx *= 0.92;
            a.vy *= 0.92;
          } else {
            a.timer--;
            if (a.timer <= 0) {
              a.tx = 60 + Math.random() * (width - 120);
              a.ty = 60 + Math.random() * (height - 120);
              a.timer = 150 + Math.random() * 180;
            }
            const dx = a.tx - a.x;
            const dy = a.ty - a.y;
            const dist = Math.hypot(dx, dy) || 1;
            a.vx += (dx / dist) * 0.04 * a.speed;
            a.vy += (dy / dist) * 0.04 * a.speed;

            if (mouse.active) {
              const mdx = a.x - mouse.x;
              const mdy = a.y - mouse.y;
              const mdist = Math.hypot(mdx, mdy);
              if (mdist < 140 && mdist > 1) {
                const force = (140 - mdist) / 140;
                a.vx += (mdx / mdist) * force * 0.42;
                a.vy += (mdy / mdist) * force * 0.42;
              }
            }
            a.vx *= 0.965;
            a.vy *= 0.965;
          }

          a.x += a.vx;
          a.y += a.vy;

          if (a.x < -30) a.x = width + 30;
          if (a.x > width + 30) a.x = -30;
          if (a.y < -30) a.y = height + 30;
          if (a.y > height + 30) a.y = -30;

          const angle = Math.atan2(a.vy, a.vx) + Math.PI * 0.25;
          ctx.save();
          ctx.translate(a.x, a.y);
          ctx.rotate(angle);
          ctx.scale(a.scale, a.scale);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(13, 6);
          ctx.lineTo(7, 8);
          ctx.lineTo(5, 14);
          ctx.closePath();
          ctx.fillStyle = a.isRed ? "rgba(239, 68, 68, 0.8)" : "rgba(255, 255, 255, 0.68)";
          ctx.strokeStyle = a.isRed ? "rgba(255,255,255,0.4)" : "rgba(239, 68, 68, 0.35)";
          ctx.lineWidth = 1;
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      }
      swarmRaf = requestAnimationFrame(tickSwarm);
    };
    swarmRaf = requestAnimationFrame(tickSwarm);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("click", onClick);
      cancelAnimationFrame(cursorRaf);
      cancelAnimationFrame(swarmRaf);
    };
  }, [swarmReady]);

  if (!isDesktop) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-10 pointer-events-none"
        aria-hidden="true"
      />
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none flex items-center gap-1.5 -translate-x-24 -translate-y-24"
        aria-hidden="true"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          className={`transition-transform duration-200 drop-shadow-[0_0_8px_rgba(239,68,68,0.6)] ${
            hovering ? "scale-125" : "scale-100"
          }`}
        >
          <path
            d="M4 2L20 10.5L12.5 13L9.5 21L4 2Z"
            fill="#ffffff"
            stroke="#ef4444"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
        <span className="font-mono text-[9px] tracking-widest px-1.5 py-0.5 rounded bg-red-500 text-white font-semibold shadow-lg shadow-red-500/30">
          DEEKSHITH
        </span>
      </div>
    </>
  );
}
