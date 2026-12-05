import { useEffect, useRef } from 'react';

interface GraphNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  label?: string;
  primary?: boolean;
}

const primaryLabels = [
  'Intelligence & Research',
  'Real-World Engineering',
  'Low-Level Model Eng.',
  'Agentic & Generative AI',
  'Universal Episode Engine',
  'Training Infrastructure',
  'LIIO Observatory',
  'Agentic Research',
];

export function HeroEcosystemCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = 0;
    let height = 0;
    let animId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const nodes: GraphNode[] = [];
    const totalNodes = 34;

    const initNodes = (w: number, h: number) => {
      nodes.length = 0;
      for (let i = 0; i < totalNodes; i++) {
        const isPrimary = i < primaryLabels.length;
        const angle = (i / primaryLabels.length) * Math.PI * 2;
        const rx = w * 0.28;
        const ry = h * 0.28;
        const x = isPrimary
          ? w * 0.62 + Math.cos(angle) * rx * (0.75 + (i % 2) * 0.32)
          : Math.random() * w;
        const y = isPrimary
          ? h * 0.5 + Math.sin(angle) * ry * (0.75 + ((i + 1) % 2) * 0.28)
          : Math.random() * h;

        nodes.push({
          x,
          y,
          vx: (Math.random() - 0.5) * (isPrimary ? 0.14 : 0.22),
          vy: (Math.random() - 0.5) * (isPrimary ? 0.14 : 0.22),
          radius: isPrimary ? 3.5 : 1.6,
          label: isPrimary ? primaryLabels[i] : undefined,
          primary: isPrimary,
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (nodes.length === 0) {
        initNodes(width, height);
      }
    };

    resize();
    window.addEventListener('resize', resize);

    let tick = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      if (px >= 0 && px <= rect.width && py >= 0 && py <= rect.height) {
        pointer.x = px;
        pointer.y = py;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const draw = () => {
      tick += 0.009;
      ctx.clearRect(0, 0, width, height);

      // Update positions gently
      if (!prefersReducedMotion) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;

          // Subtle friendly curiosity drift toward active pointer
          if (pointer.active) {
            const pdx = pointer.x - n.x;
            const pdy = pointer.y - n.y;
            const pdist = Math.hypot(pdx, pdy);
            if (pdist > 28 && pdist < 220) {
              n.x += (pdx / pdist) * 0.16;
              n.y += (pdy / pdist) * 0.16;
            }
          }

          const minX = n.primary ? width * 0.28 : 20;
          const maxX = width - 24;
          const minY = 24;
          const maxY = height - 24;

          if (n.x < minX || n.x > maxX) n.vx *= -1;
          if (n.y < minY || n.y > maxY) n.vy *= -1;
          n.x = Math.max(minX, Math.min(maxX, n.x));
          n.y = Math.max(minY, Math.min(maxY, n.y));
        }
      }

      // Draw edges between nearby nodes
      const maxDist = Math.min(230, Math.max(150, width * 0.18));
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (a.primary || b.primary ? 0.26 : 0.11);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              a.primary && b.primary
                ? `rgba(59, 130, 246, ${alpha * 1.45})`
                : `rgba(148, 163, 184, ${alpha})`;
            ctx.lineWidth = a.primary && b.primary ? 1 : 0.7;
            ctx.stroke();

            // Subtle traveling signal pulse on primary-to-primary connections
            if (!prefersReducedMotion && a.primary && b.primary && (i + j) % 2 === 0) {
              const t = (tick * 0.65 + (i * 0.23 + j * 0.17)) % 1;
              const px = a.x + dx * t;
              const py = a.y + dy * t;
              ctx.beginPath();
              ctx.arc(px, py, 1.5, 0, Math.PI * 2);
              ctx.fillStyle = 'rgba(56, 189, 248, 0.78)';
              ctx.fill();
            }
          }
        }
      }

      // Cursor proximity field & signal tethers
      if (pointer.active) {
        const glow = ctx.createRadialGradient(pointer.x, pointer.y, 4, pointer.x, pointer.y, 170);
        glow.addColorStop(0, 'rgba(56, 189, 248, 0.12)');
        glow.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 170, 0, Math.PI * 2);
        ctx.fill();

        for (const n of nodes) {
          const pdist = Math.hypot(pointer.x - n.x, pointer.y - n.y);
          if (pdist < 175) {
            const intensity = (1 - pdist / 175) * 0.45;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(n.x, n.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${intensity})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      // Draw nodes and primary labels
      for (const n of nodes) {
        const nearPointer =
          pointer.active && Math.hypot(pointer.x - n.x, pointer.y - n.y) < 160;

        ctx.beginPath();
        ctx.arc(n.x, n.y, nearPointer ? n.radius + 1.2 : n.radius, 0, Math.PI * 2);
        ctx.fillStyle =
          n.primary || nearPointer ? '#38BDF8' : 'rgba(148, 163, 184, 0.45)';
        ctx.fill();

        if (n.primary && n.label) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius + (nearPointer ? 8 : 5), 0, Math.PI * 2);
          ctx.strokeStyle = nearPointer
            ? 'rgba(56, 189, 248, 0.65)'
            : 'rgba(59, 130, 246, 0.25)';
          ctx.lineWidth = nearPointer ? 1.3 : 1;
          ctx.stroke();

          ctx.font = '500 11px "IBM Plex Mono", monospace';
          ctx.fillStyle = nearPointer
            ? 'rgba(248, 250, 252, 0.96)'
            : 'rgba(203, 213, 225, 0.74)';
          ctx.fillText(n.label, n.x + 10, n.y + 3);
        }
      }

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
    />
  );
}
