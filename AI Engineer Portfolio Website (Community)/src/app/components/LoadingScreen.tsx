import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';

interface Props {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: Props) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'done'>('loading');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  /* Neural particle mini-canvas */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const nodes = Array.from({ length: 18 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
    }));

    let animId: number;
    const draw = () => {
      ctx.fillStyle = 'rgba(11,11,18,0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      nodes.forEach((n, i) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0) n.x = canvas.width;
        if (n.x > canvas.width) n.x = 0;
        if (n.y < 0) n.y = canvas.height;
        if (n.y > canvas.height) n.y = 0;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(180,81,251,0.55)';
        ctx.fill();
        nodes.slice(i + 1).forEach(o => {
          const d = Math.hypot(n.x - o.x, n.y - o.y);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(o.x, o.y);
            ctx.strokeStyle = `rgba(180,81,251,${0.2 - d / 600})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        });
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  /* Progress counter */
  useEffect(() => {
    const steps = [
      { target: 30, delay: 0, duration: 400 },
      { target: 65, delay: 420, duration: 500 },
      { target: 88, delay: 950, duration: 400 },
      { target: 100, delay: 1370, duration: 350 },
    ];

    const timers: ReturnType<typeof setTimeout>[] = [];

    steps.forEach(({ target, delay, duration }) => {
      timers.push(
        setTimeout(() => {
          const start = Date.now();
          const from = target === 30 ? 0 : steps[steps.findIndex(s => s.target === target) - 1].target;
          const tick = () => {
            const elapsed = Date.now() - start;
            const t = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            setProgress(Math.round(from + (target - from) * eased));
            if (t < 1) requestAnimationFrame(tick);
          };
          tick();
        }, delay)
      );
    });

    timers.push(
      setTimeout(() => {
        setPhase('done');
        setTimeout(onComplete, 600);
      }, 1900)
    );

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === 'done' ? 0 : 1 }}
      transition={{ duration: 0.55, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden"
      style={{ background: '#0B0B12' }}
    >
      {/* Neural canvas background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />

      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(180,81,251,0.07) 0%, transparent 70%)',
        }}
      />

      {/* Content */}
      <div className="relative flex flex-col items-center gap-10">
        {/* Logo mark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex items-center justify-center"
        >
          {/* Outer rotating ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            className="absolute rounded-full"
            style={{
              width: 110,
              height: 110,
              border: '1px dashed rgba(180,81,251,0.25)',
            }}
          />
          {/* Inner rotating ring (opposite) */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
            className="absolute rounded-full"
            style={{
              width: 80,
              height: 80,
              border: '1px solid rgba(180,81,251,0.15)',
            }}
          />
          {/* Core badge */}
          <div
            className="relative w-16 h-16 rounded-2xl flex items-center justify-center"
            style={{
              background: 'rgba(180,81,251,0.12)',
              border: '1px solid rgba(180,81,251,0.35)',
              boxShadow: '0 0 30px rgba(180,81,251,0.2)',
            }}
          >
            <span
              className="text-2xl font-bold"
              style={{ color: '#B451FB', fontFamily: 'Inter, sans-serif', letterSpacing: '-0.03em' }}
            >
              AK
            </span>
          </div>
        </motion.div>

        {/* Name + title */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p
            className="text-2xl font-bold text-white tracking-tight mb-1"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Awsaf Kabir
          </p>
          <p
            className="text-sm font-medium"
            style={{ color: '#9B9BB0', fontFamily: 'Inter, sans-serif' }}
          >
            Engineering the Future with AI
          </p>
        </motion.div>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.4 }}
          className="flex flex-col items-center gap-3"
        >
          <div
            className="rounded-full overflow-hidden"
            style={{
              width: 220,
              height: 3,
              background: 'rgba(180,81,251,0.12)',
            }}
          >
            <motion.div
              style={{
                width: `${progress}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #751EAB, #B451FB, #DDB2FF)',
                borderRadius: 9999,
                boxShadow: '0 0 10px rgba(180,81,251,0.5)',
                transition: 'width 0.12s ease-out',
              }}
            />
          </div>
          <span
            className="text-xs tabular-nums"
            style={{ color: '#9B9BB0', fontFamily: 'JetBrains Mono, monospace' }}
          >
            {progress}%
          </span>
        </motion.div>

        {/* Animated loading dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === 'done' ? 0 : 1 }}
          transition={{ delay: 0.5, duration: 0.3 }}
          className="flex items-center gap-1.5"
        >
          {[0, 1, 2].map(i => (
            <motion.span
              key={i}
              animate={{ opacity: [0.25, 1, 0.25], scale: [0.8, 1.1, 0.8] }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: i * 0.2,
                ease: 'easeInOut',
              }}
              className="block w-1.5 h-1.5 rounded-full"
              style={{ background: '#B451FB' }}
            />
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
