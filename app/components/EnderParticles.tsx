"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  color: string;
  life: number;
  maxLife: number;
}

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
}

const ENDERMAN_COLORS = [
  "#7B2FBE",
  "#6A0DAD",
  "#5C0E8B",
  "#8B45C6",
  "#4B0082",
  "#9B30FF",
  "#3D0066",
];

export default function EnderParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.imageSmoothingEnabled = false;

    let animId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const stars: Star[] = Array.from({ length: 80 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.2 + 0.3,
      opacity: Math.random() * 0.3 + 0.05,
    }));

    const particles: Particle[] = [];

    function spawnParticle() {
      const size = Math.floor(Math.random() * 3 + 2);
      particles.push({
        x: Math.floor(Math.random() * width),
        y: height + 10,
        size,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: -(Math.random() * 0.8 + 0.3),
        opacity: Math.random() * 0.6 + 0.2,
        color: ENDERMAN_COLORS[Math.floor(Math.random() * ENDERMAN_COLORS.length)],
        life: 0,
        maxLife: Math.random() * 400 + 200,
      });
    }

    function animate() {
      ctx!.clearRect(0, 0, width, height);

      for (const star of stars) {
        ctx!.fillStyle = `rgba(205, 205, 205, ${star.opacity})`;
        ctx!.fillRect(Math.floor(star.x), Math.floor(star.y), Math.ceil(star.size), Math.ceil(star.size));
      }

      if (Math.random() < 0.3) spawnParticle();

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.speedX;
        p.y += p.speedY;
        p.life++;
        p.opacity = Math.max(0, p.opacity - 0.0012);

        if (p.life >= p.maxLife || p.opacity <= 0 || p.y < -10) {
          particles.splice(i, 1);
          continue;
        }

        ctx!.fillStyle = p.color;
        ctx!.globalAlpha = p.opacity;
        ctx!.shadowColor = p.color;
        ctx!.shadowBlur = 3;
        ctx!.fillRect(Math.floor(p.x), Math.floor(p.y), p.size, p.size);
        ctx!.globalAlpha = 1;
        ctx!.shadowBlur = 0;
      }

      animId = requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      ctx!.imageSmoothingEnabled = false;
      stars.length = 0;
      for (let i = 0; i < 80; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 1.2 + 0.3,
          opacity: Math.random() * 0.3 + 0.05,
        });
      }
    };

    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ opacity: 0.7 }}
    />
  );
}
