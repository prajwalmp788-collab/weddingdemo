import { useEffect, useRef } from 'react';

/**
 * Lightweight ambient canvas featuring drifting jasmine/marigold flower petals
 * and tiny antique-gold dust particles. Respects prefers-reduced-motion.
 */
export function FloatingPetals({ density = 26, className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let animationId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const isMobile = width < 640;
    const petalCount = isMobile ? Math.round(density * 0.58) : density;
    const dustCount = isMobile ? 18 : 30;

    const palette = [
      { fill: 'rgba(222, 168, 46, 0.58)', edge: 'rgba(182, 128, 22, 0.28)' }, // Marigold gold
      { fill: 'rgba(252, 246, 230, 0.85)', edge: 'rgba(218, 200, 162, 0.35)' }, // Jasmine ivory
      { fill: 'rgba(232, 193, 98, 0.5)', edge: 'rgba(193, 147, 50, 0.2)' }, // Champagne petal
      { fill: 'rgba(40, 82, 58, 0.28)', edge: 'rgba(20, 50, 35, 0.16)' }, // Faint leaf fleck
    ];

    const petals = Array.from({ length: petalCount }, () => {
      const color = palette[Math.floor(Math.random() * palette.length)];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        rx: 4.5 + Math.random() * 5.5,
        ry: 2.4 + Math.random() * 2.8,
        vx: -0.22 + Math.random() * 0.44,
        vy: 0.28 + Math.random() * 0.52,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.018,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.008 + Math.random() * 0.014,
        color,
      };
    });

    const dusts = Array.from({ length: dustCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 1.9,
      vy: -0.14 - Math.random() * 0.18,
      vx: (Math.random() - 0.5) * 0.16,
      alpha: 0.2 + Math.random() * 0.45,
      twinkle: Math.random() * Math.PI * 2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Tiny shimmering gold dust particles
      for (const d of dusts) {
        d.x += d.vx;
        d.y += d.vy;
        d.twinkle += 0.025;
        if (d.y < -10) {
          d.y = height + 10;
          d.x = Math.random() * width;
        }
        const a = d.alpha * (0.55 + 0.45 * Math.sin(d.twinkle));
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(199, 152, 46, ${a.toFixed(3)})`;
        ctx.fill();
      }

      // Delicate drifting flower petals
      for (const p of petals) {
        p.swayPhase += p.swaySpeed;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.35;
        p.y += p.vy;
        p.rot += p.vrot;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
        ctx.fillStyle = p.color.fill;
        ctx.fill();
        ctx.strokeStyle = p.color.edge;
        ctx.lineWidth = 0.6;
        ctx.stroke();
        ctx.restore();
      }

      animationId = window.requestAnimationFrame(draw);
    };

    animationId = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(animationId);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    />
  );
}
