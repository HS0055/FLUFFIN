import React, { useState } from 'react';
import { Sparkles, DollarSign, Users, Shield, Clock, ChevronDown, Globe } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../components/ui/dropdown-menu';
import { useToast } from '../hooks/use-toast';
import { saveMockApplication } from '../mock';
import { translations, videoURLs } from '../translations';
import ConversionFunnel from '../components/ConversionFunnel';

const Home = () => {
  const { toast } = useToast();
  const [language, setLanguage] = useState('en');
  const t = translations[language];
  const videoURL = videoURLs[language];
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    location: '',
    experience: '',
    socials: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    saveMockApplication(formData);
    toast({
      title: t.form.successTitle,
      description: t.form.successDesc,
    });
    setFormData({
      name: '',
      email: '',
      age: '',
      location: '',
      experience: '',
      socials: '',
      message: ''
    });
  };

  const scrollToForm = () => {
    document.getElementById('apply-form').scrollIntoView({ behavior: 'smooth' });
  };

  const languageNames = {
    en: 'English',
    es: 'Español',
    ru: 'Русский'
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-b border-pink-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="https://customer-assets.emergentagent.com/job_7b364799-4374-40e3-a132-d5d641b702d0/artifacts/3bdxcw4u_Untitled%20design%20%2833%29.png" 
              alt="Fluffin Logo" 
              className="h-12 w-auto"
            />
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-gray-300 hover:text-teal-400 transition-colors duration-300">{t.nav.about}</a>
            <a href="#benefits" className="text-gray-300 hover:text-teal-400 transition-colors duration-300">{t.nav.benefits}</a>
            <a href="#faq" className="text-gray-300 hover:text-teal-400 transition-colors duration-300">{t.nav.faq}</a>
            
            {/* Language Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="text-gray-300 hover:text-teal-400 hover:bg-teal-500/10">
                  <Globe className="w-4 h-4 mr-2" />
                  {languageNames[language]}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-black border-pink-500/20">
                <DropdownMenuItem 
                  onClick={() => setLanguage('en')} 
                  className="text-gray-300 hover:text-teal-400 hover:bg-teal-500/10 cursor-pointer"
                >
                  English
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => setLanguage('es')} 
                  className="text-gray-300 hover:text-teal-400 hover:bg-teal-500/10 cursor-pointer"
                >
                  Español
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => setLanguage('ru')} 
                  className="text-gray-300 hover:text-teal-400 hover:bg-teal-500/10 cursor-pointer"
                >
                  Русский
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            
            <Button onClick={scrollToForm} className="bg-teal-500 hover:bg-teal-400 text-black font-semibold px-6 transition-all duration-300 hover:scale-105">
              {t.nav.applyNow}
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-pink-500/10 via-transparent to-transparent"></div>
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="mb-8 animate-float">
            <img 
              src="https://customer-assets.emergentagent.com/job_7b364799-4374-40e3-a132-d5d641b702d0/artifacts/3bdxcw4u_Untitled%20design%20%2833%29.png" 
              alt="Fluffin" 
              className="h-48 w-auto mx-auto drop-shadow-2xl"
            />
          </div>
          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
            {t.hero.title1} <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-teal-400">{t.hero.title2}</span><br />{t.hero.title3}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto">
            {t.hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={scrollToForm} size="lg" className="bg-teal-500 hover:bg-teal-400 text-black font-bold px-8 py-6 text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-teal-500/50">
              {t.hero.cta1}
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-pink-400 text-pink-400 hover:bg-pink-400 hover:text-black px-8 py-6 text-lg transition-all duration-300 hover:scale-105">
              {t.hero.cta2}
            </Button>
          </div>
          <div className="mt-16 flex justify-center">
            <ChevronDown className="w-8 h-8 text-teal-400 animate-bounce" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 bg-gradient-to-r from-pink-500/5 to-teal-500/5">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-teal-400 mb-2">500+</div>
            <div className="text-gray-400">{t.stats.models}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-pink-400 mb-2">$5M+</div>
            <div className="text-gray-400">{t.stats.earned}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-teal-400 mb-2">24/7</div>
            <div className="text-gray-400">{t.stats.support}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-pink-400 mb-2">85%</div>
            <div className="text-gray-400">{t.stats.revenue}</div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">{t.about.title1} <span className="text-pink-400">{t.about.title2}</span>?</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              {t.about.subtitle}
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex gap-4 items-start group hover:translate-x-2 transition-transform duration-300">
                <div className="p-3 bg-teal-500/20 rounded-lg group-hover:bg-teal-500/30 transition-colors">
                  <Sparkles className="w-6 h-6 text-teal-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{t.about.management.title}</h3>
                  <p className="text-gray-400">{t.about.management.desc}</p>
                </div>
              </div>
              <div className="flex gap-4 items-start group hover:translate-x-2 transition-transform duration-300">
                <div className="p-3 bg-pink-500/20 rounded-lg group-hover:bg-pink-500/30 transition-colors">
                  <DollarSign className="w-6 h-6 text-pink-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{t.about.earnings.title}</h3>
                  <p className="text-gray-400">{t.about.earnings.desc}</p>
                </div>
              </div>
              <div className="flex gap-4 items-start group hover:translate-x-2 transition-transform duration-300">
                <div className="p-3 bg-teal-500/20 rounded-lg group-hover:bg-teal-500/30 transition-colors">
                  <Shield className="w-6 h-6 text-teal-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{t.about.safety.title}</h3>
                  <p className="text-gray-400">{t.about.safety.desc}</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-pink-500/20 to-teal-500/20 rounded-3xl backdrop-blur-xl border border-pink-500/20 p-8 flex items-center justify-center overflow-hidden">
                {videoURL ? (
                  <video 
                    key={language}
                    className="w-full h-full object-cover rounded-2xl"
                    controls
                    poster=""
                  >
                    <source src={videoURL} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-teal-500/30 to-pink-500/30 rounded-2xl flex items-center justify-center">
                      <div className="w-0 h-0 border-l-[16px] border-l-teal-400 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent ml-1"></div>
                    </div>
                    <p className="text-2xl font-semibold mb-2">{t.about.videoTitle}</p>
                    <p className="text-gray-400 mb-4">{t.about.videoSubtitle}</p>
                    <p className="text-sm text-gray-500 italic">{t.about.videoPlaceholder}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conversion Funnel - Educational & Engaging */}
      <ConversionFunnel t={t} scrollToForm={scrollToForm} language={language} />

      {/* Benefits Section */}
      <section id="benefits" className="py-24 px-6 bg-gradient-to-b from-transparent via-pink-500/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">{t.benefits.title1} <span className="text-teal-400">{t.benefits.title2}</span>?</h2>
            <p className="text-xl text-gray-300">{t.benefits.subtitle}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-pink-500/10 to-transparent backdrop-blur-lg rounded-2xl p-8 border border-pink-500/20 hover:border-pink-500/40 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-pink-500/20">
              <Clock className="w-12 h-12 text-pink-400 mb-4" />
              <h3 className="text-2xl font-bold mb-3">{t.benefits.support.title}</h3>
              <p className="text-gray-400">{t.benefits.support.desc}</p>
            </div>
            <div className="bg-gradient-to-br from-teal-500/10 to-transparent backdrop-blur-lg rounded-2xl p-8 border border-teal-500/20 hover:border-teal-500/40 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-teal-500/20">
              <Users className="w-12 h-12 text-teal-400 mb-4" />
              <h3 className="text-2xl font-bold mb-3">{t.benefits.community.title}</h3>
              <p className="text-gray-400">{t.benefits.community.desc}</p>
            </div>
            <div className="bg-gradient-to-br from-pink-500/10 to-transparent backdrop-blur-lg rounded-2xl p-8 border border-pink-500/20 hover:border-pink-500/40 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-pink-500/20">
              <Sparkles className="w-12 h-12 text-pink-400 mb-4" />
              <h3 className="text-2xl font-bold mb-3">{t.benefits.growth.title}</h3>
              <p className="text-gray-400">{t.benefits.growth.desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form Section */}
      <section id="apply-form" className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold mb-4">{t.form.title1} <span className="text-teal-400">{t.form.title2}</span>?</h2>
            <p className="text-xl text-gray-300">{t.form.subtitle}</p>
          </div>
          <div className="bg-gradient-to-br from-pink-500/5 to-teal-500/5 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-pink-500/20">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">{t.form.name} *</label>
                  <Input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="bg-black/50 border-gray-700 focus:border-teal-400 text-white"
                    placeholder={t.form.namePlaceholder}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">{t.form.email} *</label>
                  <Input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="bg-black/50 border-gray-700 focus:border-teal-400 text-white"
                    placeholder={t.form.emailPlaceholder}
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">{t.form.age} *</label>
                  <Input 
                    type="number" 
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    required
                    min="18"
                    className="bg-black/50 border-gray-700 focus:border-teal-400 text-white"
                    placeholder={t.form.agePlaceholder}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">{t.form.location} *</label>
                  <Input 
                    type="text" 
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    className="bg-black/50 border-gray-700 focus:border-teal-400 text-white"
                    placeholder={t.form.locationPlaceholder}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">{t.form.experience} *</label>
                <Input 
                  type="text" 
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  required
                  className="bg-black/50 border-gray-700 focus:border-teal-400 text-white"
                  placeholder={t.form.experiencePlaceholder}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">{t.form.socials}</label>
                <Input 
                  type="text" 
                  name="socials"
                  value={formData.socials}
                  onChange={handleChange}
                  className="bg-black/50 border-gray-700 focus:border-teal-400 text-white"
                  placeholder={t.form.socialsPlaceholder}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">{t.form.message} *</label>
                <Textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="bg-black/50 border-gray-700 focus:border-teal-400 text-white"
                  placeholder={t.form.messagePlaceholder}
                />
              </div>
              <Button type="submit" size="lg" className="w-full bg-teal-500 hover:bg-teal-400 text-black font-bold py-6 text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-teal-500/50">
                {t.form.submit}
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 px-6 bg-gradient-to-b from-transparent via-teal-500/5 to-transparent">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold mb-4">{t.faq.title1} <span className="text-pink-400">{t.faq.title2}</span></h2>
          </div>
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="bg-gradient-to-r from-pink-500/5 to-teal-500/5 backdrop-blur-lg rounded-xl border border-pink-500/20 px-6">
              <AccordionTrigger className="text-lg font-semibold hover:text-teal-400 transition-colors">{t.faq.q1.question}</AccordionTrigger>
              <AccordionContent className="text-gray-400">
                {t.faq.q1.answer}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="bg-gradient-to-r from-teal-500/5 to-pink-500/5 backdrop-blur-lg rounded-xl border border-teal-500/20 px-6">
              <AccordionTrigger className="text-lg font-semibold hover:text-teal-400 transition-colors">{t.faq.q2.question}</AccordionTrigger>
              <AccordionContent className="text-gray-400">
                {t.faq.q2.answer}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="bg-gradient-to-r from-pink-500/5 to-teal-500/5 backdrop-blur-lg rounded-xl border border-pink-500/20 px-6">
              <AccordionTrigger className="text-lg font-semibold hover:text-teal-400 transition-colors">{t.faq.q3.question}</AccordionTrigger>
              <AccordionContent className="text-gray-400">
                {t.faq.q3.answer}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="bg-gradient-to-r from-teal-500/5 to-pink-500/5 backdrop-blur-lg rounded-xl border border-teal-500/20 px-6">
              <AccordionTrigger className="text-lg font-semibold hover:text-teal-400 transition-colors">{t.faq.q4.question}</AccordionTrigger>
              <AccordionContent className="text-gray-400">
                {t.faq.q4.answer}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5" className="bg-gradient-to-r from-pink-500/5 to-teal-500/5 backdrop-blur-lg rounded-xl border border-pink-500/20 px-6">
              <AccordionTrigger className="text-lg font-semibold hover:text-teal-400 transition-colors">{t.faq.q5.question}</AccordionTrigger>
              <AccordionContent className="text-gray-400">
                {t.faq.q5.answer}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-pink-500/10 via-teal-500/10 to-pink-500/10 backdrop-blur-xl rounded-3xl p-12 border border-pink-500/20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">{t.cta.title1} <span className="text-teal-400">{t.cta.title2}</span> {t.cta.title3}</h2>
            <p className="text-xl text-gray-300 mb-8">{t.cta.subtitle}</p>
            <Button onClick={scrollToForm} size="lg" className="bg-teal-500 hover:bg-teal-400 text-black font-bold px-12 py-6 text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-teal-500/50">
              {t.cta.button}
            </Button>
          </div>
        </div>
      </section>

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
    </div>
  );
};

export default Home;