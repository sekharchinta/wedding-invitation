import { useEffect, useRef } from 'react';

interface CelebrationBurstProps {
  /** Incrementing this counter triggers a fresh petal & champagne-gold shower */
  burstKey: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  color: string;
  shape: 'petal' | 'sparkle';
  opacity: number;
  swayPhase: number;
}

const CELEBRATION_COLORS = [
  '#D3B17B', // Champagne gold
  '#E5B968', // Warm marigold gold
  '#F2DFB8', // Soft ivory gold
  '#E8C5B8', // Soft blush petal
  '#9A434A', // Muted wine rose
  '#F8F4EC', // Warm ivory
];

/**
 * Restrained luxury celebration shower (soft petals & champagne-gold sparkles)
 * rendered on an auto-cleaning canvas when the wedding countdown completes.
 * Automatically disabled when the visitor prefers reduced motion.
 */
export function CelebrationBurst({ burstKey }: CelebrationBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (burstKey <= 0) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize, { passive: true });

    const count = width < 640 ? 55 : 95;
    const particles: Particle[] = Array.from({ length: count }, (_, idx) => {
      // Mix of top shower petals and subtle center-upward celebratory sparkles
      const fromTop = idx % 3 !== 0;
      return {
        x: fromTop
          ? Math.random() * width
          : width * 0.5 + (Math.random() - 0.5) * Math.min(width * 0.45, 360),
        y: fromTop ? -20 - Math.random() * height * 0.35 : height * 0.65 + Math.random() * 80,
        vx: fromTop ? (Math.random() - 0.5) * 1.6 : (Math.random() - 0.5) * 5.2,
        vy: fromTop ? 1.8 + Math.random() * 2.4 : -(3.8 + Math.random() * 4.5),
        size: 6 + Math.random() * 7,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.06,
        color: CELEBRATION_COLORS[idx % CELEBRATION_COLORS.length],
        shape: idx % 4 === 0 ? 'sparkle' : 'petal',
        opacity: 0.9,
        swayPhase: Math.random() * Math.PI * 2,
      };
    });

    const startTime = performance.now();
    const durationMs = 6200;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      if (elapsed >= durationMs) {
        ctx.clearRect(0, 0, width, height);
        return;
      }

      const fadeProgress = elapsed > durationMs - 1600 ? (durationMs - elapsed) / 1600 : 1;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.swayPhase += 0.04;
        p.vy += 0.045; // gentle gravity
        p.vx *= 0.992;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.65;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.opacity * fadeProgress);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 'petal') {
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.quadraticCurveTo(p.size * 0.75, -p.size * 0.15, 0, p.size * 0.85);
          ctx.quadraticCurveTo(-p.size * 0.75, -p.size * 0.15, 0, -p.size);
          ctx.fill();
        } else {
          // 4-point champagne sparkle diamond
          const r = p.size * 0.65;
          ctx.beginPath();
          ctx.moveTo(0, -r);
          ctx.quadraticCurveTo(0, 0, r, 0);
          ctx.quadraticCurveTo(0, 0, 0, r);
          ctx.quadraticCurveTo(0, 0, -r, 0);
          ctx.quadraticCurveTo(0, 0, 0, -r);
          ctx.fill();
        }

        ctx.restore();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      ctx.clearRect(0, 0, width, height);
    };
  }, [burstKey]);

  if (burstKey <= 0) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
}
