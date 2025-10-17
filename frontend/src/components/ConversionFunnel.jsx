import React, { useState } from 'react';
import { DollarSign, Clock, Shield, Sparkles, Check, X, TrendingUp, Users, Heart, Zap, ArrowRight, Calculator } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

const ConversionFunnel = ({ scrollToForm, language }) => {
  const [hoursPerDay, setHoursPerDay] = useState(4);
  const [experienceLevel, setExperienceLevel] = useState('beginner');

  const calculateEarnings = () => {
    const rates = {
      beginner: 50,
      intermediate: 150,
      professional: 300
    };
    const hourlyRate = rates[experienceLevel];
    const daily = hourlyRate * hoursPerDay;
    const weekly = daily * 5;
    const monthly = weekly * 4;
    return { daily, weekly, monthly };
  };

  const earnings = calculateEarnings();

  const content = {
    en: {
      hook: 'Most Models Fail Because They Don't Know These Secrets',
      hookSub: 'But you? You are about to learn exactly what separates struggling models from six-figure earners.',
      realTitle: 'Let's Be Real For a Second...',
      withoutTitle: 'Without Fluffin',
      withTitle: 'With Fluffin',
      calcTitle: 'Calculate Your Potential Income',
      calcSub: 'See what you could be earning with Fluffin',
      hoursLabel: 'Hours per day:',
      experienceLabel: 'Experience level:',
      earningsTitle: 'Your Potential Earnings:',
      perDay: 'Per Day',
      perWeek: 'Per Week',
      perMonth: 'Per Month',
      calcNote: '* Based on average earnings of Fluffin models. You keep 85% of all income.',
      startEarning: 'Start Earning This',
      journeyTitle: 'Your First 30 Days with Fluffin',
      journeySub: 'Here is exactly what happens when you join',
      day1: 'Day 1',
      day1Text: 'Welcome call with your dedicated manager. We set up everything together.',
      week1: 'Week 1',
      week1Text: 'Start streaming! Learn proven tactics. Get your first fans and earnings.',
      week2: 'Week 2-3',
      week2Text: 'Build regulars. Income accelerates. Community support kicks in.',
      week4: 'Week 4',
      week4Text: 'First big paycheck! You are confident, skilled, and making real money.',
      successTitle: 'Real Models, Real Results',
      finalTitle: 'You Are This Close to Changing Your Life',
      finalSub: '500+ models trusted us. They went from struggling to thriving. Your turn.',
      finalCta: 'Yes! I Want This',
      finalNote: '⚡ Applications reviewed within 24 hours'
    },
    es: {
      hook: 'La Mayoría Fracasa Porque No Conocen Estos Secretos',
      hookSub: '¿Pero tú? Estás a punto de aprender qué separa a las modelos que luchan de las que ganan seis cifras.',
      realTitle: 'Seamos Realistas Por un Momento...',
      withoutTitle: 'Sin Fluffin',
      withTitle: 'Con Fluffin',
      calcTitle: 'Calcula Tus Ingresos Potenciales',
      calcSub: 'Ve cuánto podrías ganar con Fluffin',
      hoursLabel: 'Horas por día:',
      experienceLabel: 'Nivel de experiencia:',
      earningsTitle: 'Tus Ingresos Potenciales:',
      perDay: 'Por Día',
      perWeek: 'Por Semana',
      perMonth: 'Por Mes',
      calcNote: '* Basado en ganancias promedio de modelos Fluffin. Te quedas con el 85%.',
      startEarning: 'Comienza a Ganar Esto',
      journeyTitle: 'Tus Primeros 30 Días con Fluffin',
      journeySub: 'Esto es exactamente lo que sucede cuando te unes',
      day1: 'Día 1',
      day1Text: 'Llamada de bienvenida con tu gerente. Configuramos todo juntos.',
      week1: 'Semana 1',
      week1Text: '¡Empieza a transmitir! Aprende tácticas probadas. Consigue tus primeros fans.',
      week2: 'Semana 2-3',
      week2Text: 'Construyes regulares. Ingresos se aceleran. Soporte comunitario activo.',
      week4: 'Semana 4',
      week4Text: '¡Primer gran pago! Eres confiada, hábil y ganando dinero real.',
      successTitle: 'Modelos Reales, Resultados Reales',
      finalTitle: 'Estás Tan Cerca de Cambiar Tu Vida',
      finalSub: '500+ modelos confiaron en nosotros. Pasaron de luchar a prosperar. Tu turno.',
      finalCta: '¡Sí! Quiero Esto',
      finalNote: '⚡ Solicitudes revisadas en 24 horas'
    },
    ru: {
      hook: 'Большинство Терпит Неудачу Потому Что Не Знают Этих Секретов',
      hookSub: 'Но ты? Ты скоро узнаешь, что отличает борющихся моделей от тех, кто зарабатывает шестизначные суммы.',
      realTitle: 'Давайте Будем Честными...',
      withoutTitle: 'Без Fluffin',
      withTitle: 'С Fluffin',
      calcTitle: 'Рассчитай Свой Потенциальный Доход',
      calcSub: 'Узнай, сколько ты можешь заработать с Fluffin',
      hoursLabel: 'Часов в день:',
      experienceLabel: 'Уровень опыта:',
      earningsTitle: 'Твой Потенциальный Доход:',
      perDay: 'В День',
      perWeek: 'В Неделю',
      perMonth: 'В Месяц',
      calcNote: '* На основе средних заработков моделей Fluffin. Ты оставляешь себе 85%.',
      startEarning: 'Начни Зарабатывать Это',
      journeyTitle: 'Твои Первые 30 Дней с Fluffin',
      journeySub: 'Вот что происходит, когда ты присоединяешься',
      day1: 'День 1',
      day1Text: 'Приветственный звонок с твоим менеджером. Настраиваем всё вместе.',
      week1: 'Неделя 1',
      week1Text: 'Начинаешь стримить! Изучаешь проверенные тактики. Первые фаны и доходы.',
      week2: 'Неделя 2-3',
      week2Text: 'Строишь регуляров. Доход ускоряется. Включается поддержка сообщества.',
      week4: 'Неделя 4',
      week4Text: 'Первая большая зарплата! Ты уверена, умела и зарабатываешь реальные деньги.',
      successTitle: 'Настоящие Модели, Реальные Результаты',
      finalTitle: 'Ты Так Близко к Тому, Чтобы Изменить Свою Жизнь',
      finalSub: '500+ моделей доверились нам. Они прошли путь от борьбы к процветанию. Твоя очередь.',
      finalCta: 'Да! Я Хочу Это',
      finalNote: '⚡ Заявки рассматриваются в течение 24 часов'
    }
  };

  const t = content[language] || content.en;

  return (
    <div className="space-y-0">
      {/* Hook Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-pink-500/5 to-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-6 px-6 py-2 bg-teal-500/20 rounded-full border border-teal-500/30">
            <span className="text-teal-400 font-semibold">⚡ The Truth About Webcam Modeling</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            <span className="text-pink-400">{t.hook}</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            {t.hookSub}
          </p>
        </div>
      </section>

      {/* Reality Check */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-pink-400">{t.realTitle}</span>
            </h3>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8 bg-gradient-to-br from-red-500/10 to-transparent border-red-500/20">
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-red-500/20 rounded-lg">
                  <X className="w-6 h-6 text-red-400" />
                </div>
                <h4 className="text-xl font-bold text-red-400">{t.withoutTitle}</h4>
              </div>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span>Struggling alone with no guidance</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span>Taking 50%+ of your earnings</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span>No idea how to deal with trolls</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span>Wasting hours with low spenders</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span>Burning out after 3 months</span>
                </li>
              </ul>
            </Card>

            <Card className="p-8 bg-gradient-to-br from-teal-500/10 to-transparent border-teal-500/20 transform hover:scale-105 transition-transform duration-300">
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-teal-500/20 rounded-lg">
                  <Check className="w-6 h-6 text-teal-400" />
                </div>
                <h4 className="text-xl font-bold text-teal-400">{t.withTitle}</h4>
              </div>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-teal-400 mt-1">✓</span>
                  <span className="font-medium">Expert coaching & 24/7 support</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-400 mt-1">✓</span>
                  <span className="font-medium">Keep 85% of everything you earn</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-400 mt-1">✓</span>
                  <span className="font-medium">Proven strategies that work</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-400 mt-1">✓</span>
                  <span className="font-medium">Community of successful models</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-400 mt-1">✓</span>
                  <span className="font-medium">Building a real business</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Earnings Calculator */}
      <section className="py-20 px-6 bg-gradient-to-b from-teal-500/5 via-pink-500/5 to-transparent">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Calculator className="w-16 h-16 text-teal-400 mx-auto mb-4" />
            <h3 className="text-4xl font-bold mb-4">
              <span className="text-teal-400">{t.calcTitle}</span>
            </h3>
            <p className="text-gray-400">{t.calcSub}</p>
          </div>

          <Card className="p-8 bg-gradient-to-br from-pink-500/10 to-teal-500/10 border-pink-500/20">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-3 text-gray-300">
                  {t.hoursLabel}
                  <span className="text-teal-400 ml-2 text-lg font-bold">{hoursPerDay}</span>
                </label>
                <input 
                  type="range" 
                  min="2" 
                  max="8" 
                  value={hoursPerDay}
                  onChange={(e) => setHoursPerDay(Number(e.target.value))}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-teal-500"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>2h</span>
                  <span>4h</span>
                  <span>6h</span>
                  <span>8h</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-3 text-gray-300">
                  {t.experienceLabel}
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {['beginner', 'intermediate', 'professional'].map((level) => (
                    <button
                      key={level}
                      onClick={() => setExperienceLevel(level)}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        experienceLevel === level
                          ? 'border-teal-500 bg-teal-500/20 text-teal-400'
                          : 'border-gray-700 bg-gray-800/50 text-gray-400 hover:border-gray-600'
                      }`}
                    >
                      {level.charAt(0).toUpperCase() + level.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-pink-500/20">
                <h4 className="text-xl font-semibold mb-6 text-center">{t.earningsTitle}</h4>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-pink-500/10 rounded-lg border border-pink-500/20">
                    <div className="text-3xl font-bold text-pink-400 mb-1">${earnings.daily}</div>
                    <div className="text-sm text-gray-400">{t.perDay}</div>
                  </div>
                  <div className="text-center p-4 bg-teal-500/10 rounded-lg border border-teal-500/20">
                    <div className="text-3xl font-bold text-teal-400 mb-1">${earnings.weekly}</div>
                    <div className="text-sm text-gray-400">{t.perWeek}</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-pink-500/10 to-teal-500/10 rounded-lg border border-teal-500/30 ring-2 ring-teal-500/50">
                    <div className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-teal-400 bg-clip-text text-transparent mb-1">${earnings.monthly}</div>
                    <div className="text-sm text-gray-400">{t.perMonth}</div>
                  </div>
                </div>
                <p className="text-center text-gray-500 text-sm mt-4">{t.calcNote}</p>
              </div>
            </div>
          </Card>

          <div className="text-center mt-8">
            <Button onClick={scrollToForm} size="lg" className="bg-teal-500 hover:bg-teal-400 text-black font-bold px-12 py-6 text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-teal-500/50">
              {t.startEarning} <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4">
              <span className="text-pink-400">{t.journeyTitle}</span>
            </h3>
            <p className="text-gray-400">{t.journeySub}</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <Card className="p-6 bg-gradient-to-br from-teal-500/10 to-transparent border-teal-500/20 hover:scale-105 transition-transform duration-300">
              <div className="w-12 h-12 bg-teal-500/20 rounded-full flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-teal-400" />
              </div>
              <h4 className="text-xl font-bold mb-2 text-teal-400">{t.day1}</h4>
              <p className="text-gray-400 text-sm">{t.day1Text}</p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-pink-500/10 to-transparent border-pink-500/20 hover:scale-105 transition-transform duration-300">
              <div className="w-12 h-12 bg-pink-500/20 rounded-full flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-pink-400" />
              </div>
              <h4 className="text-xl font-bold mb-2 text-pink-400">{t.week1}</h4>
              <p className="text-gray-400 text-sm">{t.week1Text}</p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-teal-500/10 to-transparent border-teal-500/20 hover:scale-105 transition-transform duration-300">
              <div className="w-12 h-12 bg-teal-500/20 rounded-full flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-teal-400" />
              </div>
              <h4 className="text-xl font-bold mb-2 text-teal-400">{t.week2}</h4>
              <p className="text-gray-400 text-sm">{t.week2Text}</p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-pink-500/10 to-teal-500/10 border-pink-500/20 ring-2 ring-teal-500/50 hover:scale-105 transition-transform duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500/20 to-teal-500/20 rounded-full flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-pink-400" />
              </div>
              <h4 className="text-xl font-bold mb-2 bg-gradient-to-r from-pink-400 to-teal-400 bg-clip-text text-transparent">{t.week4}</h4>
              <p className="text-gray-400 text-sm">{t.week4Text}</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 px-6 bg-gradient-to-b from-pink-500/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4">
              <span className="text-teal-400">{t.successTitle}</span>
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Sofia', earnings: '$8,200', time: '2 months', before: '$0', increase: '∞' },
              { name: 'Anna', earnings: '$12,500', time: '4 months', before: '$3,200', increase: '+290%' },
              { name: 'Emma', earnings: '$15,800', time: '6 months', before: '$5,100', increase: '+210%' }
            ].map((model, index) => (
              <Card key={index} className="p-6 bg-gradient-to-br from-teal-500/10 to-pink-500/5 border-teal-500/20 hover:border-teal-500/40 transition-all duration-300 hover:scale-105">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-pink-500/30 to-teal-500/30 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-3xl">👩</span>
                  </div>
                  <h4 className="text-2xl font-bold mb-2">{model.name}</h4>
                  <div className="mb-4">
                    <div className="text-3xl font-bold text-teal-400 mb-1">{model.earnings}</div>
                    <div className="text-sm text-gray-400">per month after {model.time}</div>
                  </div>
                  <div className="pt-4 border-t border-teal-500/20">
                    <div className="text-sm text-gray-400 mb-1">Before Fluffin:</div>
                    <div className="text-gray-500">{model.before}</div>
                    <div className="text-pink-400 font-bold mt-2">{model.increase}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <Card className="p-12 bg-gradient-to-br from-pink-500/20 via-teal-500/20 to-pink-500/20 border-pink-500/30 text-center">
            <Sparkles className="w-16 h-16 text-teal-400 mx-auto mb-6" />
            <h3 className="text-4xl font-bold mb-4">
              <span className="text-teal-400">{t.finalTitle}</span>
            </h3>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              {t.finalSub}
            </p>
            <Button onClick={scrollToForm} size="lg" className="bg-teal-500 hover:bg-teal-400 text-black font-bold px-16 py-8 text-xl transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-teal-500/50">
              {t.finalCta}
              <ArrowRight className="ml-3 w-6 h-6" />
            </Button>
            <p className="text-sm text-gray-500 mt-6">{t.finalNote}</p>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default ConversionFunnel;
