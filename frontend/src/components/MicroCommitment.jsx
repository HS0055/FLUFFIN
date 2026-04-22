import React, { useState } from 'react';
import { Check, ArrowDown } from 'lucide-react';

const content = {
  en: {
    title: 'Quick check — is this for you?',
    q: ['Are you 18 or older?', 'Do you want to earn from home?', 'Ready to try a 7-day run?'],
    yes: 'Yes', no: 'Not yet',
    done: "You're a match — let's go ↓",
  },
  es: {
    title: 'Chequeo rápido — ¿es para ti?',
    q: ['¿Tienes 18 años o más?', '¿Quieres ganar desde casa?', '¿Lista para probar 7 días?'],
    yes: 'Sí', no: 'Todavía no',
    done: 'Encajas — sigamos ↓',
  },
  ru: {
    title: 'Быстрая проверка — тебе это подходит?',
    q: ['Тебе 18 или больше?', 'Хочешь зарабатывать из дома?', 'Готова попробовать 7 дней?'],
    yes: 'Да', no: 'Пока нет',
    done: 'Ты подходишь — идём дальше ↓',
  },
};

const MicroCommitment = ({ language = 'en', scrollToForm }) => {
  const t = content[language] || content.en;
  const [answers, setAnswers] = useState([null, null, null]);

  const setAnswer = (i, v) => {
    const next = [...answers]; next[i] = v; setAnswers(next);
  };
  const allYes = answers.every((a) => a === true);

  return (
    <section data-testid="micro-commitment" className="py-16 px-6 relative">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h3 className="text-3xl md:text-4xl font-bold">{t.title}</h3>
        </div>
        <div className="grid grid-cols-1 gap-3">
          {t.q.map((q, i) => (
            <div key={i} data-testid={`mc-q-${i}`} className={`group flex items-center justify-between gap-4 p-4 rounded-2xl border transition-all duration-300 ${answers[i] === true ? 'bg-gradient-to-r from-teal-500/10 to-pink-500/5 border-teal-400/50' : 'bg-zinc-950/40 border-zinc-800'}`}>
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-all ${answers[i] === true ? 'bg-teal-400 text-black' : 'bg-zinc-900 text-zinc-400'}`}>
                  {answers[i] === true ? <Check className="w-4 h-4" /> : i + 1}
                </div>
                <div className="text-base md:text-lg">{q}</div>
              </div>
              <div className="flex gap-2">
                <button
                  data-testid={`mc-yes-${i}`}
                  onClick={() => setAnswer(i, true)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${answers[i] === true ? 'bg-gradient-to-r from-pink-500 to-teal-400 text-black' : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700'}`}
                >{t.yes}</button>
                <button
                  data-testid={`mc-no-${i}`}
                  onClick={() => setAnswer(i, false)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${answers[i] === false ? 'bg-zinc-800 text-zinc-300 border border-zinc-700' : 'bg-transparent hover:bg-zinc-900 text-zinc-500 border border-zinc-800'}`}
                >{t.no}</button>
              </div>
            </div>
          ))}
        </div>

        {allYes && (
          <div className="mt-6 text-center">
            <button
              data-testid="mc-done-cta"
              onClick={scrollToForm}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-teal-400 text-black font-bold animate-bounce"
            >
              {t.done} <ArrowDown className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default MicroCommitment;
