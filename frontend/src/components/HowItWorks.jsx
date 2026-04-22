import React from 'react';
import { FileText, Camera, Rocket, DollarSign, ArrowRight } from 'lucide-react';

const content = {
  en: {
    eyebrow: 'From application to first payout in <72h',
    title: 'How it',
    title2: 'works',
    sub: 'No gatekeepers. No waiting. Four steps and you\'re earning.',
    steps: [
      { title: 'Apply', desc: '5-min funnel. 18+, English, a few photos. That\'s it.' },
      { title: 'Verify', desc: 'We review in minutes. Telegram or WhatsApp ping when approved.' },
      { title: 'Launch', desc: 'Your dedicated manager sets up your streams, profiles, and schedule.' },
      { title: 'Earn', desc: 'First payout in 72h. 85% of all earnings — always.' },
    ],
    cta: 'Start step 1 →',
  },
  es: {
    eyebrow: 'De la solicitud al primer pago en <72h',
    title: 'Cómo', title2: 'funciona',
    sub: 'Sin filtros. Sin esperas. Cuatro pasos y estás ganando.',
    steps: [
      { title: 'Solicitar', desc: 'Embudo de 5 min. 18+, inglés básico, algunas fotos. Ya está.' },
      { title: 'Verificar', desc: 'Revisamos en minutos. Te avisamos por Telegram o WhatsApp.' },
      { title: 'Lanzar', desc: 'Tu manager configura streams, perfiles y horarios.' },
      { title: 'Ganar', desc: 'Primer pago en 72h. 85% de todo lo ganado — siempre.' },
    ],
    cta: 'Empezar →',
  },
  ru: {
    eyebrow: 'От заявки до первой выплаты — <72ч',
    title: 'Как это', title2: 'работает',
    sub: 'Без преград. Без ожидания. Четыре шага — и ты зарабатываешь.',
    steps: [
      { title: 'Заявка', desc: '5 минут. 18+, базовый английский, несколько фото. Всё.' },
      { title: 'Проверка', desc: 'Проверяем за минуты. Telegram или WhatsApp — сразу.' },
      { title: 'Запуск', desc: 'Менеджер настраивает стримы, профили и расписание.' },
      { title: 'Доход', desc: 'Первая выплата за 72ч. 85% всего — всегда.' },
    ],
    cta: 'Шаг 1 →',
  },
};

const ICONS = [FileText, Camera, Rocket, DollarSign];

const HowItWorks = ({ language = 'en', scrollToForm }) => {
  const t = content[language] || content.en;
  return (
    <section data-testid="how-it-works" className="py-24 px-6 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute top-10 right-10 w-[420px] h-[420px] rounded-full blur-3xl bg-teal-500/10" />
      </div>
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-400/30 text-teal-300 text-xs font-bold uppercase tracking-widest">
            {t.eyebrow}
          </div>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold">
            {t.title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-teal-400">{t.title2}</span>
          </h2>
          <p className="mt-3 text-lg text-gray-300 max-w-2xl mx-auto">{t.sub}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-0 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-14 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-pink-500/40 to-transparent" />
          {t.steps.map((s, i) => {
            const IconC = ICONS[i];
            return (
              <div key={i} data-testid={`hiw-step-${i}`} className="relative text-center px-6 pb-8">
                <div className="relative mx-auto mb-6 w-12 h-12 rounded-full bg-zinc-950 border border-pink-400/40 flex items-center justify-center shadow-[0_0_0_6px_rgba(0,0,0,1)]">
                  <IconC className="w-5 h-5 text-pink-300" />
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-br from-pink-500 to-teal-400 text-black text-xs font-extrabold flex items-center justify-center">
                    {i + 1}
                  </div>
                </div>
                <div className="text-xl font-bold mb-1.5">{s.title}</div>
                <p className="text-sm text-zinc-400 leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <button
            data-testid="hiw-cta"
            onClick={scrollToForm}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-teal-400 text-black font-bold hover:scale-[1.02] transition-transform"
          >
            {t.cta} <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
