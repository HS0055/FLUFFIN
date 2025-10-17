import React, { useState } from 'react';
import { Sparkles, Video, DollarSign, Users, Shield, Clock, ChevronDown } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { useToast } from '../hooks/use-toast';
import { mockApplications, saveMockApplication } from '../mock';

const Home = () => {
  const { toast } = useToast();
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
      title: "Application Submitted! 🎉",
      description: "We'll review your application and get back to you soon.",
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
            <a href="#about" className="text-gray-300 hover:text-teal-400 transition-colors duration-300">About</a>
            <a href="#benefits" className="text-gray-300 hover:text-teal-400 transition-colors duration-300">Benefits</a>
            <a href="#faq" className="text-gray-300 hover:text-teal-400 transition-colors duration-300">FAQ</a>
            <Button onClick={scrollToForm} className="bg-teal-500 hover:bg-teal-400 text-black font-semibold px-6 transition-all duration-300 hover:scale-105">
              Apply Now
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
            Join the <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-teal-400">Fluffiest</span><br />Agency in the Game
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto">
            We help content creators maximize their earnings and grow their brand with expert management and 24/7 support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={scrollToForm} size="lg" className="bg-teal-500 hover:bg-teal-400 text-black font-bold px-8 py-6 text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-teal-500/50">
              Start Earning More
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-pink-400 text-pink-400 hover:bg-pink-400 hover:text-black px-8 py-6 text-lg transition-all duration-300 hover:scale-105">
              Learn More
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
            <div className="text-gray-400">Active Models</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-pink-400 mb-2">$5M+</div>
            <div className="text-gray-400">Earned This Year</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-teal-400 mb-2">24/7</div>
            <div className="text-gray-400">Support Available</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-pink-400 mb-2">85%</div>
            <div className="text-gray-400">Revenue Share</div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">What is <span className="text-pink-400">Fluffin</span>?</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We're not just another agency. We're your partner in building a successful content creation career.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex gap-4 items-start group hover:translate-x-2 transition-transform duration-300">
                <div className="p-3 bg-teal-500/20 rounded-lg group-hover:bg-teal-500/30 transition-colors">
                  <Sparkles className="w-6 h-6 text-teal-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Professional Management</h3>
                  <p className="text-gray-400">Dedicated account managers who understand your goals and help you achieve them.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start group hover:translate-x-2 transition-transform duration-300">
                <div className="p-3 bg-pink-500/20 rounded-lg group-hover:bg-pink-500/30 transition-colors">
                  <DollarSign className="w-6 h-6 text-pink-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Maximum Earnings</h3>
                  <p className="text-gray-400">We take only 15%, you keep 85%. Plus proven strategies to boost your income.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start group hover:translate-x-2 transition-transform duration-300">
                <div className="p-3 bg-teal-500/20 rounded-lg group-hover:bg-teal-500/30 transition-colors">
                  <Shield className="w-6 h-6 text-teal-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Privacy & Safety</h3>
                  <p className="text-gray-400">Your safety and privacy are our top priorities. Professional screening and support.</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-pink-500/20 to-teal-500/20 rounded-3xl backdrop-blur-xl border border-pink-500/20 p-8 flex items-center justify-center">
                <div className="text-center">
                  <Video className="w-24 h-24 text-teal-400 mx-auto mb-6" />
                  <p className="text-2xl font-semibold">Full-Service Agency</p>
                  <p className="text-gray-400 mt-2">From content strategy to fan engagement</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-24 px-6 bg-gradient-to-b from-transparent via-pink-500/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">Why Choose <span className="text-teal-400">Fluffin</span>?</h2>
            <p className="text-xl text-gray-300">We provide everything you need to succeed</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-pink-500/10 to-transparent backdrop-blur-lg rounded-2xl p-8 border border-pink-500/20 hover:border-pink-500/40 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-pink-500/20">
              <Clock className="w-12 h-12 text-pink-400 mb-4" />
              <h3 className="text-2xl font-bold mb-3">24/7 Support</h3>
              <p className="text-gray-400">Round-the-clock assistance from our dedicated support team. We're always here when you need us.</p>
            </div>
            <div className="bg-gradient-to-br from-teal-500/10 to-transparent backdrop-blur-lg rounded-2xl p-8 border border-teal-500/20 hover:border-teal-500/40 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-teal-500/20">
              <Users className="w-12 h-12 text-teal-400 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Community</h3>
              <p className="text-gray-400">Join a supportive community of successful creators. Share tips, collaborate, and grow together.</p>
            </div>
            <div className="bg-gradient-to-br from-pink-500/10 to-transparent backdrop-blur-lg rounded-2xl p-8 border border-pink-500/20 hover:border-pink-500/40 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-pink-500/20">
              <Sparkles className="w-12 h-12 text-pink-400 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Growth Strategy</h3>
              <p className="text-gray-400">Data-driven strategies to grow your audience and maximize your earning potential.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form Section */}
      <section id="apply-form" className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold mb-4">Ready to <span className="text-teal-400">Join Us</span>?</h2>
            <p className="text-xl text-gray-300">Fill out the form below and we'll get back to you within 24 hours</p>
          </div>
          <div className="bg-gradient-to-br from-pink-500/5 to-teal-500/5 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-pink-500/20">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">Full Name *</label>
                  <Input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="bg-black/50 border-gray-700 focus:border-teal-400 text-white"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">Email *</label>
                  <Input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="bg-black/50 border-gray-700 focus:border-teal-400 text-white"
                    placeholder="jane@example.com"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">Age *</label>
                  <Input 
                    type="number" 
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    required
                    min="18"
                    className="bg-black/50 border-gray-700 focus:border-teal-400 text-white"
                    placeholder="18+"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">Location *</label>
                  <Input 
                    type="text" 
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    className="bg-black/50 border-gray-700 focus:border-teal-400 text-white"
                    placeholder="City, Country"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">Experience Level *</label>
                <Input 
                  type="text" 
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  required
                  className="bg-black/50 border-gray-700 focus:border-teal-400 text-white"
                  placeholder="Beginner / Intermediate / Professional"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">Social Media Links</label>
                <Input 
                  type="text" 
                  name="socials"
                  value={formData.socials}
                  onChange={handleChange}
                  className="bg-black/50 border-gray-700 focus:border-teal-400 text-white"
                  placeholder="Instagram, Twitter, OnlyFans, etc."
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">Tell us about yourself *</label>
                <Textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="bg-black/50 border-gray-700 focus:border-teal-400 text-white"
                  placeholder="What makes you unique? What are your goals?"
                />
              </div>
              <Button type="submit" size="lg" className="w-full bg-teal-500 hover:bg-teal-400 text-black font-bold py-6 text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-teal-500/50">
                Submit Application
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 px-6 bg-gradient-to-b from-transparent via-teal-500/5 to-transparent">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold mb-4">Frequently Asked <span className="text-pink-400">Questions</span></h2>
          </div>
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="bg-gradient-to-r from-pink-500/5 to-teal-500/5 backdrop-blur-lg rounded-xl border border-pink-500/20 px-6">
              <AccordionTrigger className="text-lg font-semibold hover:text-teal-400 transition-colors">How much can I earn with Fluffin?</AccordionTrigger>
              <AccordionContent className="text-gray-400">
                Earnings vary based on your effort and content quality. Our models earn anywhere from $2,000 to $50,000+ per month. You keep 85% of all earnings, and we provide strategies to maximize your income.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="bg-gradient-to-r from-teal-500/5 to-pink-500/5 backdrop-blur-lg rounded-xl border border-teal-500/20 px-6">
              <AccordionTrigger className="text-lg font-semibold hover:text-teal-400 transition-colors">What services do you provide?</AccordionTrigger>
              <AccordionContent className="text-gray-400">
                We offer complete management including content strategy, fan engagement, marketing, account optimization, 24/7 support, and payment processing. We handle the business so you can focus on creating.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="bg-gradient-to-r from-pink-500/5 to-teal-500/5 backdrop-blur-lg rounded-xl border border-pink-500/20 px-6">
              <AccordionTrigger className="text-lg font-semibold hover:text-teal-400 transition-colors">Is my privacy protected?</AccordionTrigger>
              <AccordionContent className="text-gray-400">
                Absolutely. We take privacy and safety very seriously. All personal information is kept confidential, and we provide guidance on maintaining your privacy online. You have full control over your content.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="bg-gradient-to-r from-teal-500/5 to-pink-500/5 backdrop-blur-lg rounded-xl border border-teal-500/20 px-6">
              <AccordionTrigger className="text-lg font-semibold hover:text-teal-400 transition-colors">Do I need experience?</AccordionTrigger>
              <AccordionContent className="text-gray-400">
                No experience necessary! Whether you're just starting or already established, we'll help you grow. We provide training, guidance, and ongoing support to help you succeed.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5" className="bg-gradient-to-r from-pink-500/5 to-teal-500/5 backdrop-blur-lg rounded-xl border border-pink-500/20 px-6">
              <AccordionTrigger className="text-lg font-semibold hover:text-teal-400 transition-colors">How do I get started?</AccordionTrigger>
              <AccordionContent className="text-gray-400">
                Simply fill out our application form above. We'll review it within 24 hours and reach out to schedule a call. After approval, you can start earning within days!
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-pink-500/10 via-teal-500/10 to-pink-500/10 backdrop-blur-xl rounded-3xl p-12 border border-pink-500/20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Start Your Journey with <span className="text-teal-400">Fluffin</span> Today</h2>
            <p className="text-xl text-gray-300 mb-8">Join hundreds of successful creators who trust us with their careers</p>
            <Button onClick={scrollToForm} size="lg" className="bg-teal-500 hover:bg-teal-400 text-black font-bold px-12 py-6 text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-teal-500/50">
              Apply Now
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
              <p className="text-gray-400 mb-2">© 2024 Fluffin. All rights reserved.</p>
              <p className="text-sm text-gray-500">Professional content creator management agency</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;