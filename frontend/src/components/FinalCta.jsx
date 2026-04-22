import React from 'react';

const HERO_BG = 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1600&auto=format&fit=crop&q=70';

const content = {
  en: {
    eyebrow: 'Your move',
    title1: 'One door.',
    title2: 'Either you walk through it tonight, or someone else does.',
    sign: '— the Fluffin team',
    cta: 'I\'m walking through',
  },
  es: {
    eyebrow: 'Te toca',
    title1: 'Una puerta.',
    title2: 'O pasas tú esta noche, o pasa otra.',
    sign: '— el equipo Fluffin',
    cta: 'Voy a pasar',
  },
  ru: {
    eyebrow: 'Твой ход',
    title1: 'Одна дверь.',
    title2: 'Либо ты сегодня, либо кто-то другой.',
    sign: '— команда Fluffin',
    cta: 'Я иду',
  },
};

const FinalCta = ({ language = 'en', scrollToForm }) => {
  const t = content[language] || content.en;
  return (
    <section data-testid="final-cta-section" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden border border-pink-500/30">
          <img src={HERO_BG} alt="" className="absolute inset-0 w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-br from-black via-black/70 to-pink-950/60" />
          <div className="relative z-10 p-10 md:p-16 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/20 text-white/80 text-[11px] font-bold uppercase tracking-[0.25em]">
              {t.eyebrow}
            </div>
            <h2 className="mt-5 text-4xl md:text-6xl font-bold leading-[1.05]">
              <span className="block">{t.title1}</span>
              <span className="block mt-2 bg-gradient-to-r from-pink-300 via-pink-400 to-teal-300 text-transparent bg-clip-text">{t.title2}</span>
            </h2>
            <p className="mt-6 text-lg italic text-zinc-300" style={{ fontFamily: '"Brush Script MT", "Lucida Handwriting", cursive' }}>{t.sign}</p>
            <div className="mt-10">
              <button
                data-testid="final-cta-btn"
                onClick={scrollToForm}
                className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-white text-black font-extrabold text-lg hover:scale-[1.03] transition-transform shadow-[0_10px_40px_rgba(255,255,255,0.25)]"
              >
                {t.cta}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCta;
