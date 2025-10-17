import React, { useState } from 'react';
import { DollarSign, Clock, Shield, Sparkles, Check, X, TrendingUp, Users, Heart, Zap, ArrowRight, Calculator } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';

const ConversionFunnel = ({ t, scrollToForm, language }) => {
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

  return (
    <div className="space-y-0">
      {/* Hook Section - Attention Grabber */}
      <section className="py-20 px-6 bg-gradient-to-b from-pink-500/5 to-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-6 px-6 py-2 bg-teal-500/20 rounded-full border border-teal-500/30">
            <span className="text-teal-400 font-semibold">⚡ {language === 'en' ? 'The Truth About Webcam Modeling' : language === 'es' ? 'La Verdad Sobre Ser Modelo Webcam' : 'Правда о Веб-Моделинге'}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            {language === 'en' && (
              <>
                Most Models <span className="text-pink-400">Fail</span> Because<br />They Don't Know <span className="text-teal-400">These Secrets</span>
              </>
            )}
            {language === 'es' && (
              <>
                La Mayoría <span className="text-pink-400">Fracasa</span> Porque<br />No Conocen <span className="text-teal-400">Estos Secretos</span>
              </>
            )}
            {language === 'ru' && (
              <>
                Большинство <span className="text-pink-400">Терпит Неудачу</span><br />Потому Что Не Знают <span className="text-teal-400">Этих Секретов</span>
              </>
            )}
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            {language === 'en' && 'But you? You're about to learn exactly what separates struggling models from six-figure earners.'}
            {language === 'es' && '¿Pero tú? Estás a punto de aprender qué separa a las modelos que luchan de las que ganan seis cifras.'}
            {language === 'ru' && 'Но ты? Ты скоро узнаешь, что отличает борющихся моделей от тех, кто зарабатывает шестизначные суммы.'}
          </p>
        </div>
      </section>

      {/* Reality Check - Problem Awareness */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              {language === 'en' && (
                <>
                  Let's Be <span className="text-pink-400">Real</span> For a Second...
                </>
              )}
              {language === 'es' && (
                <>
                  Seamos <span className="text-pink-400">Realistas</span> Por un Momento...
                </>
              )}
              {language === 'ru' && (
                <>
                  Давайте Будем <span className="text-pink-400">Честными</span>...
                </>
              )}
            </h3>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8 bg-gradient-to-br from-red-500/10 to-transparent border-red-500/20">
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-red-500/20 rounded-lg">
                  <X className="w-6 h-6 text-red-400" />
                </div>
                <h4 className="text-xl font-bold text-red-400">
                  {language === 'en' && 'Without Fluffin'}
                  {language === 'es' && 'Sin Fluffin'}
                  {language === 'ru' && 'Без Fluffin'}
                </h4>
              </div>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span>{language === 'en' ? 'Struggling alone with no guidance' : language === 'es' ? 'Luchando sola sin orientación' : 'Борешься в одиночку без помощи'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span>{language === 'en' ? 'Taking 50%+ of your earnings' : language === 'es' ? 'Te quitan más del 50% de ganancias' : 'Забирают более 50% твоего дохода'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span>{language === 'en' ? 'No idea how to deal with trolls' : language === 'es' ? 'Sin saber cómo lidiar con trolls' : 'Не знаешь, как справляться с троллями'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span>{language === 'en' ? 'Wasting hours with low spenders' : language === 'es' ? 'Perdiendo horas con clientes tacaños' : 'Тратишь часы на малых спендеров'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span>{language === 'en' ? 'Burning out after 3 months' : language === 'es' ? 'Agotándote después de 3 meses' : 'Выгораешь через 3 месяца'}</span>
                </li>
              </ul>
            </Card>

            <Card className="p-8 bg-gradient-to-br from-teal-500/10 to-transparent border-teal-500/20 transform hover:scale-105 transition-transform duration-300">
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-teal-500/20 rounded-lg">
                  <Check className="w-6 h-6 text-teal-400" />
                </div>
                <h4 className="text-xl font-bold text-teal-400">
                  {language === 'en' && 'With Fluffin'}
                  {language === 'es' && 'Con Fluffin'}
                  {language === 'ru' && 'С Fluffin'}
                </h4>
              </div>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-teal-400 mt-1">✓</span>
                  <span className="font-medium">{language === 'en' ? 'Expert coaching & 24/7 support' : language === 'es' ? 'Coaching experto y soporte 24/7' : 'Экспертный коучинг и поддержка 24/7'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-400 mt-1">✓</span>
                  <span className="font-medium">{language === 'en' ? 'Keep 85% of everything you earn' : language === 'es' ? 'Te quedas con el 85% de tus ganancias' : 'Оставляешь себе 85% всех доходов'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-400 mt-1">✓</span>
                  <span className="font-medium">{language === 'en' ? 'Proven strategies that work' : language === 'es' ? 'Estrategias probadas que funcionan' : 'Проверенные стратегии'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-400 mt-1">✓</span>
                  <span className="font-medium">{language === 'en' ? 'Community of successful models' : language === 'es' ? 'Comunidad de modelos exitosas' : 'Сообщество успешных моделей'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-400 mt-1">✓</span>
                  <span className="font-medium">{language === 'en' ? 'Building a real business' : language === 'es' ? 'Construyendo un negocio real' : 'Строишь настоящий бизнес'}</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Earnings Calculator - Dream Builder */}
      <section className="py-20 px-6 bg-gradient-to-b from-teal-500/5 via-pink-500/5 to-transparent">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Calculator className="w-16 h-16 text-teal-400 mx-auto mb-4" />
            <h3 className="text-4xl font-bold mb-4">
              {language === 'en' && (
                <>
                  Calculate Your <span className="text-teal-400">Potential Income</span>
                </>
              )}
              {language === 'es' && (
                <>
                  Calcula Tus <span className="text-teal-400">Ingresos Potenciales</span>
                </>
              )}
              {language === 'ru' && (
                <>
                  Рассчитай Свой <span className="text-teal-400">Потенциальный Доход</span>
                </>
              )}
            </h3>
            <p className="text-gray-400">
              {language === 'en' && 'See what you could be earning with Fluffin'}
              {language === 'es' && 'Ve cuánto podrías ganar con Fluffin'}
              {language === 'ru' && 'Узнай, сколько ты можешь заработать с Fluffin'}
            </p>
          </div>

          <Card className="p-8 bg-gradient-to-br from-pink-500/10 to-teal-500/10 border-pink-500/20">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-3 text-gray-300">
                  {language === 'en' && 'Hours per day:'}
                  {language === 'es' && 'Horas por día:'}
                  {language === 'ru' && 'Часов в день:'}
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
                  {language === 'en' && 'Experience level:'}
                  {language === 'es' && 'Nivel de experiencia:'}
                  {language === 'ru' && 'Уровень опыта:'}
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
                      {language === 'en' && (level === 'beginner' ? 'Beginner' : level === 'intermediate' ? 'Intermediate' : 'Pro')}
                      {language === 'es' && (level === 'beginner' ? 'Principiante' : level === 'intermediate' ? 'Intermedio' : 'Pro')}
                      {language === 'ru' && (level === 'beginner' ? 'Начинающий' : level === 'intermediate' ? 'Средний' : 'Про')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-pink-500/20">
                <h4 className="text-xl font-semibold mb-6 text-center">
                  {language === 'en' && 'Your Potential Earnings:'}
                  {language === 'es' && 'Tus Ingresos Potenciales:'}
                  {language === 'ru' && 'Твой Потенциальный Доход:'}
                </h4>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-pink-500/10 rounded-lg border border-pink-500/20">
                    <div className="text-3xl font-bold text-pink-400 mb-1">${earnings.daily}</div>
                    <div className="text-sm text-gray-400">
                      {language === 'en' && 'Per Day'}
                      {language === 'es' && 'Por Día'}
                      {language === 'ru' && 'В День'}
                    </div>
                  </div>
                  <div className="text-center p-4 bg-teal-500/10 rounded-lg border border-teal-500/20">
                    <div className="text-3xl font-bold text-teal-400 mb-1">${earnings.weekly}</div>
                    <div className="text-sm text-gray-400">
                      {language === 'en' && 'Per Week'}
                      {language === 'es' && 'Por Semana'}
                      {language === 'ru' && 'В Неделю'}
                    </div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-pink-500/10 to-teal-500/10 rounded-lg border border-teal-500/30 ring-2 ring-teal-500/50">
                    <div className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-teal-400 bg-clip-text text-transparent mb-1">${earnings.monthly}</div>
                    <div className="text-sm text-gray-400">
                      {language === 'en' && 'Per Month'}
                      {language === 'es' && 'Por Mes'}
                      {language === 'ru' && 'В Месяц'}
                    </div>
                  </div>
                </div>
                <p className="text-center text-gray-500 text-sm mt-4">
                  {language === 'en' && '* Based on average earnings of Fluffin models. You keep 85% of all income.'}
                  {language === 'es' && '* Basado en ganancias promedio de modelos Fluffin. Te quedas con el 85%.'}
                  {language === 'ru' && '* На основе средних заработков моделей Fluffin. Ты оставляешь себе 85%.'}
                </p>
              </div>
            </div>
          </Card>

          <div className="text-center mt-8">
            <Button onClick={scrollToForm} size="lg" className="bg-teal-500 hover:bg-teal-400 text-black font-bold px-12 py-6 text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-teal-500/50">
              {language === 'en' && (
                <>
                  Start Earning This <ArrowRight className="ml-2 w-5 h-5" />
                </>
              )}
              {language === 'es' && (
                <>
                  Comienza a Ganar Esto <ArrowRight className="ml-2 w-5 h-5" />
                </>
              )}
              {language === 'ru' && (
                <>
                  Начни Зарабатывать Это <ArrowRight className="ml-2 w-5 h-5" />
                </>
              )}
            </Button>
          </div>
        </div>
      </section>

      {/* Your Journey Timeline */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4">
              {language === 'en' && (
                <>
                  Your <span className="text-pink-400">First 30 Days</span> with Fluffin
                </>
              )}
              {language === 'es' && (
                <>
                  Tus <span className="text-pink-400">Primeros 30 Días</span> con Fluffin
                </>
              )}
              {language === 'ru' && (
                <>
                  Твои <span className="text-pink-400">Первые 30 Дней</span> с Fluffin
                </>
              )}
            </h3>
            <p className="text-gray-400">
              {language === 'en' && 'Here's exactly what happens when you join'}
              {language === 'es' && 'Esto es exactamente lo que sucede cuando te unes'}
              {language === 'ru' && 'Вот что происходит, когда ты присоединяешься'}
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {/* Day 1 */}
            <Card className="p-6 bg-gradient-to-br from-teal-500/10 to-transparent border-teal-500/20 relative overflow-hidden group hover:scale-105 transition-transform duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative">
                <div className="w-12 h-12 bg-teal-500/20 rounded-full flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-teal-400" />
                </div>
                <h4 className="text-xl font-bold mb-2 text-teal-400">
                  {language === 'en' && 'Day 1'}
                  {language === 'es' && 'Día 1'}
                  {language === 'ru' && 'День 1'}
                </h4>
                <p className="text-gray-400 text-sm">
                  {language === 'en' && 'Welcome call with your dedicated manager. We set up everything together.'}
                  {language === 'es' && 'Llamada de bienvenida con tu gerente. Configuramos todo juntos.'}
                  {language === 'ru' && 'Приветственный звонок с твоим менеджером. Настраиваем всё вместе.'}
                </p>
              </div>
            </Card>

            {/* Week 1 */}
            <Card className="p-6 bg-gradient-to-br from-pink-500/10 to-transparent border-pink-500/20 relative overflow-hidden group hover:scale-105 transition-transform duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative">
                <div className="w-12 h-12 bg-pink-500/20 rounded-full flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-pink-400" />
                </div>
                <h4 className="text-xl font-bold mb-2 text-pink-400">
                  {language === 'en' && 'Week 1'}
                  {language === 'es' && 'Semana 1'}
                  {language === 'ru' && 'Неделя 1'}
                </h4>
                <p className="text-gray-400 text-sm">
                  {language === 'en' && 'Start streaming! Learn proven tactics. Get your first fans and earnings.'}
                  {language === 'es' && '¡Empieza a transmitir! Aprende tácticas probadas. Consigue tus primeros fans.'}
                  {language === 'ru' && 'Начинаешь стримить! Изучаешь проверенные тактики. Первые фаны и доходы.'}
                </p>
              </div>
            </Card>

            {/* Week 2-3 */}
            <Card className="p-6 bg-gradient-to-br from-teal-500/10 to-transparent border-teal-500/20 relative overflow-hidden group hover:scale-105 transition-transform duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative">
                <div className="w-12 h-12 bg-teal-500/20 rounded-full flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-teal-400" />
                </div>
                <h4 className="text-xl font-bold mb-2 text-teal-400">
                  {language === 'en' && 'Week 2-3'}
                  {language === 'es' && 'Semana 2-3'}
                  {language === 'ru' && 'Неделя 2-3'}
                </h4>
                <p className="text-gray-400 text-sm">
                  {language === 'en' && 'Build regulars. Income accelerates. Community support kicks in.'}
                  {language === 'es' && 'Construyes regulares. Ingresos se aceleran. Soporte comunitario activo.'}
                  {language === 'ru' && 'Строишь регуляров. Доход ускоряется. Включается поддержка сообщества.'}
                </p>
              </div>
            </Card>

            {/* Week 4 */}
            <Card className="p-6 bg-gradient-to-br from-pink-500/10 to-teal-500/10 border-pink-500/20 ring-2 ring-teal-500/50 relative overflow-hidden group hover:scale-105 transition-transform duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-pink-500/10 to-teal-500/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-500/20 to-teal-500/20 rounded-full flex items-center justify-center mb-4">
                  <Heart className="w-6 h-6 text-pink-400" />
                </div>
                <h4 className="text-xl font-bold mb-2 bg-gradient-to-r from-pink-400 to-teal-400 bg-clip-text text-transparent">
                  {language === 'en' && 'Week 4'}
                  {language === 'es' && 'Semana 4'}
                  {language === 'ru' && 'Неделя 4'}
                </h4>
                <p className="text-gray-400 text-sm">
                  {language === 'en' && 'First big paycheck! You're confident, skilled, and making real money.'}
                  {language === 'es' && '¡Primer gran pago! Eres confiada, hábil y ganando dinero real.'}
                  {language === 'ru' && 'Первая большая зарплата! Ты уверена, умела и зарабатываешь реальные деньги.'}
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Success Stories Preview */}
      <section className="py-20 px-6 bg-gradient-to-b from-pink-500/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4">
              {language === 'en' && (
                <>
                  Real Models, <span className="text-teal-400">Real Results</span>
                </>
              )}
              {language === 'es' && (
                <>
                  Modelos Reales, <span className="text-teal-400">Resultados Reales</span>
                </>
              )}
              {language === 'ru' && (
                <>
                  Настоящие Модели, <span className="text-teal-400">Реальные Результаты</span>
                </>
              )}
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
                    <div className="text-sm text-gray-400">
                      {language === 'en' && `per month after ${model.time}`}
                      {language === 'es' && `por mes después de ${model.time}`}
                      {language === 'ru' && `в месяц через ${model.time}`}
                    </div>
                  </div>
                  <div className="pt-4 border-t border-teal-500/20">
                    <div className="text-sm text-gray-400 mb-1">
                      {language === 'en' && 'Before Fluffin:'}
                      {language === 'es' && 'Antes de Fluffin:'}
                      {language === 'ru' && 'До Fluffin:'}
                    </div>
                    <div className="text-gray-500">{model.before}</div>
                    <div className="text-pink-400 font-bold mt-2">{model.increase}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final Push CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <Card className="p-12 bg-gradient-to-br from-pink-500/20 via-teal-500/20 to-pink-500/20 border-pink-500/30 text-center">
            <Sparkles className="w-16 h-16 text-teal-400 mx-auto mb-6" />
            <h3 className="text-4xl font-bold mb-4">
              {language === 'en' && (
                <>
                  You're <span className="text-teal-400">This Close</span> to<br />Changing Your Life
                </>
              )}
              {language === 'es' && (
                <>
                  Estás <span className="text-teal-400">Tan Cerca</span> de<br />Cambiar Tu Vida
                </>
              )}
              {language === 'ru' && (
                <>
                  Ты <span className="text-teal-400">Так Близко</span> к Тому,<br />Чтобы Изменить Свою Жизнь
                </>
              )}
            </h3>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              {language === 'en' && '500+ models trusted us. They went from struggling to thriving. Your turn.'}
              {language === 'es' && '500+ modelos confiaron en nosotros. Pasaron de luchar a prosperar. Tu turno.'}
              {language === 'ru' && '500+ моделей доверились нам. Они прошли путь от борьбы к процветанию. Твоя очередь.'}
            </p>
            <Button onClick={scrollToForm} size="lg" className="bg-teal-500 hover:bg-teal-400 text-black font-bold px-16 py-8 text-xl transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-teal-500/50">
              {language === 'en' && 'Yes! I Want This'}
              {language === 'es' && '¡Sí! Quiero Esto'}
              {language === 'ru' && 'Да! Я Хочу Это'}
              <ArrowRight className="ml-3 w-6 h-6" />
            </Button>
            <p className="text-sm text-gray-500 mt-6">
              {language === 'en' && '⚡ Applications reviewed within 24 hours'}
              {language === 'es' && '⚡ Solicitudes revisadas en 24 horas'}
              {language === 'ru' && '⚡ Заявки рассматриваются в течение 24 часов'}
            </p>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default ConversionFunnel;