import React, { useEffect, useRef } from 'react';

/**
 * Unique 60fps 3D Parametric Torus Knot (p=2, q=3) + Counter-Rotating Holographic Cube Core
 * + Depth-Sorted Cyan/Mint Starfield, responsive to cursor orbit.
 */
export default function HeroScene3D() {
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
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || 460;
      height = rect.height || 460;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      pointer.tx = Math.max(-1, Math.min(1, nx));
      pointer.ty = Math.max(-1, Math.min(1, ny));
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // 1. Parametric 3D Torus Knot (p=2, q=3) — 150 smooth ribbon points
    const knotCount = 150;
    const knotPoints = Array.from({ length: knotCount }, (_, i) => {
      const u = (i / knotCount) * Math.PI * 2;
      const r = Math.cos(3 * u) + 2.15;
      const x = (r * Math.cos(2 * u)) * 0.44;
      const y = (r * Math.sin(2 * u)) * 0.44;
      const z = (-Math.sin(3 * u)) * 0.62;
      return [x, y, z];
    });

    // 2. Inner Holographic Cube vertices & edges
    const s = 0.42;
    const cubeVerts = [
      [-s, -s, -s], [s, -s, -s], [s, s, -s], [-s, s, -s],
      [-s, -s, s], [s, -s, s], [s, s, s], [-s, s, s],
    ];
    const cubeEdges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];

    // 3. Ambient depth particles
    const particles = Array.from({ length: 48 }, (_, i) => {
      const angle = (i * 2.39996) % (Math.PI * 2);
      const rad = 1.45 + (i % 6) * 0.16;
      const y = ((i % 9) - 4) * 0.34;
      return {
        x: Math.cos(angle) * rad,
        y,
        z: Math.sin(angle) * rad,
        size: 1.2 + (i % 3) * 0.65,
        mint: i % 4 === 0,
      };
    });

    const rotate3D = ([x, y, z], ax, ay, az = 0) => {
      const cy = Math.cos(ay), sy = Math.sin(ay);
      let x1 = x * cy - z * sy;
      let z1 = x * sy + z * cy;
      const cx = Math.cos(ax), sx = Math.sin(ax);
      let y2 = y * cx - z1 * sx;
      let z2 = y * sx + z1 * cx;
      if (az) {
        const cz = Math.cos(az), sz = Math.sin(az);
        const x3 = x1 * cz - y2 * sz;
        const y3 = x1 * sz + y2 * cz;
        x1 = x3;
        y2 = y3;
      }
      return [x1, y2, z2];
    };

    const project = ([x, y, z], scale) => {
      const fov = 4.4;
      const depth = fov / (fov + z + 1.3);
      return {
        x: width / 2 + x * scale * depth,
        y: height / 2 + y * scale * depth,
        z,
        depth,
      };
    };

    let t = 0;
    const render = () => {
      t += 0.009;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const scale = Math.min(width, height) * 0.285;
      const ax = t * 0.45 + pointer.y * 0.65;
      const ay = t * 0.78 + pointer.x * 0.85;

      // Crisp cyan/cobalt radial depth glow
      const glow = ctx.createRadialGradient(
        width / 2,
        height / 2,
        scale * 0.05,
        width / 2,
        height / 2,
        scale * 1.95
      );
      glow.addColorStop(0, 'rgba(34, 211, 238, 0.24)');
      glow.addColorStop(0.45, 'rgba(59, 130, 246, 0.11)');
      glow.addColorStop(1, 'rgba(5, 8, 20, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // 1. Starfield Particles
      particles.forEach((pt) => {
        const p = project(rotate3D([pt.x, pt.y, pt.z], ax * 0.3, -ay * 0.4), scale);
        const alpha = Math.max(0.14, Math.min(0.85, (p.depth - 0.52) * 1.9));
        ctx.beginPath();
        ctx.arc(p.x, p.y, pt.size * p.depth, 0, Math.PI * 2);
        ctx.fillStyle = pt.mint
          ? `rgba(52, 211, 153, ${alpha})`
          : `rgba(56, 189, 248, ${alpha})`;
        ctx.fill();
      });

      // 2. Inner Counter-Rotating Holographic Cube
      const projCube = cubeVerts.map((v) =>
        project(rotate3D(v, -ax * 1.25, -ay * 1.1, t * 0.4), scale)
      );
      cubeEdges.forEach(([i, j]) => {
        const a = projCube[i];
        const b = projCube[j];
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.52)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      });

      // 3. 3D Parametric Torus Knot Ribbon + Moving Energy Pulses
      const projKnot = knotPoints.map((pt, idx) => ({
        ...project(rotate3D(pt, ax, ay, t * 0.2), scale),
        idx,
      }));

      const pulseHead = Math.floor((t * 38) % knotCount);

      for (let i = 0; i < projKnot.length; i++) {
        const a = projKnot[i];
        const b = projKnot[(i + 1) % projKnot.length];
        const avgDepth = (a.depth + b.depth) * 0.5;
        const baseAlpha = Math.max(0.18, Math.min(0.95, (avgDepth - 0.5) * 2.1));

        // Distance from travelling light pulse along the knot
        const dist = Math.min(
          Math.abs(i - pulseHead),
          knotCount - Math.abs(i - pulseHead)
        );
        const isPulse = dist < 14;

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);

        if (isPulse) {
          ctx.strokeStyle = `rgba(255, 255, 255, ${Math.min(1, baseAlpha + 0.25)})`;
          ctx.lineWidth = 2.8 * avgDepth;
        } else {
          const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
          grad.addColorStop(0, `rgba(34, 211, 238, ${baseAlpha})`);
          grad.addColorStop(1, `rgba(59, 130, 246, ${baseAlpha * 0.9})`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = (avgDepth > 0.78 ? 2.1 : 1.15);
        }
        ctx.stroke();

        // Cross-stitch harmonic ribs every 6th point for architectural depth
        if (i % 6 === 0) {
          const opp = projKnot[(i + 50) % knotCount];
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(opp.x, opp.y);
          ctx.strokeStyle = `rgba(34, 211, 238, ${baseAlpha * 0.14})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }

      // 4. Specular Energy Nodes on Cube Vertices
      projCube.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.6 * p.depth, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.fill();
      });

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="w-full h-full block" />;
}
