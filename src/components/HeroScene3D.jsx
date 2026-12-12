import React, { useEffect, useRef } from 'react';

/**
 * Interactive 60fps 3D Geodesic Sculpture + Golden Orbital Ring + Depth Constellation
 * Rendered via hardware-accelerated HTML5 Canvas 3D perspective projection (works on 100% of devices).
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
      width = rect.width || 480;
      height = rect.height || 480;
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

    // Build Icosahedron vertices (golden ratio)
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
    ].map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return [x / len, y / len, z / len];
    });

    // Connect adjacent vertices of icosahedron
    const edges = [];
    for (let i = 0; i < rawVerts.length; i++) {
      for (let j = i + 1; j < rawVerts.length; j++) {
        const d = Math.hypot(
          rawVerts[i][0] - rawVerts[j][0],
          rawVerts[i][1] - rawVerts[j][1],
          rawVerts[i][2] - rawVerts[j][2]
        );
        if (d < 1.15) edges.push([i, j]);
      }
    }

    // Orbital ring points
    const ringCount = 56;
    const ringPoints = Array.from({ length: ringCount }, (_, i) => {
      const a = (i / ringCount) * Math.PI * 2;
      return [Math.cos(a) * 1.48, Math.sin(a) * 0.28, Math.sin(a) * 1.48];
    });

    // Ambient 3D floating particles
    const stars = Array.from({ length: 42 }, (_, i) => {
      const theta = (i * 2.39996) % (Math.PI * 2);
      const r = 1.65 + (i % 7) * 0.16;
      const y = ((i % 9) - 4) * 0.34;
      return {
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
        size: 1.2 + (i % 3) * 0.7,
        gold: i % 3 === 0,
      };
    });

    const rotate3D = ([x, y, z], ax, ay, az = 0) => {
      // Rotate Y
      const cy = Math.cos(ay), sy = Math.sin(ay);
      let x1 = x * cy - z * sy;
      let z1 = x * sy + z * cy;
      // Rotate X
      const cx = Math.cos(ax), sx = Math.sin(ax);
      let y2 = y * cx - z1 * sx;
      let z2 = y * sx + z1 * cx;
      // Rotate Z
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
      const fov = 4.2;
      const depth = fov / (fov + z + 1.2);
      return {
        x: width / 2 + x * scale * depth,
        y: height / 2 + y * scale * depth,
        z,
        depth,
      };
    };

    let t = 0;
    const render = () => {
      t += 0.008;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const scale = Math.min(width, height) * 0.285;
      const ax = t * 0.55 + pointer.y * 0.55;
      const ay = t * 0.85 + pointer.x * 0.75;

      // Ambient radial core glow
      const glow = ctx.createRadialGradient(
        width / 2,
        height / 2,
        scale * 0.08,
        width / 2,
        height / 2,
        scale * 1.9
      );
      glow.addColorStop(0, 'rgba(124, 92, 255, 0.26)');
      glow.addColorStop(0.5, 'rgba(232, 198, 125, 0.08)');
      glow.addColorStop(1, 'rgba(6, 6, 11, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // 1. Ambient Constellation Stars
      stars.forEach((st) => {
        const r = rotate3D([st.x, st.y, st.z], ax * 0.35, -ay * 0.45);
        const p = project(r, scale);
        const alpha = Math.max(0.12, Math.min(0.85, (p.depth - 0.55) * 1.8));
        ctx.beginPath();
        ctx.arc(p.x, p.y, st.size * p.depth, 0, Math.PI * 2);
        ctx.fillStyle = st.gold
          ? `rgba(232, 198, 125, ${alpha})`
          : `rgba(167, 139, 250, ${alpha})`;
        ctx.fill();
      });

      // 2. Golden Orbital Ring
      const projRing = ringPoints.map((pt) =>
        project(rotate3D(pt, ax * 0.4 + 0.55, ay * 0.7, 0.28), scale)
      );
      for (let i = 0; i < projRing.length; i++) {
        const a = projRing[i];
        const b = projRing[(i + 1) % projRing.length];
        const alpha = Math.max(0.1, Math.min(0.65, ((a.depth + b.depth) * 0.5 - 0.55) * 1.4));
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(232, 198, 125, ${alpha})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      // 3. Outer Geodesic Icosahedron
      const outerVerts = rawVerts.map((v) => project(rotate3D(v, ax, ay), scale));
      edges.forEach(([i, j]) => {
        const a = outerVerts[i];
        const b = outerVerts[j];
        const avgDepth = (a.depth + b.depth) * 0.5;
        const alpha = Math.max(0.12, Math.min(0.85, (avgDepth - 0.52) * 1.9));
        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        grad.addColorStop(0, `rgba(167, 139, 250, ${alpha})`);
        grad.addColorStop(1, `rgba(232, 198, 125, ${alpha * 0.85})`);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = avgDepth > 0.8 ? 1.6 : 0.9;
        ctx.stroke();
      });

      // 4. Inner Counter-Rotating Core Shell
      const innerVerts = rawVerts.map((v) =>
        project(rotate3D([v[0] * 0.52, v[1] * 0.52, v[2] * 0.52], -ax * 1.2, -ay * 1.1), scale)
      );
      edges.forEach(([i, j]) => {
        const a = innerVerts[i];
        const b = innerVerts[j];
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = 'rgba(124, 92, 255, 0.35)';
        ctx.lineWidth = 0.9;
        ctx.stroke();
      });

      // 5. Glowing Specular Nodes on Outer Vertices
      outerVerts.forEach((p, idx) => {
        const alpha = Math.max(0.25, Math.min(1, (p.depth - 0.52) * 2.2));
        const radius = (idx % 3 === 0 ? 3.2 : 2.3) * p.depth;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = idx % 3 === 0 ? `rgba(232, 198, 125, ${alpha})` : `rgba(255, 255, 255, ${alpha})`;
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

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="w-full h-full block"
    />
  );
}
