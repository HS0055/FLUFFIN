import React, { useState } from 'react';
import { Heart, MessageCircle, Bookmark, Send, MoreHorizontal, Play, Check } from 'lucide-react';

const content = {
  en: {
    eyebrow: 'Straight from the DMs',
    title: 'Real girls.',
    title2: 'Real receipts.',
    subtitle: 'No stock photos. No scripts. Just screenshots, voice notes, and payouts our models actually post.',
    pov_eyebrow: 'Raw POV — no filters',
    pov: [
      { title: 'Day 1 working from home', meta: '@lena.bcn · Barcelona', tag: 'Day 1', likes: '1,243' },
      { title: 'How I made my first $300', meta: '@miamia · Miami', tag: 'First $300', likes: '4,812' },
      { title: 'My morning routine', meta: '@anna.p · Prague', tag: 'Routine', likes: '967' },
    ],
    posts: [
      { name: 'jessica.m', loc: 'Los Angeles', caption: "okay I wasn't expecting this 😭 rent paid + $200 left over from 3 days of chatting?? fluffin you changed my life ❤️", likes: '2,134', time: '2d', badge: 'First payout' },
      { name: 'sophiaaa', loc: 'Madrid',     caption: 'quit my corporate job last month. literally working from my bed with a face mask on 🫶', likes: '5,670', time: '1w', badge: 'Month 3' },
      { name: 'emma.kx',  loc: 'Prague',     caption: 'first time I felt in control. my rules. my hours. my money 💰', likes: '3,421', time: '4d', badge: 'Month 6' },
    ],
    receipts_title: 'Actual receipts',
    receipt_lines: [
      { who: 'Tip from Daniel', amt: '+$79.99', time: 'just now' },
      { who: 'Private chat · 12m', amt: '+$48.00', time: '4m ago' },
      { who: 'OnlyFans payout', amt: '+$1,240.50', time: '1h ago' },
      { who: 'Cam tip jar', amt: '+$210.00', time: '3h ago' },
      { who: 'Monthly sub · Alex', amt: '+$19.99', time: 'yesterday' },
    ],
  },
  es: {
    eyebrow: 'Directo de los DMs', title: 'Chicas reales.', title2: 'Recibos reales.',
    subtitle: 'Sin stock. Sin guiones. Capturas, notas de voz y pagos reales de nuestras modelos.',
    pov_eyebrow: 'POV real — sin filtros',
    pov: [
      { title: 'Día 1 desde casa', meta: '@lena.bcn · Barcelona', tag: 'Día 1', likes: '1,243' },
      { title: 'Mis primeros $300', meta: '@miamia · Miami', tag: 'Primer $300', likes: '4,812' },
      { title: 'Mi rutina matutina', meta: '@anna.p · Praga', tag: 'Rutina', likes: '967' },
    ],
    posts: [
      { name: 'jessica.m', loc: 'Los Angeles', caption: 'no me esperaba esto 😭 renta pagada + $200 sobrando en 3 días. gracias fluffin ❤️', likes: '2,134', time: '2d', badge: 'Primer pago' },
      { name: 'sophiaaa', loc: 'Madrid',     caption: 'renuncié a mi trabajo el mes pasado. trabajando desde la cama con mascarilla 🫶', likes: '5,670', time: '1sem', badge: 'Mes 3' },
      { name: 'emma.kx',  loc: 'Praga',       caption: 'primera vez que me sentí en control. mis reglas. mi tiempo. mi dinero 💰', likes: '3,421', time: '4d', badge: 'Mes 6' },
    ],
    receipts_title: 'Recibos reales',
    receipt_lines: [
      { who: 'Propina de Daniel', amt: '+$79.99', time: 'ahora' },
      { who: 'Chat privado · 12m', amt: '+$48.00', time: 'hace 4m' },
      { who: 'Pago OnlyFans', amt: '+$1,240.50', time: 'hace 1h' },
      { who: 'Propinas cam', amt: '+$210.00', time: 'hace 3h' },
      { who: 'Suscripción · Alex', amt: '+$19.99', time: 'ayer' },
    ],
  },
  ru: {
    eyebrow: 'Прямо из DM', title: 'Реальные девушки.', title2: 'Реальные чеки.',
    subtitle: 'Никаких стоков. Никаких сценариев. Скрины, голосовые и выплаты, которые модели реально публикуют.',
    pov_eyebrow: 'POV — без фильтров',
    pov: [
      { title: 'День 1 дома', meta: '@lena.bcn · Барселона', tag: 'День 1', likes: '1 243' },
      { title: 'Мои первые $300', meta: '@miamia · Майами', tag: 'Первые $300', likes: '4 812' },
      { title: 'Моё утро', meta: '@anna.p · Прага', tag: 'Рутина', likes: '967' },
    ],
    posts: [
      { name: 'jessica.m', loc: 'Лос-Анджелес', caption: 'не ожидала такого 😭 аренду закрыла + $200 сверху за 3 дня. спасибо fluffin ❤️', likes: '2 134', time: '2д', badge: 'Первая выплата' },
      { name: 'sophiaaa', loc: 'Мадрид',        caption: 'ушла с работы в прошлом месяце. работаю из кровати в маске для лица 🫶', likes: '5 670', time: '1нед', badge: 'Месяц 3' },
      { name: 'emma.kx',  loc: 'Прага',          caption: 'впервые чувствую, что всё под контролем. мои правила. мои часы. мои деньги 💰', likes: '3 421', time: '4д', badge: 'Месяц 6' },
    ],
    receipts_title: 'Реальные чеки',
    receipt_lines: [
      { who: 'Чаевые от Дэниела', amt: '+$79.99', time: 'только что' },
      { who: 'Приват · 12м', amt: '+$48.00', time: '4м назад' },
      { who: 'Выплата OnlyFans', amt: '+$1 240.50', time: '1ч назад' },
      { who: 'Чаевые на камере', amt: '+$210.00', time: '3ч назад' },
      { who: 'Подписка · Alex', amt: '+$19.99', time: 'вчера' },
    ],
  },
};

// UGC stock image set — Unsplash (swap to real uploads later)
const UGC_IMAGES = [
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1502323777036-f29e3972d82f?w=800&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=800&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=800&auto=format&fit=crop&q=60',
];

const TestimonialsSection = ({ language = 'en' }) => {
  const t = content[language] || content.en;
  const [open, setOpen] = useState(null);

  return (
    <section data-testid="testimonials-section" className="py-24 px-6 relative overflow-hidden">
      {/* Noise + glow bg */}
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute top-10 -left-20 w-[420px] h-[420px] rounded-full blur-3xl bg-pink-500/10" />
        <div className="absolute bottom-10 -right-20 w-[520px] h-[520px] rounded-full blur-3xl bg-teal-500/10" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-400/30 text-pink-300 text-xs font-bold uppercase tracking-widest">
            {t.eyebrow}
          </div>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold">
            {t.title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-teal-400">{t.title2}</span>
          </h2>
          <p className="mt-3 text-lg text-gray-300 max-w-2xl mx-auto">{t.subtitle}</p>
        </div>

        {/* Raw POV phone-style cards */}
        <div className="mb-16" data-testid="pov-video-row">
          <div className="text-xs uppercase tracking-[0.25em] text-teal-300 mb-4 text-center">{t.pov_eyebrow}</div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {t.pov.map((it, i) => (
              <button
                key={i}
                data-testid={`pov-video-${i}`}
                onClick={() => setOpen(i)}
                className="group relative aspect-[9/16] rounded-2xl overflow-hidden border border-zinc-800 hover:border-teal-400/60 transition-all"
                style={{ transform: `rotate(${i === 1 ? 0 : i === 0 ? -1.5 : 1.5}deg)` }}
              >
                <img src={UGC_IMAGES[i]} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-sm text-[10px] uppercase tracking-widest text-pink-300 border border-pink-400/30">{it.tag}</div>
                <div className="absolute top-3 right-3 text-[10px] font-semibold bg-black/50 text-white px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Heart className="w-3 h-3 fill-red-500 text-red-500" /> {it.likes}
                </div>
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
        </div>

        {/* Instagram-style UGC post cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {t.posts.map((p, i) => (
            <div
              key={i}
              data-testid={`ugc-post-${i}`}
              className="relative rounded-2xl overflow-hidden bg-zinc-950/80 border border-zinc-800 shadow-xl"
              style={{ transform: `rotate(${i === 1 ? 0 : i === 0 ? -0.8 : 0.8}deg)` }}
            >
              {/* post header */}
              <div className="flex items-center gap-2 px-4 py-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-500 via-orange-400 to-purple-500 p-[2px]">
                  <img src={UGC_IMAGES[i + 3]} alt="" className="w-full h-full object-cover rounded-full border-2 border-zinc-950" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold">{p.name} <span className="inline-block text-[10px] text-teal-400 bg-teal-500/10 border border-teal-400/30 rounded-full px-1.5 ml-1 align-middle"><Check className="w-2.5 h-2.5 inline" /> {p.badge}</span></div>
                  <div className="text-xs text-zinc-500">{p.loc}</div>
                </div>
                <MoreHorizontal className="w-4 h-4 text-zinc-500" />
              </div>
              {/* image */}
              <div className="relative aspect-square bg-black">
                <img src={UGC_IMAGES[i + 3]} alt="" className="w-full h-full object-cover" />
                {/* grain overlay */}
                <div className="absolute inset-0 opacity-[0.12] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><filter id=%22n%22><feTurbulence baseFrequency=%220.9%22/></filter><rect width=%22200%22 height=%22200%22 filter=%22url(%23n)%22 opacity=%220.5%22/></svg>")' }} />
              </div>
              {/* actions */}
              <div className="px-4 py-3">
                <div className="flex items-center gap-3 mb-2 text-zinc-200">
                  <Heart className="w-5 h-5 fill-red-500 text-red-500" />
                  <MessageCircle className="w-5 h-5" />
                  <Send className="w-5 h-5" />
                  <Bookmark className="w-5 h-5 ml-auto" />
                </div>
                <div className="text-sm font-semibold">{p.likes} likes</div>
                <p className="text-sm text-zinc-300 mt-1"><span className="font-semibold">{p.name}</span> {p.caption}</p>
                <div className="mt-2 text-[11px] uppercase tracking-widest text-zinc-500">{p.time}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Payout ticker — fake Apple Pay / push notification style */}
        <div className="mt-14 max-w-md mx-auto">
          <div className="text-xs uppercase tracking-[0.25em] text-teal-300 text-center mb-3">{t.receipts_title}</div>
          <div className="space-y-2">
            {t.receipt_lines.map((r, i) => (
              <div key={i} data-testid={`receipt-${i}`} className="flex items-center gap-3 bg-zinc-900/80 backdrop-blur border border-zinc-800 rounded-2xl px-4 py-3 animate-[float-y_4s_ease-in-out_infinite]" style={{ animationDelay: `${i * 0.2}s` }}>
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-pink-500 to-teal-400 flex items-center justify-center font-bold text-black text-sm">$</div>
                <div className="flex-1">
                  <div className="text-sm font-semibold">{r.who}</div>
                  <div className="text-[11px] text-zinc-500">{r.time}</div>
                </div>
                <div className="font-bold text-green-400">{r.amt}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Video placeholder modal */}
      {open !== null && (
        <div role="dialog" data-testid="pov-video-modal" className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-6" onClick={() => setOpen(null)}>
          <div className="relative w-full max-w-sm aspect-[9/16] rounded-3xl overflow-hidden border border-zinc-800 bg-black" onClick={(e) => e.stopPropagation()}>
            <img src={UGC_IMAGES[open]} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex items-end p-5">
              <div>
                <div className="text-xs uppercase tracking-widest text-pink-300 mb-1">{t.pov[open].tag}</div>
                <div className="text-lg font-bold">{t.pov[open].title}</div>
                <div className="text-xs text-zinc-400">{t.pov[open].meta}</div>
                <div className="mt-3 text-[11px] text-zinc-500">Video coming soon — tap anywhere to close</div>
              </div>
            </div>
            <button onClick={() => setOpen(null)} data-testid="pov-video-close" className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/70 border border-zinc-700 text-white flex items-center justify-center">×</button>
          </div>
        </div>
      )}
    </section>
  );
};

export default TestimonialsSection;
