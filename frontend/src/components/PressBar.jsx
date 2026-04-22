import React from 'react';

const LOGOS = ['FORBES', 'VICE', 'BUSTLE', 'BUSINESS INSIDER', 'REFINERY29', 'PAPER'];

const content = {
  en: 'As featured in',
  es: 'Aparecido en',
  ru: 'О нас писали',
};

const PressBar = ({ language = 'en' }) => {
  return (
    <section data-testid="press-bar" className="py-10 px-6 border-y border-zinc-900/80 bg-black/60">
      <div className="max-w-6xl mx-auto">
        <div className="text-center text-[11px] uppercase tracking-[0.28em] text-zinc-500 mb-5">{content[language] || content.en}</div>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-zinc-500">
          {LOGOS.map((l) => (
            <span key={l} className="font-serif text-xl tracking-tight italic hover:text-zinc-300 transition-colors select-none" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PressBar;
