import React, { useState } from 'react';
import { Card } from './ui/card';
import { DollarSign, TrendingUp, Check, Play } from 'lucide-react';

const TestimonialsSection = ({ language }) => {
  const content = {
    en: {
      title: 'Real Earnings, Real Freedom',
      subtitle: 'See what our models are actually making',
      proof: 'Payment Proof',
      verified: 'Verified Model',
      daily: 'Daily Earnings',
      monthly: 'Monthly Average',
      quote1: 'I went from struggling to pay rent to buying my dream car in 6 months. Fluffin changed everything.',
      quote2: 'The freedom to work from anywhere while making more than my old corporate job? Life-changing.',
      quote3: 'I never thought I could make this much while being my own boss. Best decision ever.'
    },
    es: {
      title: 'Ganancias Reales, Libertad Real',
      subtitle: 'Mira lo que nuestras modelos están ganando',
      proof: 'Comprobante de Pago',
      verified: 'Modelo Verificada',
      daily: 'Ganancias Diarias',
      monthly: 'Promedio Mensual',
      quote1: 'Pasé de luchar para pagar el alquiler a comprar el auto de mis sueños en 6 meses. Fluffin lo cambió todo.',
      quote2: '¿La libertad de trabajar desde cualquier lugar mientras gano más que mi antiguo trabajo corporativo? Cambió mi vida.',
      quote3: 'Nunca pensé que podría ganar tanto siendo mi propia jefa. La mejor decisión.'
    },
    ru: {
      title: 'Реальные Доходы, Реальная Свобода',
      subtitle: 'Посмотрите, что на самом деле зарабатывают наши модели',
      proof: 'Доказательство Оплаты',
      verified: 'Проверенная Модель',
      daily: 'Дневной Доход',
      monthly: 'Средний Месячный',
      quote1: 'Я прошла путь от борьбы с оплатой аренды до покупки машины мечты за 6 месяцев. Fluffin изменил всё.',
      quote2: 'Свобода работать откуда угодно, зарабатывая больше, чем на корпоративной работе? Это изменило жизнь.',
      quote3: 'Никогда не думала, что смогу столько зарабатывать, будучи сама себе боссом. Лучшее решение.'
    }
  };

  const t = content[language] || content.en;

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-transparent via-teal-500/5 to-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-teal-400">
              {t.title}
            </span>
          </h2>
          <p className="text-xl text-gray-300">{t.subtitle}</p>
        </div>

        {/* Raw POV Video Testimonials (phone-style, vertical) */}
        <PovVideoRow language={language} />

        {/* Earnings Proof Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Card 1 - Screenshot from image.png */}
          <Card className="p-6 bg-gradient-to-br from-teal-500/10 to-pink-500/5 border-teal-500/30 hover:scale-105 transition-transform duration-300">
            <div className="mb-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-teal-400 font-semibold flex items-center gap-1">
                  <Check className="w-4 h-4" /> {t.verified}
                </span>
                <span className="text-xs text-gray-500">{t.proof}</span>
              </div>
              <img 
                src="https://customer-assets.emergentagent.com/job_fluffin-cam/artifacts/llt30zk3_image.png"
                alt="Earnings proof"
                className="w-full h-48 object-cover rounded-lg mb-4 border border-teal-500/20"
              />
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-teal-500/10 rounded-lg">
                <span className="text-sm text-gray-400">{t.daily}</span>
                <span className="text-xl font-bold text-teal-400">$520+</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-pink-500/10 rounded-lg">
                <span className="text-sm text-gray-400">{t.monthly}</span>
                <span className="text-xl font-bold text-pink-400">$15,600+</span>
              </div>
            </div>
          </Card>

          {/* Card 2 - Payment proof */}
          <Card className="p-6 bg-gradient-to-br from-pink-500/10 to-teal-500/5 border-pink-500/30 hover:scale-105 transition-transform duration-300">
            <div className="mb-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-pink-400 font-semibold flex items-center gap-1">
                  <Check className="w-4 h-4" /> {t.verified}
                </span>
                <span className="text-xs text-gray-500">{t.proof}</span>
              </div>
              <img 
                src="https://customer-assets.emergentagent.com/job_fluffin-cam/artifacts/t6f215vz_IMG_4618.jpeg"
                alt="Payment proof"
                className="w-full h-48 object-cover rounded-lg mb-4 border border-pink-500/20"
              />
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-pink-500/10 rounded-lg">
                <span className="text-sm text-gray-400">Single Payment</span>
                <span className="text-xl font-bold text-pink-400">$79.99</span>
              </div>
              <p className="text-xs text-gray-500 text-center mt-2">Multiple daily payments like this add up fast!</p>
            </div>
          </Card>

          {/* Card 3 - More earnings */}
          <Card className="p-6 bg-gradient-to-br from-teal-500/10 to-pink-500/5 border-teal-500/30 hover:scale-105 transition-transform duration-300">
            <div className="mb-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-teal-400 font-semibold flex items-center gap-1">
                  <Check className="w-4 h-4" /> {t.verified}
                </span>
                <span className="text-xs text-gray-500">{t.proof}</span>
              </div>
              <img 
                src="https://customer-assets.emergentagent.com/job_fluffin-cam/artifacts/rdl1v4yc_IMG_4615.jpeg"
                alt="More earnings"
                className="w-full h-48 object-cover rounded-lg mb-4 border border-teal-500/20"
              />
            </div>
            <div className="p-4 bg-gradient-to-br from-teal-500/20 to-pink-500/20 rounded-lg text-center">
              <TrendingUp className="w-8 h-8 text-teal-400 mx-auto mb-2" />
              <p className="text-sm text-gray-300">Consistent growth every week</p>
              <p className="text-xs text-gray-500 mt-2">Our models see 2-3x income increase in first 3 months</p>
            </div>
          </Card>
        </div>

        {/* Testimonial Quotes */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6 bg-black/50 border-pink-500/20">
            <p className="text-gray-300 italic mb-4">{t.quote1}</p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500/30 to-teal-500/30 rounded-full flex items-center justify-center">
                <span className="text-2xl">👩</span>
              </div>
              <div>
                <p className="font-semibold">Jessica M.</p>
                <p className="text-xs text-gray-500">Model since 2023</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-black/50 border-teal-500/20">
            <p className="text-gray-300 italic mb-4">{t.quote2}</p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-500/30 to-pink-500/30 rounded-full flex items-center justify-center">
                <span className="text-2xl">👩</span>
              </div>
              <div>
                <p className="font-semibold">Sophia R.</p>
                <p className="text-xs text-gray-500">Model since 2024</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-black/50 border-pink-500/20">
            <p className="text-gray-300 italic mb-4">{t.quote3}</p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500/30 to-teal-500/30 rounded-full flex items-center justify-center">
                <span className="text-2xl">👩</span>
              </div>
              <div>
                <p className="font-semibold">Emma K.</p>
                <p className="text-xs text-gray-500">Model since 2023</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

const POV_COPY = {
  en: { eyebrow: 'Raw POV — no filters', items: [
    { title: 'Day 1 working from home', meta: 'Lena, Barcelona', tag: 'Day 1' },
    { title: 'How I made my first $300', meta: 'Mia, Miami', tag: 'First $300' },
    { title: 'My morning routine', meta: 'Anna, Prague', tag: 'Routine' },
  ]},
  es: { eyebrow: 'POV real — sin filtros', items: [
    { title: 'Día 1 trabajando desde casa', meta: 'Lena, Barcelona', tag: 'Día 1' },
    { title: 'Cómo hice mis primeros $300', meta: 'Mía, Miami', tag: 'Primer $300' },
    { title: 'Mi rutina matutina', meta: 'Anna, Praga', tag: 'Rutina' },
  ]},
  ru: { eyebrow: 'POV — без фильтров', items: [
    { title: 'День 1 дома', meta: 'Лена, Барселона', tag: 'День 1' },
    { title: 'Как я заработала первые $300', meta: 'Миа, Майами', tag: 'Первые $300' },
    { title: 'Моё утро', meta: 'Анна, Прага', tag: 'Рутина' },
  ]},
};

const POV_IMAGES = [
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=600&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&auto=format&fit=crop&q=60',
];

function PovVideoRow({ language = 'en' }) {
  const [open, setOpen] = useState(null);
  const t = POV_COPY[language] || POV_COPY.en;
  return (
    <div className="mb-16" data-testid="pov-video-row">
      <div className="text-xs uppercase tracking-[0.25em] text-teal-300 mb-4 text-center">{t.eyebrow}</div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
        {t.items.map((it, i) => (
          <button
            key={i}
            data-testid={`pov-video-${i}`}
            onClick={() => setOpen(i)}
            className="group relative aspect-[9/16] rounded-2xl overflow-hidden border border-zinc-800 hover:border-teal-400/60 transition-all"
          >
            <img src={POV_IMAGES[i]} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
            <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-sm text-[10px] uppercase tracking-widest text-pink-300 border border-pink-400/30">{it.tag}</div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-white/90 text-black flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="w-6 h-6 ml-1" />
              </div>
            </div>
            <div className="absolute bottom-3 left-3 right-3 text-left">
              <div className="text-sm font-bold leading-tight text-white">{it.title}</div>
              <div className="text-[11px] text-zinc-300">{it.meta}</div>
            </div>
          </button>
        ))}
      </div>

      {open !== null && (
        <div role="dialog" data-testid="pov-video-modal" className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-6" onClick={() => setOpen(null)}>
          <div className="relative w-full max-w-sm aspect-[9/16] rounded-3xl overflow-hidden border border-zinc-800 bg-black" onClick={(e) => e.stopPropagation()}>
            <img src={POV_IMAGES[open]} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex items-end p-5">
              <div>
                <div className="text-xs uppercase tracking-widest text-pink-300 mb-1">{t.items[open].tag}</div>
                <div className="text-lg font-bold">{t.items[open].title}</div>
                <div className="text-xs text-zinc-400">{t.items[open].meta}</div>
                <div className="mt-3 text-[11px] text-zinc-500">Video coming soon — tap anywhere to close</div>
              </div>
            </div>
            <button onClick={() => setOpen(null)} data-testid="pov-video-close" className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/70 border border-zinc-700 text-white flex items-center justify-center">×</button>
          </div>
        </div>
      )}
    </div>
  );
}