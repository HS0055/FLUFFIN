import React from 'react';
import { Card } from './ui/card';
import { Video, Image, TrendingUp, Sparkles, Heart, Globe, Crown, Zap } from 'lucide-react';
import { Button } from './ui/button';

const OpportunityAwareness = ({ language, scrollToForm }) => {
  const content = {
    en: {
      badge: '💎 THE FULL OPPORTUNITY',
      title: 'This Is NOT Just Webcam',
      title2: 'This Is NOT Just OnlyFans',
      subtitle: 'This Is Building A LUXURY LIFESTYLE BRAND',
      intro: 'Most agencies limit you to one platform. We build your EMPIRE across multiple revenue streams.',
      comfort: 'We NEVER ask you to do anything you are uncomfortable with. Your boundaries = Our respect.',
      streams: 'Your Revenue Streams',
      freedom: 'Your Freedom Awaits',
      freedomText: 'Work from ANYWHERE. Bali. Paris. Your bedroom. The beach. YOU decide.',
      luxury: 'Live The Luxury Life',
      luxuryText: 'Designer bags. Dream vacations. Financial independence. Not someday. NOW.',
      brand: 'Build YOUR Brand',
      brandText: 'You are not just a model. You are a BRAND. An influencer. A business owner.',
      longterm: 'Long-Term Success',
      longtermText: 'This is not a side hustle. This is your CAREER. Your future. Your empire.',
      cta: 'I Want This Freedom'
    },
    es: {
      badge: '💎 LA OPORTUNIDAD COMPLETA',
      title: 'Esto NO Es Solo Webcam',
      title2: 'Esto NO Es Solo OnlyFans',
      subtitle: 'Es Construir Una MARCA DE ESTILO DE VIDA DE LUJO',
      intro: 'La mayoría de agencias te limitan a una plataforma. Construimos tu IMPERIO en múltiples fuentes de ingresos.',
      comfort: 'NUNCA te pedimos que hagas algo con lo que no te sientes cómoda. Tus límites = Nuestro respeto.',
      streams: 'Tus Fuentes de Ingresos',
      freedom: 'Tu Libertad Te Espera',
      freedomText: 'Trabaja desde CUALQUIER LUGAR. Bali. París. Tu habitación. La playa. TÚ decides.',
      luxury: 'Vive La Vida de Lujo',
      luxuryText: 'Bolsos de diseñador. Vacaciones de ensueño. Independencia financiera. No algún día. AHORA.',
      brand: 'Construye TU Marca',
      brandText: 'No eres solo una modelo. Eres una MARCA. Una influencer. Una empresaria.',
      longterm: 'Éxito a Largo Plazo',
      longtermText: 'Esto no es un trabajo secundario. Es tu CARRERA. Tu futuro. Tu imperio.',
      cta: 'Quiero Esta Libertad'
    },
    ru: {
      badge: '💎 ПОЛНАЯ ВОЗМОЖНОСТЬ',
      title: 'Это НЕ Только Вебкам',
      title2: 'Это НЕ Только OnlyFans',
      subtitle: 'Это Построение БРЕНДА РОСКОШНОГО ОБРАЗА ЖИЗНИ',
      intro: 'Большинство агентств ограничивают тебя одной платформой. Мы строим твою ИМПЕРИЮ на множестве источников дохода.',
      comfort: 'Мы НИКОГДА не просим тебя делать то, с чем тебе некомфортно. Твои границы = Наше уважение.',
      streams: 'Твои Источники Дохода',
      freedom: 'Твоя Свобода Ждет',
      freedomText: 'Работай ОТКУДА УГОДНО. Бали. Париж. Твоя спальня. Пляж. ТЫ решаешь.',
      luxury: 'Живи Роскошной Жизнью',
      luxuryText: 'Дизайнерские сумки. Отпуск мечты. Финансовая независимость. Не когда-нибудь. СЕЙЧАС.',
      brand: 'Строй СВОЙ Бренд',
      brandText: 'Ты не просто модель. Ты БРЕНД. Инфлюенсер. Владелица бизнеса.',
      longterm: 'Долгосрочный Успех',
      longtermText: 'Это не подработка. Это твоя КАРЬЕРА. Твое будущее. Твоя империя.',
      cta: 'Я Хочу Эту Свободу'
    }
  };

  const t = content[language] || content.en;

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-pink-500/5 via-black to-teal-500/5 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PHBhdGggZD0iTTM2IDM0djItMnptMCAzNnYyLTJ6bS0yLTJoMi0yem0wLTM2aDItMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-6 px-8 py-3 bg-gradient-to-r from-pink-500/20 to-teal-500/20 rounded-full border-2 border-teal-400 animate-pulse">
            <span className="text-teal-400 font-bold text-lg">{t.badge}</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">
            {t.title}<br />
            <span className="text-pink-400">{t.title2}</span>
          </h2>
          <p className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-teal-400 to-pink-400 mb-6">
            {t.subtitle}
          </p>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            {t.intro}
          </p>
          <div className="p-6 bg-gradient-to-r from-teal-500/20 to-pink-500/20 rounded-2xl border-2 border-teal-400 max-w-3xl mx-auto">
            <p className="text-lg font-semibold text-teal-400">
              ⚡ {t.comfort}
            </p>
          </div>
        </div>

        {/* Revenue Streams */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center mb-12 text-pink-400">{t.streams}</h3>
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="p-6 bg-gradient-to-br from-pink-500/10 to-transparent border-pink-500/30 text-center hover:scale-110 transition-transform duration-300">
              <Video className="w-12 h-12 text-pink-400 mx-auto mb-4" />
              <h4 className="text-xl font-bold mb-2">Live Webcam</h4>
              <p className="text-sm text-gray-400">Real-time streaming with instant tips</p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-teal-500/10 to-transparent border-teal-500/30 text-center hover:scale-110 transition-transform duration-300">
              <Image className="w-12 h-12 text-teal-400 mx-auto mb-4" />
              <h4 className="text-xl font-bold mb-2">OnlyFans</h4>
              <p className="text-sm text-gray-400">Subscription content & exclusive posts</p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-pink-500/10 to-transparent border-pink-500/30 text-center hover:scale-110 transition-transform duration-300">
              <Sparkles className="w-12 h-12 text-pink-400 mx-auto mb-4" />
              <h4 className="text-xl font-bold mb-2">Premium Content</h4>
              <p className="text-sm text-gray-400">Custom videos & photo sets</p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-teal-500/10 to-transparent border-teal-500/30 text-center hover:scale-110 transition-transform duration-300">
              <Crown className="w-12 h-12 text-teal-400 mx-auto mb-4" />
              <h4 className="text-xl font-bold mb-2">Brand Deals</h4>
              <p className="text-sm text-gray-400">Sponsorships & partnerships</p>
            </Card>
          </div>
        </div>

        {/* The Lifestyle */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <Card className="p-8 bg-gradient-to-br from-teal-500/10 to-black border-teal-500/30 group hover:scale-105 transition-all duration-300">
            <Globe className="w-16 h-16 text-teal-400 mb-4 group-hover:rotate-12 transition-transform" />
            <h3 className="text-2xl font-bold mb-3 text-teal-400">{t.freedom}</h3>
            <p className="text-gray-300 text-lg">{t.freedomText}</p>
          </Card>

          <Card className="p-8 bg-gradient-to-br from-pink-500/10 to-black border-pink-500/30 group hover:scale-105 transition-all duration-300">
            <Crown className="w-16 h-16 text-pink-400 mb-4 group-hover:rotate-12 transition-transform" />
            <h3 className="text-2xl font-bold mb-3 text-pink-400">{t.luxury}</h3>
            <p className="text-gray-300 text-lg">{t.luxuryText}</p>
          </Card>

          <Card className="p-8 bg-gradient-to-br from-pink-500/10 to-black border-pink-500/30 group hover:scale-105 transition-all duration-300">
            <Sparkles className="w-16 h-16 text-pink-400 mb-4 group-hover:rotate-12 transition-transform" />
            <h3 className="text-2xl font-bold mb-3 text-pink-400">{t.brand}</h3>
            <p className="text-gray-300 text-lg">{t.brandText}</p>
          </Card>

          <Card className="p-8 bg-gradient-to-br from-teal-500/10 to-black border-teal-500/30 group hover:scale-105 transition-all duration-300">
            <TrendingUp className="w-16 h-16 text-teal-400 mb-4 group-hover:rotate-12 transition-transform" />
            <h3 className="text-2xl font-bold mb-3 text-teal-400">{t.longterm}</h3>
            <p className="text-gray-300 text-lg">{t.longtermText}</p>
          </Card>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button 
            onClick={scrollToForm} 
            size="lg" 
            className="bg-gradient-to-r from-pink-500 to-teal-500 hover:from-pink-400 hover:to-teal-400 text-white font-bold px-16 py-8 text-2xl transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-teal-500/50 animate-pulse"
          >
            <Zap className="mr-3 w-8 h-8" />
            {t.cta}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default OpportunityAwareness;