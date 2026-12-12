import React, { useEffect, useRef, useState } from 'react';

/**
 * Scroll-triggered 3D perspective reveal wrapper.
 */
export default function Reveal3D({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal-3d ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
