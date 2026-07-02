import React, { useEffect, useRef } from 'react';
import { useTheme } from './ThemeContext';

export function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isDark } = useTheme();
  const isDarkRef = useRef(isDark);

  // Sync ref AND hard-clear the canvas whenever the theme flips.
  // Without the clearRect the semi-transparent fillRect trail from the
  // previous theme accumulates and washes out the purple nodes.
  useEffect(() => {
    isDarkRef.current = isDark;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const nodes = Array.from({ length: 30 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
    }));

    let animId: number;

    function animate() {
      const dark = isDarkRef.current;
      const bgClear = dark ? 'rgba(11,11,18,0.10)' : 'rgba(250,250,252,0.18)';
      const nodeColor = dark ? 'rgba(180,81,251,0.70)' : 'rgba(180,81,251,0.45)';
      const lineBase = dark ? 0.28 : 0.18;

      ctx.fillStyle = bgClear;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      nodes.forEach((node, i) => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0) node.x = canvas.width;
        if (node.x > canvas.width) node.x = 0;
        if (node.y < 0) node.y = canvas.height;
        if (node.y > canvas.height) node.y = 0;

        ctx.beginPath();
        ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();

        nodes.slice(i + 1).forEach(other => {
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            const alpha = Math.max(lineBase - dist / 500, 0);
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(180,81,251,${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        });
      });

      animId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{
        background: isDark
          ? 'linear-gradient(135deg, #0B0B12 0%, #141420 100%)'
          : 'linear-gradient(135deg, #FAFAFA 0%, #F4F0FF 100%)',
        transition: 'background 0.4s ease',
      }}
    />
  );
}
