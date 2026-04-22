import React, { useState } from 'react';
import { Clock, Crown, ArrowRight } from 'lucide-react';

const content = {
  en: {
    eyebrow: 'Choose your pace',
    title: 'Two paths. You',
    title2: 'pick.',
    sub: 'Same freedom. Same protection. You decide how big you go.',
    part: {
      tag: 'Part-time',
      hours: '2–4 hrs / day',
      best: 'Best if you have a day job, classes, or kids.',
      perk1: 'Evenings only, weekends off',
      perk2: 'First payout in 72h',
      perk3: '$2k–$6k / month range',
      cta: 'Choose part-time',
    },
    full: {
      tag: 'Full-time',
      hours: '6–8 hrs / day',
      best: 'Best if you want full empire mode.',
      perk1: 'Dedicated manager + content team',
      perk2: 'First payout in 48h',
      perk3: '$10k–$50k / month range',
      cta: 'Choose full-time',
      badge: 'Top earners',
    },
  },
  es: {
    eyebrow: 'Elige tu ritmo', title: 'Dos caminos. Tú', title2: 'eliges.',
    sub: 'La misma libertad. La misma protección. Tú decides qué tan grande.',
    part: { tag: 'Parcial', hours: '2–4 h / día', best: 'Si tienes trabajo, clases o hijos.', perk1: 'Solo noches, fines libres', perk2: 'Primer pago en 72h', perk3: '$2k–$6k / mes', cta: 'Elegir parcial' },
    full: { tag: 'Tiempo completo', hours: '6–8 h / día', best: 'Si quieres modo imperio.', perk1: 'Manager + equipo de contenido', perk2: 'Primer pago en 48h', perk3: '$10k–$50k / mes', cta: 'Elegir tiempo completo', badge: 'Top ganadoras' },
  },
  ru: {
    eyebrow: 'Выбери свой темп', title: 'Два пути. Ты', title2: 'выбираешь.',
    sub: 'Та же свобода. Та же защита. Ты решаешь, как далеко идти.',
    part: { tag: 'Частично', hours: '2–4 ч / день', best: 'Если у тебя работа, учёба или дети.', perk1: 'Только вечера, выходные свободны', perk2: 'Первая выплата за 72ч', perk3: '$2k–$6k / мес', cta: 'Выбрать частично' },
    full: { tag: 'Полный день', hours: '6–8 ч / день', best: 'Если хочешь режим империи.', perk1: 'Менеджер + контент-команда', perk2: 'Первая выплата за 48ч', perk3: '$10k–$50k / мес', cta: 'Выбрать полный день', badge: 'Топ-модели' },
  },
};

const DualPathChoice = ({ language = 'en', onChoose }) => {
  const t = content[language] || content.en;
  const [picked, setPicked] = useState(null);
  const choose = (val) => {
    setPicked(val);
    onChoose?.(val);
  };

  return (
    <section data-testid="dual-path-choice" className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(600px_300px_at_20%_10%,rgba(236,72,153,0.10),transparent_70%),radial-gradient(700px_400px_at_90%_80%,rgba(20,184,166,0.10),transparent_70%)] pointer-events-none" />
      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-400/30 text-pink-300 text-xs font-bold uppercase tracking-widest">
            {t.eyebrow}
          </div>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold">
            {t.title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-teal-400">{t.title2}</span>
          </h2>
          <p className="mt-3 text-lg text-gray-300 max-w-2xl mx-auto">{t.sub}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <button
            data-testid="dpc-part"
            onClick={() => choose('part')}
            className={`group text-left rounded-3xl p-8 border transition-all ${picked === 'part' ? 'bg-gradient-to-br from-pink-500/15 to-transparent border-pink-400 shadow-[0_0_0_1px_rgba(236,72,153,0.4)]' : 'bg-zinc-950/50 border-zinc-800 hover:border-pink-400/50'}`}
          >
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/15 border border-pink-400/30 text-pink-300 text-xs font-bold uppercase tracking-widest">
                <Clock className="w-3.5 h-3.5" /> {t.part.tag}
              </div>
              <div className="text-sm text-zinc-400">{t.part.hours}</div>
            </div>
            <p className="mt-4 text-zinc-300">{t.part.best}</p>
            <ul className="mt-6 space-y-2 text-sm text-zinc-200">
              <li className="flex items-start gap-2"><span className="mt-1 w-1.5 h-1.5 rounded-full bg-pink-400 shrink-0" /> {t.part.perk1}</li>
              <li className="flex items-start gap-2"><span className="mt-1 w-1.5 h-1.5 rounded-full bg-pink-400 shrink-0" /> {t.part.perk2}</li>
              <li className="flex items-start gap-2"><span className="mt-1 w-1.5 h-1.5 rounded-full bg-pink-400 shrink-0" /> {t.part.perk3}</li>
            </ul>
            <div className="mt-7 inline-flex items-center gap-2 text-pink-300 font-semibold group-hover:gap-3 transition-all">
              {t.part.cta} <ArrowRight className="w-4 h-4" />
            </div>
          </button>

          <button
            data-testid="dpc-full"
            onClick={() => choose('full')}
            className={`group relative text-left rounded-3xl p-8 border transition-all ${picked === 'full' ? 'bg-gradient-to-br from-teal-500/15 to-transparent border-teal-400 shadow-[0_0_0_1px_rgba(20,184,166,0.4)]' : 'bg-zinc-950/50 border-zinc-800 hover:border-teal-400/50'}`}
          >
            <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-gradient-to-r from-pink-500 to-teal-400 text-black text-[10px] font-extrabold uppercase tracking-widest shadow">
              {t.full.badge}
            </div>
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/15 border border-teal-400/30 text-teal-300 text-xs font-bold uppercase tracking-widest">
                <Crown className="w-3.5 h-3.5" /> {t.full.tag}
              </div>
              <div className="text-sm text-zinc-400">{t.full.hours}</div>
            </div>
            <p className="mt-4 text-zinc-300">{t.full.best}</p>
            <ul className="mt-6 space-y-2 text-sm text-zinc-200">
              <li className="flex items-start gap-2"><span className="mt-1 w-1.5 h-1.5 rounded-full bg-teal-400 shrink-0" /> {t.full.perk1}</li>
              <li className="flex items-start gap-2"><span className="mt-1 w-1.5 h-1.5 rounded-full bg-teal-400 shrink-0" /> {t.full.perk2}</li>
              <li className="flex items-start gap-2"><span className="mt-1 w-1.5 h-1.5 rounded-full bg-teal-400 shrink-0" /> {t.full.perk3}</li>
            </ul>
            <div className="mt-7 inline-flex items-center gap-2 text-teal-300 font-semibold group-hover:gap-3 transition-all">
              {t.full.cta} <ArrowRight className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default DualPathChoice;
