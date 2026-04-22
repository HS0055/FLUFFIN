import React, { useState, useEffect } from 'react';

const content = {
  en: { text: 'Others are already earning tonight.', cta: 'Start today' },
  es: { text: 'Otras ya están ganando esta noche.', cta: 'Empieza hoy' },
  ru: { text: 'Другие уже зарабатывают сегодня.', cta: 'Начни сегодня' },
};

const StickyExitCta = ({ language = 'en', scrollToForm }) => {
  const t = content[language] || content.en;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div data-testid="sticky-exit-cta" className="fixed bottom-0 inset-x-0 z-40 pointer-events-none">
      <div className="mx-auto max-w-md px-4 pb-4 pt-2 pointer-events-auto">
        <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-full bg-zinc-950/90 backdrop-blur-xl border border-pink-400/40 shadow-2xl">
          <div className="flex items-center gap-2 text-sm">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-zinc-200 truncate">{t.text}</span>
          </div>
          <button
            data-testid="sticky-exit-cta-btn"
            onClick={scrollToForm}
            className="shrink-0 px-4 py-2 rounded-full bg-gradient-to-r from-pink-500 to-teal-400 text-black font-bold text-sm hover:scale-105 transition-transform"
          >
            {t.cta}
          </button>
        </div>
      </div>
    </div>
  );
};

export default StickyExitCta;
