import React, { useState } from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../components/ui/dropdown-menu';
import { translations, videoURLs } from '../translations';
import ConversionFunnel from '../components/ConversionFunnel';
import MicroCommitment from '../components/MicroCommitment';
import DualPathChoice from '../components/DualPathChoice';
import OpportunityAwareness from '../components/OpportunityAwareness';
import TestimonialsSection from '../components/TestimonialsSection';
import QualificationFunnel from '../components/QualificationFunnel';
import StickyExitCta from '../components/StickyExitCta';
import CommunityAvatars, { AvatarsMarquee } from '../components/CommunityAvatars';
import LiveNotifications from '../components/LiveNotifications';
import PressBar from '../components/PressBar';
import HowItWorks from '../components/HowItWorks';
import HeaderCountdown from '../components/HeaderCountdown';
import VideoModalButton from '../components/VideoModalButton';
import CountUp from '../components/CountUp';
import FinalCta from '../components/FinalCta';

const languageNames = { en: 'English', es: 'Español', ru: 'Русский' };

const HERO_BG = 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1600&auto=format&fit=crop&q=70';

const statsCopy = {
  en: { payout: 'First payout' },
  es: { payout: 'Primer pago' },
  ru: { payout: 'Первая выплата' },
};

const Home = () => {
  const [language, setLanguage] = useState('en');
  const [chosenPath, setChosenPath] = useState('');
  const t = translations[language];
  const videoURL = videoURLs[language];
  const sc = statsCopy[language] || statsCopy.en;

  const scrollToForm = () => {
    document.getElementById('apply-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePathPick = (val) => {
    setChosenPath(val);
    setTimeout(scrollToForm, 120);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Sticky countdown above header */}
      <HeaderCountdown language={language} />

      {/* Header */}
      <header className="sticky top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-b border-pink-500/20">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="https://customer-assets.emergentagent.com/job_7b364799-4374-40e3-a132-d5d641b702d0/artifacts/3bdxcw4u_Untitled%20design%20%2833%29.png"
              alt="Fluffin Logo"
              className="h-10 w-auto"
            />
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#how" className="text-sm text-gray-300 hover:text-teal-400 transition-colors">How it works</a>
            <a href="#benefits" className="text-sm text-gray-300 hover:text-teal-400 transition-colors">{t.nav.benefits}</a>
            <a href="#faq" className="text-sm text-gray-300 hover:text-teal-400 transition-colors">{t.nav.faq}</a>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button data-testid="lang-switcher" variant="ghost" size="sm" className="text-gray-300 hover:text-teal-400 hover:bg-teal-500/10">
                  <Globe className="w-4 h-4 mr-2" />
                  {languageNames[language]}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-black border-pink-500/20">
                <DropdownMenuItem data-testid="lang-en" onClick={() => setLanguage('en')} className="text-gray-300 hover:text-teal-400 cursor-pointer">English</DropdownMenuItem>
                <DropdownMenuItem data-testid="lang-es" onClick={() => setLanguage('es')} className="text-gray-300 hover:text-teal-400 cursor-pointer">Español</DropdownMenuItem>
                <DropdownMenuItem data-testid="lang-ru" onClick={() => setLanguage('ru')} className="text-gray-300 hover:text-teal-400 cursor-pointer">Русский</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button data-testid="header-apply-btn" onClick={scrollToForm} className="bg-teal-500 hover:bg-teal-400 text-black font-semibold px-5 h-9 text-sm">
              {t.nav.applyNow}
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero — image backdrop + bold headline */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden pt-10 pb-20">
        <img src={HERO_BG} alt="" className="absolute inset-0 w-full h-full object-cover opacity-[0.35]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/80 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(700px_400px_at_20%_20%,rgba(236,72,153,0.15),transparent),radial-gradient(600px_400px_at_80%_70%,rgba(20,184,166,0.12),transparent)]" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-teal-500/10 border border-teal-400/30 text-teal-300 text-xs font-bold uppercase tracking-[0.25em]">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
            {language === 'es' ? '4,287 chicas trabajando esta noche' : language === 'ru' ? '4 287 девушек работают сегодня' : '4,287 girls earning tonight'}
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight mb-6" style={{ animation: 'reveal-up .8s ease-out both' }}>
            {t.hero.title1} <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-pink-400 to-teal-300">{t.hero.title2}</span>
            <br />
            <span className="text-zinc-400 text-3xl md:text-5xl lg:text-6xl">{t.hero.title3}</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto" style={{ animation: 'reveal-up .9s ease-out both', animationDelay: '.15s' }}>
            {t.hero.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center" style={{ animation: 'reveal-up 1s ease-out both', animationDelay: '.3s' }}>
            <Button data-testid="hero-cta-primary" onClick={scrollToForm} size="lg" className="bg-white text-black font-bold px-8 py-6 text-lg hover:bg-zinc-100 hover:scale-105 transition-all shadow-[0_10px_40px_rgba(255,255,255,0.25)]">
              {t.hero.cta1}
            </Button>
            <VideoModalButton language={language} videoURL={videoURL} onApply={scrollToForm} />
          </div>

          <div style={{ animation: 'reveal-up 1.1s ease-out both', animationDelay: '.45s' }}>
            <CommunityAvatars language={language} />
          </div>

          <div className="mt-14 flex justify-center">
            <ChevronDown className="w-6 h-6 text-zinc-500 animate-bounce" />
          </div>
        </div>
      </section>

      {/* Press / credibility bar */}
      <PressBar language={language} />

      {/* Micro-commitment */}
      <MicroCommitment language={language} scrollToForm={scrollToForm} />

      {/* Community avatars marquee */}
      <AvatarsMarquee />

      {/* Dual path choice */}
      <DualPathChoice language={language} onChoose={handlePathPick} />

      {/* Stats — animated count-up */}
      <section className="py-16 px-6 bg-gradient-to-r from-pink-500/5 to-teal-500/5 border-y border-zinc-900/60">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-extrabold text-teal-400 mb-2 tabular-nums"><CountUp value={500} suffix="+" /></div>
            <div className="text-xs uppercase tracking-widest text-zinc-400">{t.stats.models}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-extrabold text-pink-400 mb-2 tabular-nums">$<CountUp value={5} suffix="M+" /></div>
            <div className="text-xs uppercase tracking-widest text-zinc-400">{t.stats.earned}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-extrabold text-teal-400 mb-2 tabular-nums"><CountUp value={72} suffix="h" /></div>
            <div className="text-xs uppercase tracking-widest text-zinc-400">{sc.payout}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-extrabold text-pink-400 mb-2 tabular-nums"><CountUp value={85} suffix="%" /></div>
            <div className="text-xs uppercase tracking-widest text-zinc-400">{t.stats.revenue}</div>
          </div>
        </div>
      </section>

      {/* How it works — 4-step timeline */}
      <section id="how">
        <HowItWorks language={language} scrollToForm={scrollToForm} />
      </section>

      {/* Opportunity awareness */}
      <OpportunityAwareness language={language} scrollToForm={scrollToForm} />

      {/* Conversion funnel */}
      <ConversionFunnel t={t} scrollToForm={scrollToForm} language={language} />

      {/* UGC testimonials */}
      <TestimonialsSection language={language} />

      {/* Qualification funnel (the form) */}
      <QualificationFunnel language={language} initialHours={chosenPath} />

      {/* FAQ */}
      <section id="faq" className="py-24 px-6 bg-gradient-to-b from-transparent via-teal-500/5 to-transparent">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">{t.faq.title1} <span className="text-pink-400">{t.faq.title2}</span></h2>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {['q1', 'q2', 'q3', 'q4', 'q5'].map((k, i) => (
              <AccordionItem key={k} value={`item-${i + 1}`} className="bg-zinc-950/50 backdrop-blur-lg rounded-2xl border border-zinc-800 px-5 data-[state=open]:border-pink-500/40 transition-colors">
                <AccordionTrigger className="text-base md:text-lg font-semibold hover:text-teal-400 transition-colors">{t.faq[k].question}</AccordionTrigger>
                <AccordionContent className="text-gray-400">{t.faq[k].answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA — dramatic close */}
      <FinalCta language={language} scrollToForm={scrollToForm} />

      {/* Footer */}
      <footer className="bg-gradient-to-b from-transparent to-pink-500/5 border-t border-pink-500/20 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <img
                src="https://customer-assets.emergentagent.com/job_7b364799-4374-40e3-a132-d5d641b702d0/artifacts/3bdxcw4u_Untitled%20design%20%2833%29.png"
                alt="Fluffin Logo"
                className="h-10 w-auto"
              />
            </div>
            <div className="text-center md:text-right">
              <p className="text-gray-400 mb-2">{t.footer.rights}</p>
              <p className="text-sm text-gray-500">{t.footer.tagline}</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky & live elements */}
      <StickyExitCta language={language} scrollToForm={scrollToForm} />
      <LiveNotifications language={language} />
    </div>
  );
};

export default Home;
