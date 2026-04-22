import React, { useState } from 'react';
import { Play, X } from 'lucide-react';

const content = {
  en: 'Watch 60-sec explainer',
  es: 'Ver explicación de 60s',
  ru: 'Смотреть 60 сек',
};

const VideoModalButton = ({ language = 'en', videoURL }) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        data-testid="video-modal-trigger"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-3 px-8 py-6 rounded-md text-lg font-semibold border-2 border-pink-400 text-pink-300 hover:bg-pink-400 hover:text-black transition-all duration-300 hover:scale-105"
      >
        <Play className="w-5 h-5" /> {content[language] || content.en}
      </button>
      {open && (
        <div data-testid="video-modal" className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-6" onClick={() => setOpen(false)}>
          <div className="relative w-full max-w-3xl aspect-video rounded-2xl overflow-hidden bg-black border border-zinc-800" onClick={(e) => e.stopPropagation()}>
            {videoURL ? (
              <video src={videoURL} controls autoPlay className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-zinc-400 gap-3">
                <Play className="w-12 h-12 text-pink-400" />
                <div className="text-lg font-semibold text-zinc-200">60-sec explainer coming soon</div>
                <div className="text-sm">We&rsquo;re producing a fresh one in each language. In the meantime, the journey below has everything.</div>
              </div>
            )}
            <button data-testid="video-modal-close" onClick={() => setOpen(false)} className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/70 border border-zinc-700 text-white flex items-center justify-center">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default VideoModalButton;
