import React, { useEffect, useRef, useState } from 'react';

/**
 * Count-up number that starts animating once scrolled into view.
 * Props: value (number), prefix, suffix, duration (ms), className
 */
const CountUp = ({ value = 0, prefix = '', suffix = '', duration = 1400, className = '' }) => {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || started) return;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setStarted(true);
        const start = performance.now();
        const tick = (t) => {
          const p = Math.min(1, (t - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          setN(Math.round(value * eased));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.disconnect();
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [value, duration, started]);

  return (
    <span ref={ref} className={className} data-testid="countup">
      {prefix}{n.toLocaleString()}{suffix}
    </span>
  );
};

export default CountUp;
