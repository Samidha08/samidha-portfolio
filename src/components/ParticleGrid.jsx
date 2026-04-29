import { useEffect, useRef } from 'react';

export default function ParticleGrid() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    let mouse = { x: -1000, y: -1000 };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', onMouseMove);

    const COLS = Math.floor(window.innerWidth / 60);
    const ROWS = Math.floor(window.innerHeight / 60);
    const dots = [];

    for (let i = 0; i <= COLS; i++) {
      for (let j = 0; j <= ROWS; j++) {
        dots.push({
          x: (i / COLS) * window.innerWidth,
          y: (j / ROWS) * window.innerHeight,
          ox: (i / COLS) * window.innerWidth,
          oy: (j / ROWS) * window.innerHeight,
          r: 1.2,
        });
      }
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      dots.forEach((dot) => {
        const dx = mouse.x - dot.ox;
        const dy = mouse.y - dot.oy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const radius = 120;
        if (dist < radius) {
          const force = (1 - dist / radius) * 18;
          dot.x = dot.ox - (dx / dist) * force;
          dot.y = dot.oy - (dy / dist) * force;
        } else {
          dot.x += (dot.ox - dot.x) * 0.08;
          dot.y += (dot.oy - dot.y) * 0.08;
        }

        const proximity = Math.max(0, 1 - dist / radius);
        const alpha = 0.15 + proximity * 0.5;
        const size = dot.r + proximity * 1.5;

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(129, 140, 248, ${alpha})`;
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.6,
      }}
    />
  );
}
