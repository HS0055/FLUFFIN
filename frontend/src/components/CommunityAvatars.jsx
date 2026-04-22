import React from 'react';

// Stock UGC avatars (Unsplash) — replace with your own later.
const AVATARS = [
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=160&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=160&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=160&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1502323777036-f29e3972d82f?w=160&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=160&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=160&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=160&auto=format&fit=crop&q=60',
];

const content = {
  en: { label: "girls from 47 countries · you'd fit right in" },
  es: { label: 'chicas de 47 países · encajarías perfecto' },
  ru: { label: 'девушки из 47 стран · ты отлично впишешься' },
};

const CommunityAvatars = ({ language = 'en', compact = false }) => {
  const t = content[language] || content.en;
  return (
    <div data-testid="community-avatars" className={`flex items-center justify-center gap-3 ${compact ? '' : 'mt-6'}`}>
      <div className="flex -space-x-3">
        {AVATARS.slice(0, 7).map((src, i) => (
          <div
            key={i}
            className="w-9 h-9 rounded-full border-2 border-black bg-zinc-900 overflow-hidden shadow-xl"
            style={{ transform: `translateY(${i % 2 ? -2 : 0}px)` }}
          >
            <img src={src} alt="" className="w-full h-full object-cover" />
          </div>
        ))}
        <div className="w-9 h-9 rounded-full border-2 border-black bg-gradient-to-br from-pink-500 to-teal-400 flex items-center justify-center text-[10px] font-extrabold text-black shadow-xl">
          500+
        </div>
      </div>
      <div className="text-[11px] uppercase tracking-widest text-zinc-400 max-w-[200px] text-left leading-tight">
        {t.label}
      </div>
    </div>
  );
};

export default CommunityAvatars;

// Scrolling marquee strip of avatars — visual break between sections
export const AvatarsMarquee = () => {
  const items = [...AVATARS, ...AVATARS];
  return (
    <div data-testid="avatars-marquee" className="relative overflow-hidden py-6 border-y border-pink-500/10 bg-black/40">
      <div className="flex gap-4 animate-[marquee_30s_linear_infinite] whitespace-nowrap">
        {items.map((src, i) => (
          <div key={i} className="shrink-0 w-28 h-36 rounded-2xl overflow-hidden border border-zinc-800 shadow-lg">
            <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
          </div>
        ))}
      </div>
      {/* Side fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black to-transparent" />
    </div>
  );
};
