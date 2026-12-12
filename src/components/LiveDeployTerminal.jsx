import React, { useEffect, useState } from 'react';

const LINES = [
  { text: '$ deploy instatax-mern --prod', color: 'text-cyan-300' },
  { text: '✓ Connected MongoDB Atlas Cluster0 (ap-south-1)', color: 'text-emerald-400' },
  { text: '✓ Synced 38 Compliance Services + 6 Live Calculators', color: 'text-emerald-400' },
  { text: '✓ Render API live -> instatax-api.onrender.com (200 OK)', color: 'text-sky-300' },
  { text: '✓ Vercel Edge live -> https://insta-tax.vercel.app', color: 'text-white font-semibold' },
];

export default function LiveDeployTerminal() {
  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setVisibleCount((prev) => (prev >= LINES.length ? 1 : prev + 1));
    }, 1500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="rounded-xl bg-[#040711] border border-cyan-400/20 px-4 py-3.5 font-mono-code text-[11px] leading-relaxed min-h-[126px]">
      {LINES.slice(0, visibleCount).map((line, i) => (
        <div key={line.text} className={line.color}>
          {line.text}
          {i === visibleCount - 1 && (
            <span className="cursor-blink inline-block w-1.5 h-3 bg-cyan-300 ml-1 align-middle" />
          )}
        </div>
      ))}
    </div>
  );
}
