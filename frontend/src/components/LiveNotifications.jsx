import React, { useEffect, useState } from 'react';
import { Check, DollarSign, Sparkles } from 'lucide-react';

const POOL = {
  en: [
    { icon: 'check', text: 'Anna just joined · Prague', time: '2m ago' },
    { icon: 'cash',  text: 'Sofia earned $340 · Miami', time: '4m ago' },
    { icon: 'check', text: 'Lena approved · Barcelona', time: '7m ago' },
    { icon: 'cash',  text: 'Mia earned $212 · Los Angeles', time: '11m ago' },
    { icon: 'star',  text: 'Elena just hit top 10', time: '14m ago' },
    { icon: 'check', text: 'Ana joined · Madrid', time: '18m ago' },
    { icon: 'cash',  text: 'Kira earned $510 · Warsaw', time: '21m ago' },
  ],
  es: [
    { icon: 'check', text: 'Anna se unió · Praga', time: 'hace 2m' },
    { icon: 'cash',  text: 'Sofia ganó $340 · Miami', time: 'hace 4m' },
    { icon: 'check', text: 'Lena aprobada · Barcelona', time: 'hace 7m' },
    { icon: 'cash',  text: 'Mía ganó $212 · Los Ángeles', time: 'hace 11m' },
    { icon: 'star',  text: 'Elena en el top 10', time: 'hace 14m' },
    { icon: 'check', text: 'Ana se unió · Madrid', time: 'hace 18m' },
  ],
  ru: [
    { icon: 'check', text: 'Анна присоединилась · Прага', time: '2м назад' },
    { icon: 'cash',  text: 'София заработала $340 · Майами', time: '4м назад' },
    { icon: 'check', text: 'Лена одобрена · Барселона', time: '7м назад' },
    { icon: 'cash',  text: 'Мия заработала $212 · Лос-Анджелес', time: '11м назад' },
    { icon: 'star',  text: 'Елена в топ-10', time: '14м назад' },
    { icon: 'check', text: 'Аня присоединилась · Мадрид', time: '18м назад' },
  ],
};

const Icon = ({ type }) => {
  if (type === 'cash') return <DollarSign className="w-4 h-4" />;
  if (type === 'star') return <Sparkles className="w-4 h-4" />;
  return <Check className="w-4 h-4" />;
};

const LiveNotifications = ({ language = 'en' }) => {
  const pool = POOL[language] || POOL.en;
  const [visible, setVisible] = useState(null);
  const [idx, setIdx] = useState(0);
  const [allowed, setAllowed] = useState(true);

  // Hide once we scroll past ~560px — the StickyExitCta takes over as the urgency element.
  useEffect(() => {
    const onScroll = () => setAllowed(window.scrollY < 560);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    let mounted = true;
    const tick = () => {
      if (!mounted) return;
      if (document.querySelector('[role="dialog"], [data-testid="video-modal"], [data-testid="pov-video-modal"]')) return;
      setVisible(pool[idx % pool.length]);
      setIdx((n) => n + 1);
      setTimeout(() => mounted && setVisible(null), 4500);
    };
    const first = setTimeout(tick, 4000);
    const iv = setInterval(tick, 9000);
    return () => { mounted = false; clearTimeout(first); clearInterval(iv); };
  }, [idx, pool]);

  if (!visible || !allowed) return null;

  return (
    <div
      data-testid="live-notification"
      className="fixed left-4 bottom-4 z-30 hidden sm:flex items-center gap-3 pl-3 pr-4 py-2.5 rounded-2xl bg-zinc-950/90 backdrop-blur-xl border border-pink-500/25 shadow-2xl max-w-[280px]"
      style={{ animation: 'slide-in .35s ease-out' }}
    >
      <div className="w-9 h-9 shrink-0 rounded-full bg-gradient-to-br from-pink-500 to-teal-400 flex items-center justify-center text-black">
        <Icon type={visible.icon} />
      </div>
      <div className="text-sm min-w-0 flex-1">
        <div className="font-semibold leading-tight truncate">{visible.text}</div>
        <div className="text-[11px] text-zinc-500 mt-0.5">{visible.time}</div>
      </div>
    </div>
  );
};

export default LiveNotifications;
