import { useEffect, useRef } from 'react';

interface DataNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  isFocal: boolean;
  pulsePhase: number;
}

export default function HeroDataNetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 3);
    let nodes: DataNode[] = [];
    let pointer: { x: number; y: number; active: boolean } = {
      x: 0,
      y: 0,
      active: false,
    };

    const seedNodes = (w: number, h: number) => {
      const count = w < 640 ? 34 : w < 1024 ? 52 : 70;
      const created: DataNode[] = [];

      for (let i = 0; i < count; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const speed = 0.25 + Math.random() * 0.42;
        const angle = Math.random() * Math.PI * 2;
        const isFocal = i < Math.floor(count * 0.22);

        created.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: isFocal ? 3.2 + Math.random() * 1.8 : 1.7 + Math.random() * 1.6,
          isFocal,
          pulsePhase: Math.random() * Math.PI * 2,
        });
      }

      nodes = created;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      dpr = Math.min(window.devicePixelRatio || 1, 3);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      seedNodes(width, height);
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Soft balanced ambient glow spanning smoothly across both left and right halves
      const glow = ctx.createRadialGradient(
        width * 0.52,
        height * 0.48,
        20,
        width * 0.52,
        height * 0.48,
        Math.max(width, height) * 0.72
      );
      glow.addColorStop(0, 'rgba(165, 180, 252, 0.08)');
      glow.addColorStop(0.55, 'rgba(99, 102, 241, 0.035)');
      glow.addColorStop(1, 'rgba(7, 19, 54, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const maxDist = width < 640 ? 115 : 165;

      // Move data points smoothly across full width & height
      if (!prefersReducedMotion) {
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 8 || n.x > width - 8) {
            n.vx *= -1;
            n.x = Math.max(8, Math.min(width - 8, n.x));
          }
          if (n.y < 8 || n.y > height - 8) {
            n.vy *= -1;
            n.y = Math.max(8, Math.min(height - 8, n.y));
          }
        }
      }

      // Draw dynamic connecting lines across the full width in indigo-200 (#C7D2FE)
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);

          if (dist < maxDist) {
            const strength = 1 - dist / maxDist;
            const alpha = strength * (a.isFocal || b.isFocal ? 0.42 : 0.24);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(199, 210, 254, ${alpha.toFixed(3)})`;
            ctx.lineWidth = a.isFocal && b.isFocal ? 1.2 : 0.8;
            ctx.stroke();
          }
        }

        // Interactive pointer connection on desktop
        if (pointer.active) {
          const pDist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (pDist < maxDist * 1.15) {
            const alpha = (1 - pDist / (maxDist * 1.15)) * 0.5;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(199, 210, 254, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.05;
            ctx.stroke();
          }
        }
      }

      // Draw glowing indigo-200 (#C7D2FE) data points & focal ringed nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const pulse = prefersReducedMotion
          ? 0
          : Math.sin(time * 0.0022 + n.pulsePhase);

        if (n.isFocal) {
          const ringRadius = n.radius + 5.5 + pulse * 1.5;

          const halo = ctx.createRadialGradient(
            n.x,
            n.y,
            n.radius * 0.4,
            n.x,
            n.y,
            ringRadius * 2.1
          );
          halo.addColorStop(0, 'rgba(199, 210, 254, 0.38)');
          halo.addColorStop(1, 'rgba(199, 210, 254, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(n.x, n.y, ringRadius * 2.1, 0, Math.PI * 2);
          ctx.fill();

          ctx.beginPath();
          ctx.arc(n.x, n.y, ringRadius, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(199, 210, 254, 0.52)';
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.isFocal
          ? 'rgba(199, 210, 254, 0.98)'
          : 'rgba(199, 210, 254, 0.78)';
        ctx.fill();
      }
    };

    resize();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (prefersReducedMotion) {
        drawFrame(0);
      }
    });
    resizeObserver.observe(canvas);

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = canvas.getBoundingClientRect();
      pointer = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);

    if (prefersReducedMotion) {
      drawFrame(0);
    } else {
      const loop = (now: number) => {
        drawFrame(now);
        animationFrameId = window.requestAnimationFrame(loop);
      };
      animationFrameId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full block"
    />
  );
}
