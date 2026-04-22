import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Play, X, Clock, Sparkles } from 'lucide-react';

const content = {
  en: { cta: 'Watch 60-sec explainer', soon_title: 'The 60-sec story is almost ready', soon_sub: 'We\u2019re recording it in English, Spanish, and Russian so every girl hears it in her own voice. Drop your email in the form below — we\u2019ll send it to you first.', eta: 'Dropping this week', cta2: 'Apply anyway \u2192' },
  es: { cta: 'Ver explicación 60s', soon_title: 'La historia de 60 segundos ya casi est\u00e1', soon_sub: 'La grabamos en ingl\u00e9s, espa\u00f1ol y ruso para que cada chica la escuche en su idioma. Deja tu email abajo \u2014 te la enviamos primero.', eta: 'Esta semana', cta2: 'Solicitar ahora \u2192' },
  ru: { cta: 'Смотреть 60 сек', soon_title: '60-\u0441\u0435\u043a\u0443\u043d\u0434\u043d\u044b\u0439 \u0440\u043e\u043b\u0438\u043a \u043f\u043e\u0447\u0442\u0438 \u0433\u043e\u0442\u043e\u0432', soon_sub: '\u0417\u0430\u043f\u0438\u0441\u044b\u0432\u0430\u0435\u043c \u043d\u0430 EN/ES/RU, \u0447\u0442\u043e\u0431\u044b \u043a\u0430\u0436\u0434\u0430\u044f \u0443\u0441\u043b\u044b\u0448\u0430\u043b\u0430 \u043d\u0430 \u0441\u0432\u043e\u0451\u043c. \u041e\u0441\u0442\u0430\u0432\u044c email \u043d\u0438\u0436\u0435 \u2014 \u043e\u0442\u043f\u0440\u0430\u0432\u0438\u043c \u043f\u0435\u0440\u0432\u043e\u0439.', eta: '\u041d\u0430 \u044d\u0442\u043e\u0439 \u043d\u0435\u0434\u0435\u043b\u0435', cta2: '\u041f\u043e\u0434\u0430\u0442\u044c \u0437\u0430\u044f\u0432\u043a\u0443 \u2192' },
};

const isValidVideoUrl = (u) => typeof u === 'string' && /^https?:\/\//i.test(u.trim());

const VideoModalButton = ({ language = 'en', videoURL, onApply }) => {
  const [open, setOpen] = useState(false);
  const t = content[language] || content.en;
  const hasVideo = isValidVideoUrl(videoURL);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <button
        data-testid="video-modal-trigger"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-3 px-8 py-6 rounded-md text-lg font-semibold border-2 border-pink-400 text-pink-300 hover:bg-pink-400 hover:text-black transition-all duration-300 hover:scale-105"
      >
        <Play className="w-5 h-5" /> {t.cta}
      </button>
      {open && createPortal(
        <div data-testid="video-modal" className="fixed inset-0 z-[2147483647] bg-black backdrop-blur-xl flex items-center justify-center p-6" onClick={() => setOpen(false)}>
          <div
            className="relative w-full max-w-3xl rounded-3xl overflow-hidden border border-pink-500/30 shadow-[0_30px_80px_rgba(236,72,153,0.25)]"
            style={{ backgroundColor: '#09090b' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button data-testid="video-modal-close" onClick={() => setOpen(false)} className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/80 border border-zinc-700 hover:border-pink-400 text-white flex items-center justify-center transition-colors">
              <X className="w-5 h-5" />
            </button>

            {hasVideo ? (
              <video src={videoURL} controls autoPlay className="w-full aspect-video object-cover bg-black" />
            ) : (
              <div className="relative aspect-video w-full flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 via-black to-teal-500/20" />
                <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 30% 20%, rgba(236,72,153,0.4), transparent 40%), radial-gradient(circle at 70% 80%, rgba(20,184,166,0.3), transparent 45%)' }} />
                <div className="relative z-10 text-center px-8 max-w-lg">
                  <div className="mx-auto mb-5 w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                    <Sparkles className="w-7 h-7 text-pink-300" />
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/15 border border-teal-400/40 text-teal-300 text-[11px] font-bold uppercase tracking-[0.2em] mb-4">
                    <Clock className="w-3 h-3" /> {t.eta}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight mb-3">
                    {t.soon_title}
                  </h3>
                  <p className="text-sm md:text-base text-zinc-300 leading-relaxed">
                    {t.soon_sub}
                  </p>
                  <button
                    data-testid="video-modal-apply-cta"
                    onClick={() => { setOpen(false); onApply?.(); }}
                    className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black text-sm font-bold hover:scale-105 transition-transform"
                  >
                    {t.cta2}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>,
        document.body
      )}
    </>
  );
};

export default VideoModalButton;
