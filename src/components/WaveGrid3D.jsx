import React, { useEffect, useRef } from 'react';

/**
 * Unique 60fps 3D Perspective Holographic Wave Terrain (Arctic Cyan + Emerald Mint)
 */
export default function WaveGrid3D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || 1200;
      height = rect.height || 260;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const cols = 38;
    const rows = 16;
    let t = 0;

    const render = () => {
      t += 0.022;
      ctx.clearRect(0, 0, width, height);

      const fov = 340;
      const spacingX = 48;
      const spacingZ = 34;

      const grid = [];
      for (let r = 0; r < rows; r++) {
        const rowArr = [];
        for (let c = 0; c < cols; c++) {
          const x = (c - cols / 2) * spacingX;
          const z = r * spacingZ + 120;
          const wave =
            Math.sin(c * 0.32 + t) * 18 +
            Math.cos(r * 0.45 - t * 1.1) * 14 +
            Math.sin((c + r) * 0.22 + t * 0.7) * 8;
          const y = 55 + wave;
          const scale = fov / (fov + z);
          rowArr.push({
            sx: width / 2 + x * scale,
            sy: height * 0.48 + y * scale,
            scale,
            wave,
          });
        }
        grid.push(rowArr);
      }

      // Horizontal glowing wave lines
      for (let r = 0; r < rows; r++) {
        const depthFade = 1 - r / rows;
        ctx.beginPath();
        for (let c = 0; c < cols; c++) {
          const p = grid[r][c];
          if (c === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.strokeStyle = `rgba(34, 211, 238, ${(depthFade * 0.32).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Glowing intersection nodes
      for (let r = 0; r < rows; r++) {
        const depthFade = 1 - r / rows;
        for (let c = 0; c < cols; c++) {
          const p = grid[r][c];
          const isPeak = p.wave > 14;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, (isPeak ? 2.2 : 1.35) * p.scale, 0, Math.PI * 2);
          ctx.fillStyle = isPeak
            ? `rgba(52, 211, 153, ${(depthFade * 0.9).toFixed(3)})`
            : `rgba(34, 211, 238, ${(depthFade * 0.65).toFixed(3)})`;
          ctx.fill();
        }
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="w-full h-full block" />;
}
