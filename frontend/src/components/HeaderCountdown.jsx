import React, { useEffect, useState } from 'react';

const content = {
  en: { label: 'March intake · limited spots · closes in' },
  es: { label: 'Plazas de marzo · limitadas · cierra en' },
  ru: { label: 'Мартовский набор · ограничено · до' },
};

// Returns stable countdown ending ~3 days from first mount
function useCountdown(target) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const iv = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(iv);
  }, []);
  const diff = Math.max(0, target - now);
  const d = Math.floor(diff / (24 * 3600 * 1000));
  const h = Math.floor((diff % (24 * 3600 * 1000)) / (3600 * 1000));
  const m = Math.floor((diff % (3600 * 1000)) / (60 * 1000));
  const s = Math.floor((diff % (60 * 1000)) / 1000);
  return { d, h, m, s };
}

const HeaderCountdown = ({ language = 'en' }) => {
  const [target] = useState(() => Date.now() + 3 * 24 * 3600 * 1000 + 14 * 3600 * 1000);
  const { d, h, m, s } = useCountdown(target);
  const t = content[language] || content.en;
  return (
    <div data-testid="header-countdown" className="w-full bg-gradient-to-r from-pink-500/15 via-pink-500/5 to-teal-500/15 border-b border-pink-500/20">
      <div className="max-w-7xl mx-auto px-6 py-1.5 flex items-center justify-center gap-2 text-[11px] uppercase tracking-widest text-zinc-200">
        <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
        <span className="hidden sm:inline text-zinc-400">{t.label}</span>
        <span className="font-bold tabular-nums">{d}d {String(h).padStart(2, '0')}:{String(m).padStart(2, '0')}:{String(s).padStart(2, '0')}</span>
      </div>
    </div>
  );
};

export default HeaderCountdown;
