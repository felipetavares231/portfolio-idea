"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface XpOrb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  hue: number;
}

export default function XpBar() {
  const [progress, setProgress] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [completed, setCompleted] = useState(false);
  const celebratedRef = useRef(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const orbsRef = useRef<XpOrb[]>([]);
  const animIdRef = useRef<number>(0);

  useEffect(() => {
    const update = () => {
      if (completed) return;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const pct = Math.min(scrollTop / docHeight, 1);
      setProgress(pct);

      if (pct >= 0.98 && !celebratedRef.current) {
        celebratedRef.current = true;
        setShowCelebration(true);
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [completed]);

  const spawnOrbs = useCallback(() => {
    const orbs: XpOrb[] = [];
    const w = window.innerWidth;
    for (let i = 0; i < 60; i++) {
      orbs.push({
        x: Math.random() * w,
        y: -(Math.random() * 200 + 20),
        vx: (Math.random() - 0.5) * 2,
        vy: Math.random() * 2 + 1.5,
        size: Math.floor(Math.random() * 4 + 3),
        opacity: Math.random() * 0.6 + 0.4,
        hue: Math.random() * 40 + 80,
      });
    }
    return orbs;
  }, []);

  useEffect(() => {
    if (!showCelebration) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    ctx.imageSmoothingEnabled = false;

    orbsRef.current = spawnOrbs();
    let spawnTimer = 0;
    let totalSpawned = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      spawnTimer++;
      if (spawnTimer % 8 === 0 && totalSpawned < 180) {
        const w = canvas.width;
        const count = Math.floor(Math.random() * 5 + 3);
        for (let i = 0; i < count; i++) {
          orbsRef.current.push({
            x: Math.random() * w,
            y: -(Math.random() * 60),
            vx: (Math.random() - 0.5) * 2.5,
            vy: Math.random() * 2.5 + 1,
            size: Math.floor(Math.random() * 4 + 3),
            opacity: Math.random() * 0.6 + 0.4,
            hue: Math.random() * 40 + 80,
          });
        }
        totalSpawned += count;
      }

      for (let i = orbsRef.current.length - 1; i >= 0; i--) {
        const orb = orbsRef.current[i];
        orb.x += orb.vx;
        orb.y += orb.vy;
        orb.vy += 0.04;
        orb.opacity -= 0.003;

        if (orb.opacity <= 0 || orb.y > canvas.height + 20) {
          orbsRef.current.splice(i, 1);
          continue;
        }

        const px = Math.floor(orb.x);
        const py = Math.floor(orb.y);

        ctx.globalAlpha = orb.opacity * 0.3;
        ctx.shadowColor = `hsl(${orb.hue}, 100%, 60%)`;
        ctx.shadowBlur = 12;
        ctx.fillStyle = `hsl(${orb.hue}, 100%, 60%)`;
        ctx.fillRect(px - 1, py - 1, orb.size + 2, orb.size + 2);

        ctx.shadowBlur = 0;
        ctx.globalAlpha = orb.opacity;
        ctx.fillStyle = `hsl(${orb.hue}, 90%, 45%)`;
        ctx.fillRect(px, py, orb.size, orb.size);

        ctx.fillStyle = `hsl(${orb.hue}, 80%, 70%)`;
        ctx.fillRect(px + 1, py + 1, Math.max(1, orb.size - 2), Math.max(1, orb.size - 2));

        ctx.globalAlpha = 1;
      }

      if (orbsRef.current.length > 0) {
        animIdRef.current = requestAnimationFrame(animate);
      } else {
        setShowCelebration(false);
        setCompleted(true);
        setProgress(1);

        window.dispatchEvent(new CustomEvent("xp-complete"));

        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }, 400);
      }
    };

    animIdRef.current = requestAnimationFrame(animate);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      ctx.imageSmoothingEnabled = false;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animIdRef.current);
      window.removeEventListener("resize", handleResize);
    };
  }, [showCelebration, spawnOrbs]);

  const fillPct = Math.round(progress * 100);

  return (
    <>
      <div className="fixed top-4 left-4 z-50 flex items-center gap-2.5">
        <div className="xp-bar-container">
          <div className="xp-bar-bg">
            <div
              className="xp-bar-fill"
              style={{ width: `${fillPct}%` }}
            />
            <div className="xp-bar-notches" />
          </div>
        </div>
      </div>

      {showCelebration && (
        <canvas
          ref={canvasRef}
          className="fixed inset-0 z-[999] pointer-events-none"
        />
      )}
    </>
  );
}
