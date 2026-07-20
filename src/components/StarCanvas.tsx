"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  speed: number;
  twinkle: number;
  twinkleSpeed: number;
  hue: number;
  sat: number;
}

interface Nebula {
  x: number;
  y: number;
  rx: number;
  ry: number;
  hue: number;
  alpha: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

export default function StarCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);

    let mouseX = 0;
    let mouseY = 0;

    const handleResize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);

    // Generate stars
    const stars: Star[] = [];
    for (let i = 0; i < 320; i++) {
      stars.push({
        x: Math.random(),
        y: Math.random(),
        r: Math.random() * 1.4 + 0.2,
        speed: Math.random() * 0.00015 + 0.00005,
        twinkle: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.03 + 0.01,
        hue: Math.random() < 0.15 ? 255 : Math.random() < 0.2 ? 200 : 255,
        sat: Math.random() < 0.15 ? 60 : 0,
      });
    }

    // Nebula clouds
    const nebulae: Nebula[] = [];
    for (let i = 0; i < 5; i++) {
      nebulae.push({
        x: Math.random(),
        y: Math.random(),
        rx: Math.random() * 300 + 200,
        ry: Math.random() * 200 + 150,
        hue: Math.random() < 0.5 ? 260 : 220,
        alpha: Math.random() * 0.04 + 0.015,
      });
    }

    const shootingStars: ShootingStar[] = [];

    const spawnShootingStar = () => {
      const angle = Math.PI / 4 + (Math.random() - 0.5) * 0.5;
      const speed = 6 + Math.random() * 4;
      shootingStars.push({
        x: Math.random() * W * 0.6,
        y: Math.random() * H * 0.3,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 40 + Math.random() * 20,
        maxLife: 60,
      });
    };

    let frame = 0;
    let animationFrameId: number;

    const drawCanvas = () => {
      ctx.clearRect(0, 0, W, H);

      // Draw Nebulae
      nebulae.forEach((n) => {
        const grad = ctx.createRadialGradient(
          n.x * W,
          n.y * H,
          0,
          n.x * W,
          n.y * H,
          n.rx
        );
        grad.addColorStop(0, `hsla(${n.hue}, 70%, 65%, ${n.alpha})`);
        grad.addColorStop(1, "transparent");

        ctx.save();
        ctx.scale(1, n.ry / n.rx);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(n.x * W, n.y * H * (n.rx / n.ry), n.rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Draw Stars
      stars.forEach((s) => {
        s.twinkle += s.twinkleSpeed;
        const alpha = 0.5 + 0.5 * Math.sin(s.twinkle);

        // Subtle mouse attraction
        const dx = mouseX / W - s.x;
        const dy = mouseY / H - s.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 0.2) {
          s.x += dx * 0.0003;
          s.y += dy * 0.0003;
        }

        // Slow drift
        s.y += s.speed;
        if (s.y > 1) {
          s.y = 0;
          s.x = Math.random();
        }

        ctx.save();
        ctx.globalAlpha = alpha * 0.85;
        if (s.sat > 0) {
          ctx.shadowColor = `hsl(${s.hue}, ${s.sat}%, 80%)`;
          ctx.shadowBlur = 6;
        }
        ctx.fillStyle = s.sat > 0 ? `hsl(${s.hue}, ${s.sat}%, 85%)` : "#ffffff";
        ctx.beginPath();
        ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Draw Shooting Stars
      frame++;
      if (frame % 280 === 0) {
        spawnShootingStar();
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i];
        ss.x += ss.vx;
        ss.y += ss.vy;
        ss.life--;

        const a = ss.life / ss.maxLife;
        ctx.save();
        ctx.globalAlpha = a * 0.7;

        const grad = ctx.createLinearGradient(
          ss.x,
          ss.y,
          ss.x - ss.vx * 12,
          ss.y - ss.vy * 12
        );
        grad.addColorStop(0, "#ffffff");
        grad.addColorStop(1, "transparent");

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(ss.x - ss.vx * 12, ss.y - ss.vy * 12);
        ctx.stroke();
        ctx.restore();

        if (ss.life <= 0) {
          shootingStars.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(drawCanvas);
    };

    drawCanvas();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
