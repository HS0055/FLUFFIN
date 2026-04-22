import React, { useEffect, useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/checkbox';
import { ArrowRight, ArrowLeft, CheckCircle2, Sparkles, Shield, Zap, Send, MessageCircle, Loader2, Camera, X } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { api, formatApiError } from '../lib/api';

const content = {
  en: {
    eyebrow: '5-step quick application',
    title1: 'Are you the',
    title2: 'one in 500',
    subtitle: "Most girls we accept earn their first payout within 72 hours. Let's see if you're a fit.",
    step: 'Step',
    of: 'of',
    next: 'Continue',
    back: 'Back',
    submit: 'Claim my spot',
    submittingSuccess: 'You\'re in. We\'ll DM you within minutes on Telegram/WhatsApp.',
    checkAll: 'Please confirm all required points to continue',
    steps: ['The basics', 'Your lifestyle', 'About you', 'Contact', 'Camera verify'],

    s1_title: 'The non-negotiables',
    s1_sub: 'These keep our community safe and premium. Tick what\'s true for you.',
    s1_age: 'I am 18 years or older',
    s1_english: 'I can hold a basic English conversation',
    s1_webcam: 'I\'m open to live webcam sessions (we never force you on camera)',
    s1_of: 'I\'m open to building an OnlyFans presence',
    s1_brand: 'I want to build a long-term luxury brand — not just quick money',
    s1_boundaries: 'Your boundaries — our respect. Always.',

    s2_title: "The lifestyle you're stepping into",
    s2_sub: 'No pressure — just pick what fits. You keep control.',
    s2_hours: 'How many hours/day can you work?',
    s2_h1: '2–4h (part-time)',
    s2_h2: '4–6h (steady)',
    s2_h3: '6–8h (full-time empire mode)',
    s2_goal: 'Your 90-day goal',
    s2_g1: 'Pay off debt',
    s2_g2: 'Financial freedom',
    s2_g3: 'Luxury lifestyle',
    s2_g4: 'Buy a home / car',

    s3_title: 'Tell us about you',
    s3_name: 'First name',
    s3_age: 'Age',
    s3_location: 'City / Country',
    s3_socials: 'Instagram / Twitter (optional)',
    s3_message: 'Why do you want this?',
    s3_messagePh: "One or two lines — we read every application personally.",

    s4_title: 'How we reach you',
    s4_sub: 'We respond within minutes on Telegram or WhatsApp.',
    s4_email: 'Email',
    s4_contact: 'Best contact (Telegram @ or WhatsApp number)',
    s4_note: 'By submitting you confirm you are 18+ and agree to our privacy terms. We never share your info.',
    s5_title: 'Camera check — 3 quick photos',
    s5_sub: 'These are for us to verify you\'re real. No filters. No gallery uploads. Only your phone camera.',
    s5_cap1: 'Straight face',
    s5_cap2: 'Slight smile',
    s5_cap3: 'Side angle',
    s5_take: 'Take photo',
    s5_retake: 'Retake',
    s5_warn: 'Camera only — we block gallery uploads. Your photos stay private and are used only to verify you.',
    success_title: "You're in.",
    success_sub: 'Your application is on our desk. We reply within minutes on Telegram or WhatsApp.',
    success_tg: 'Open Telegram',
    success_wa: 'Open WhatsApp',
    success_reset: 'Submit another application',
  },
  es: {
    eyebrow: 'Solicitud rápida de 5 pasos',
    title1: '¿Eres la',
    title2: 'una entre 500?',
    subtitle: 'La mayoría de las chicas que aceptamos cobran su primer pago en 72h. Veamos si encajas.',
    step: 'Paso', of: 'de', next: 'Continuar', back: 'Atrás',
    submit: 'Reservar mi cupo',
    submittingSuccess: 'Lo lograste. Te escribimos en minutos por Telegram/WhatsApp.',
    checkAll: 'Marca todos los puntos requeridos para continuar',
    steps: ['Lo básico', 'Tu estilo', 'Sobre ti', 'Último paso'],
    s1_title: 'No negociable', s1_sub: 'Esto mantiene segura y premium nuestra comunidad.',
    s1_age: 'Tengo 18 años o más',
    s1_english: 'Puedo mantener una conversación básica en inglés',
    s1_webcam: 'Estoy abierta a sesiones en webcam (nunca te obligamos)',
    s1_of: 'Estoy abierta a construir una presencia en OnlyFans',
    s1_brand: 'Quiero construir una marca de lujo a largo plazo',
    s1_boundaries: 'Tus límites — nuestro respeto. Siempre.',
    s2_title: 'El estilo de vida que eliges', s2_sub: 'Sin presión — tú eliges.',
    s2_hours: '¿Cuántas horas/día puedes trabajar?',
    s2_h1: '2–4h (parcial)', s2_h2: '4–6h (constante)', s2_h3: '6–8h (imperio)',
    s2_goal: 'Meta a 90 días',
    s2_g1: 'Pagar deudas', s2_g2: 'Libertad financiera', s2_g3: 'Estilo de vida de lujo', s2_g4: 'Comprar casa/auto',
    s3_title: 'Cuéntanos sobre ti', s3_name: 'Nombre', s3_age: 'Edad', s3_location: 'Ciudad / País',
    s3_socials: 'Instagram / Twitter (opcional)', s3_message: '¿Por qué lo quieres?',
    s3_messagePh: 'Una o dos líneas — leemos cada solicitud.',
    s4_title: 'Cómo contactarte', s4_sub: 'Respondemos en minutos por Telegram o WhatsApp.',
    s4_email: 'Correo', s4_contact: 'Mejor contacto (Telegram @ o WhatsApp)',
    s4_note: 'Al enviar confirmas que eres 18+ y aceptas nuestra privacidad.',
    s5_title: 'Cámara — 3 fotos rápidas',
    s5_sub: 'Son para verificar que eres real. Sin filtros. Sin galería. Solo tu cámara.',
    s5_cap1: 'Cara neutral', s5_cap2: 'Sonrisa leve', s5_cap3: 'Perfil',
    s5_take: 'Tomar foto', s5_retake: 'Repetir',
    s5_warn: 'Solo cámara — bloqueamos la galería. Tus fotos son privadas y solo para verificación.',
    success_title: 'Lo lograste.',
    success_sub: 'Tu solicitud está en nuestra mesa. Respondemos en minutos por Telegram o WhatsApp.',
    success_tg: 'Abrir Telegram',
    success_wa: 'Abrir WhatsApp',
    success_reset: 'Enviar otra solicitud',
  },
  ru: {
    eyebrow: 'Быстрая заявка — 5 шагов',
    title1: 'Ты та самая',
    title2: 'одна из 500?',
    subtitle: 'Большинство девушек получают первую выплату за 72 часа. Давай проверим — твоё ли это.',
    step: 'Шаг', of: 'из', next: 'Далее', back: 'Назад',
    submit: 'Занять место',
    submittingSuccess: 'Ты внутри. Напишем в Telegram/WhatsApp через минуту.',
    checkAll: 'Подтверди все пункты, чтобы продолжить',
    steps: ['Основное', 'Твой ритм', 'О тебе', 'Последний шаг'],
    s1_title: 'Без компромиссов', s1_sub: 'Эти пункты защищают наше сообщество.',
    s1_age: 'Мне 18 лет или больше',
    s1_english: 'Я могу вести базовый разговор на английском',
    s1_webcam: 'Я открыта для вебкам-сессий (никогда не заставляем)',
    s1_of: 'Я открыта строить OnlyFans-присутствие',
    s1_brand: 'Хочу строить долгосрочный люкс-бренд',
    s1_boundaries: 'Твои границы — наше уважение. Всегда.',
    s2_title: 'Образ жизни, который ты выбираешь', s2_sub: 'Без давления — ты сама выбираешь.',
    s2_hours: 'Сколько часов/день можешь работать?',
    s2_h1: '2–4ч (частично)', s2_h2: '4–6ч (стабильно)', s2_h3: '6–8ч (полная империя)',
    s2_goal: 'Цель на 90 дней',
    s2_g1: 'Закрыть долги', s2_g2: 'Финансовая свобода', s2_g3: 'Роскошь', s2_g4: 'Квартира/авто',
    s3_title: 'Расскажи о себе', s3_name: 'Имя', s3_age: 'Возраст', s3_location: 'Город / Страна',
    s3_socials: 'Instagram / Twitter (опционально)', s3_message: 'Почему ты хочешь это?',
    s3_messagePh: 'Одна-две строки — мы читаем каждую заявку.',
    s4_title: 'Как с тобой связаться', s4_sub: 'Отвечаем за минуты в Telegram/WhatsApp.',
    s4_email: 'Email', s4_contact: 'Лучший контакт (Telegram @ или WhatsApp)',
    s4_note: 'Отправляя, подтверждаешь 18+ и наши условия приватности.',
    s5_title: 'Камера — 3 быстрых фото',
    s5_sub: 'Нужно, чтобы проверить, что ты реальная. Без фильтров. Без галереи. Только твоя камера.',
    s5_cap1: 'Нейтральное лицо', s5_cap2: 'Лёгкая улыбка', s5_cap3: 'В профиль',
    s5_take: 'Снять', s5_retake: 'Переснять',
    s5_warn: 'Только камера — галерея заблокирована. Фото остаются приватными и только для верификации.',
    success_title: 'Ты внутри.',
    success_sub: 'Твоя заявка у нас. Ответим за минуты в Telegram или WhatsApp.',
    success_tg: 'Открыть Telegram',
    success_wa: 'Открыть WhatsApp',
    success_reset: 'Отправить ещё одну',
  },
};

const TOTAL_STEPS = 5;

const MAX_PHOTO_BYTES = 3 * 1024 * 1024; // 3MB/photo

function readAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}

const QualificationFunnel = ({ language = 'en', initialHours = '' }) => {
  const { toast } = useToast();
  const t = content[language] || content.en;
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(null); // null or { telegram, whatsapp }
  const [data, setData] = useState({
    age_confirm: false, english_confirm: false, webcam_confirm: false, onlyfans_confirm: false, brand_confirm: false,
    hours: initialHours || '', goal: '',
    name: '', age: '', location: '', socials: '', message: '',
    email: '', contact: '',
    photos: [null, null, null],
  });

  useEffect(() => {
    if (initialHours) setData((d) => (d.hours ? d : { ...d, hours: initialHours }));
  }, [initialHours]);

  const set = (k, v) => setData((d) => ({ ...d, [k]: v }));

  const step1Valid = data.age_confirm && data.english_confirm && data.webcam_confirm && data.onlyfans_confirm && data.brand_confirm;
  const step2Valid = data.hours && data.goal;
  const step3Valid = data.name.trim() && data.age && data.location.trim() && data.message.trim();
  const step4Valid = /.+@.+\..+/.test(data.email) && data.contact.trim();
  const step5Valid = (data.photos || []).filter(Boolean).length >= 3;
  const canNext = { 1: step1Valid, 2: step2Valid, 3: step3Valid, 4: step4Valid, 5: step5Valid }[step];

  const onNext = () => {
    if (!canNext) { toast({ title: t.checkAll, description: '' }); return; }
    if (step < TOTAL_STEPS) setStep(step + 1);
  };
  const onBack = () => setStep(Math.max(1, step - 1));

  const onSubmit = async () => {
    if (!step5Valid) { toast({ title: t.checkAll }); return; }
    setSubmitting(true);
    try {
      const payload = { ...data, photos: (data.photos || []).filter(Boolean), language };
      await api.post('/applications', payload);
      // fetch admin contact for Instant Response buttons
      let contact = { telegram: '', whatsapp: '' };
      try {
        const { data: c } = await api.get('/public/contact');
        contact = c;
      } catch { /* ignore */ }
      setSubmitted(contact);
    } catch (e) {
      toast({ title: formatApiError(e.response?.data?.detail) || e.message });
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setSubmitted(null);
    setStep(1);
    setData({
      age_confirm: false, english_confirm: false, webcam_confirm: false, onlyfans_confirm: false, brand_confirm: false,
      hours: initialHours || '', goal: '',
      name: '', age: '', location: '', socials: '', message: '',
      email: '', contact: '',
      photos: [null, null, null],
    });
  };

  const setPhoto = async (idx, file) => {
    if (!file) return;
    if (file.size > MAX_PHOTO_BYTES) { toast({ title: 'Photo too large (max 3MB)' }); return; }
    const url = await readAsDataURL(file);
    setData((d) => { const p = [...(d.photos || [null, null, null])]; p[idx] = url; return { ...d, photos: p }; });
  };
  const removePhoto = (idx) => setData((d) => { const p = [...(d.photos || [null, null, null])]; p[idx] = null; return { ...d, photos: p }; });

  const progress = (step / TOTAL_STEPS) * 100;

  return (
    <section id="apply-form" data-testid="qualification-funnel" className="py-24 px-6 bg-gradient-to-b from-black via-pink-500/5 to-black relative">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-400/30 text-teal-300 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" /> {t.eyebrow}
          </div>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold">
            {t.title1} <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-teal-400">{t.title2}</span>
          </h2>
          <p className="mt-3 text-lg text-gray-300 max-w-2xl mx-auto">{t.subtitle}</p>
        </div>

        <div className="mb-6 flex items-center gap-3">
          <div className="text-xs uppercase tracking-widest text-zinc-400 shrink-0">{t.step} {step} {t.of} {TOTAL_STEPS}</div>
          <div className="flex-1 h-1.5 bg-zinc-900 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-pink-500 to-teal-400 transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
          <div className="text-xs text-zinc-400 shrink-0 hidden sm:block">{t.steps[step - 1]}</div>
        </div>

        <div className="bg-gradient-to-br from-pink-500/10 to-teal-500/10 backdrop-blur-xl rounded-3xl border border-pink-500/20 p-6 md:p-10">
          {submitted ? (
            <div className="text-center py-6" data-testid="qf-success">
              <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-pink-500 to-teal-400 flex items-center justify-center mb-5 shadow-2xl shadow-pink-500/30">
                <CheckCircle2 className="w-10 h-10 text-black" />
              </div>
              <h3 className="text-3xl font-bold mb-2">{t.success_title}</h3>
              <p className="text-zinc-300 max-w-md mx-auto mb-8">{t.success_sub}</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-lg mx-auto">
                {submitted.telegram ? (
                  <a
                    data-testid="qf-open-telegram"
                    href={`https://t.me/${String(submitted.telegram).replace(/^@/, '')}`}
                    target="_blank" rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#229ED9] hover:bg-[#1b8ec4] text-white font-semibold transition-all hover:scale-[1.02]"
                  >
                    <Send className="w-4 h-4" /> {t.success_tg}
                  </a>
                ) : null}
                {submitted.whatsapp ? (
                  <a
                    data-testid="qf-open-whatsapp"
                    href={`https://wa.me/${String(submitted.whatsapp).replace(/[^0-9]/g, '')}`}
                    target="_blank" rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe57] text-black font-semibold transition-all hover:scale-[1.02]"
                  >
                    <MessageCircle className="w-4 h-4" /> {t.success_wa}
                  </a>
                ) : null}
              </div>
              <button onClick={reset} data-testid="qf-reset" className="mt-8 text-sm text-zinc-400 hover:text-teal-400 underline-offset-4 hover:underline">
                {t.success_reset}
              </button>
            </div>
          ) : (<>
          {step === 1 && (
            <div className="space-y-5" data-testid="qf-step-1">
              <div>
                <h3 className="text-2xl font-bold mb-1">{t.s1_title}</h3>
                <p className="text-gray-400">{t.s1_sub}</p>
              </div>
              {[
                ['age_confirm', t.s1_age],
                ['english_confirm', t.s1_english],
                ['webcam_confirm', t.s1_webcam],
                ['onlyfans_confirm', t.s1_of],
                ['brand_confirm', t.s1_brand],
              ].map(([k, label]) => (
                <label key={k} data-testid={`qf-check-${k}`} className="flex items-start gap-3 p-4 rounded-xl bg-black/40 border border-zinc-800 hover:border-teal-400/40 cursor-pointer transition-colors">
                  <Checkbox checked={data[k]} onCheckedChange={(v) => set(k, Boolean(v))} className="mt-0.5 border-zinc-600 data-[state=checked]:bg-teal-500 data-[state=checked]:border-teal-500" />
                  <span className="text-base text-zinc-100">{label}</span>
                </label>
              ))}
              <div className="flex items-center gap-2 text-xs text-teal-300/80 mt-2"><Shield className="w-4 h-4" /> {t.s1_boundaries}</div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6" data-testid="qf-step-2">
              <div>
                <h3 className="text-2xl font-bold mb-1">{t.s2_title}</h3>
                <p className="text-gray-400">{t.s2_sub}</p>
              </div>
              <div>
                <div className="text-sm uppercase tracking-widest text-zinc-400 mb-2">{t.s2_hours}</div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[['part', t.s2_h1], ['steady', t.s2_h2], ['full', t.s2_h3]].map(([val, label]) => (
                    <button key={val} type="button" onClick={() => set('hours', val)} data-testid={`qf-hours-${val}`}
                      className={`p-4 rounded-xl border text-left transition-all ${data.hours === val ? 'bg-gradient-to-br from-pink-500/20 to-teal-500/20 border-teal-400 text-white' : 'bg-black/40 border-zinc-800 text-zinc-300 hover:border-pink-400/50'}`}>
                      <div className="font-semibold">{label}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-sm uppercase tracking-widest text-zinc-400 mb-2">{t.s2_goal}</div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[['debt', t.s2_g1], ['freedom', t.s2_g2], ['luxury', t.s2_g3], ['home', t.s2_g4]].map(([val, label]) => (
                    <button key={val} type="button" onClick={() => set('goal', val)} data-testid={`qf-goal-${val}`}
                      className={`p-3 rounded-xl border text-sm text-center transition-all ${data.goal === val ? 'bg-gradient-to-br from-pink-500/20 to-teal-500/20 border-teal-400 text-white' : 'bg-black/40 border-zinc-800 text-zinc-300 hover:border-pink-400/50'}`}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4" data-testid="qf-step-3">
              <div>
                <h3 className="text-2xl font-bold mb-1">{t.s3_title}</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <Field label={t.s3_name}><Input data-testid="qf-name" value={data.name} onChange={(e) => set('name', e.target.value)} className="bg-black/50 border-zinc-800 text-white" /></Field>
                <Field label={t.s3_age}><Input data-testid="qf-age" type="number" min={18} value={data.age} onChange={(e) => set('age', e.target.value)} className="bg-black/50 border-zinc-800 text-white" /></Field>
                <Field label={t.s3_location} full><Input data-testid="qf-location" value={data.location} onChange={(e) => set('location', e.target.value)} className="bg-black/50 border-zinc-800 text-white" /></Field>
                <Field label={t.s3_socials} full><Input data-testid="qf-socials" value={data.socials} onChange={(e) => set('socials', e.target.value)} className="bg-black/50 border-zinc-800 text-white" /></Field>
                <Field label={t.s3_message} full><Textarea data-testid="qf-message" rows={3} value={data.message} onChange={(e) => set('message', e.target.value)} placeholder={t.s3_messagePh} className="bg-black/50 border-zinc-800 text-white" /></Field>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4" data-testid="qf-step-4">
              <div>
                <h3 className="text-2xl font-bold mb-1">{t.s4_title}</h3>
                <p className="text-gray-400">{t.s4_sub}</p>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <Field label={t.s4_email}><Input data-testid="qf-email" type="email" value={data.email} onChange={(e) => set('email', e.target.value)} className="bg-black/50 border-zinc-800 text-white" /></Field>
                <Field label={t.s4_contact}><Input data-testid="qf-contact" value={data.contact} onChange={(e) => set('contact', e.target.value)} placeholder="@yourname / +1..." className="bg-black/50 border-zinc-800 text-white" /></Field>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-400 mt-2"><Zap className="w-4 h-4 text-teal-400" /> {t.s4_note}</div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-5" data-testid="qf-step-5">
              <div>
                <h3 className="text-2xl font-bold mb-1">{t.s5_title}</h3>
                <p className="text-gray-400">{t.s5_sub}</p>
              </div>
              <div className="flex items-start gap-2 text-xs text-pink-300 bg-pink-500/5 border border-pink-400/25 rounded-xl p-3">
                <Camera className="w-4 h-4 mt-0.5 shrink-0" /> <span>{t.s5_warn}</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[t.s5_cap1, t.s5_cap2, t.s5_cap3].map((label, i) => (
                  <PhotoSlot
                    key={i}
                    idx={i}
                    label={label}
                    take={t.s5_take}
                    retake={t.s5_retake}
                    value={(data.photos || [])[i]}
                    onPick={(file) => setPhoto(i, file)}
                    onRemove={() => removePhoto(i)}
                  />
                ))}
              </div>
              <div className="text-xs text-zinc-500 flex items-center gap-2"><Shield className="w-3.5 h-3.5 text-teal-400" /> 3 / 3 required to submit.</div>
            </div>
          )}

          <div className="flex gap-3 mt-8">
            {step > 1 && (
              <Button type="button" onClick={onBack} variant="outline" data-testid="qf-back" className="flex-1 border-zinc-700 text-zinc-200 hover:bg-zinc-900 hover:border-pink-400">
                <ArrowLeft className="mr-2 w-4 h-4" /> {t.back}
              </Button>
            )}
            {step < TOTAL_STEPS ? (
              <Button type="button" onClick={onNext} data-testid="qf-next" className="flex-1 bg-gradient-to-r from-pink-500 to-teal-400 text-black font-bold">
                {t.next} <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            ) : (
              <Button type="button" onClick={onSubmit} disabled={submitting || !step5Valid} data-testid="qf-submit" className="flex-1 bg-gradient-to-r from-pink-500 to-teal-400 text-black font-bold py-6 text-lg disabled:opacity-50 disabled:cursor-not-allowed">
                {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : (<><CheckCircle2 className="mr-2 w-5 h-5" /> {t.submit}</>)}
              </Button>
            )}
          </div>
          </>)}
        </div>
      </div>
    </section>
  );
};

function Field({ label, children, full }) {
  return (
    <div className={full ? 'md:col-span-2' : ''}>
      <div className="text-xs uppercase tracking-widest text-zinc-400 mb-1">{label}</div>
      {children}
    </div>
  );
}

function PhotoSlot({ idx, label, take, retake, value, onPick, onRemove }) {
  const inputRef = React.useRef(null);
  return (
    <div className="text-center" data-testid={`qf-photo-slot-${idx}`}>
      <div className="text-[10px] uppercase tracking-widest text-zinc-500 mb-1">{label}</div>
      <div
        onClick={() => inputRef.current?.click()}
        className={`relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer transition-all border ${value ? 'border-teal-400' : 'border-dashed border-zinc-700 hover:border-pink-400 bg-black/40'}`}
      >
        {value ? (
          <img src={value} alt="" className="w-full h-full object-cover" />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-zinc-500 gap-1">
            <Camera className="w-6 h-6" />
            <div className="text-xs font-semibold">{take}</div>
          </div>
        )}
        {value && (
          <div className="absolute top-2 right-2">
            <button
              type="button"
              data-testid={`qf-photo-remove-${idx}`}
              onClick={(e) => { e.stopPropagation(); onRemove(); }}
              className="w-7 h-7 rounded-full bg-black/70 text-white flex items-center justify-center"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
      {value ? (
        <button type="button" data-testid={`qf-photo-retake-${idx}`} onClick={() => inputRef.current?.click()} className="mt-2 text-xs text-teal-400 hover:text-teal-300 font-semibold">{retake}</button>
      ) : null}
      {/* capture="user" forces front-facing camera on mobile, blocking the gallery picker */}
      <input
        ref={inputRef}
        data-testid={`qf-photo-input-${idx}`}
        type="file"
        accept="image/*"
        capture="user"
        onChange={(e) => onPick(e.target.files?.[0])}
        className="hidden"
      />
    </div>
  );
}

export default QualificationFunnel;
