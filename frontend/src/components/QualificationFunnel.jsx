import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/checkbox';
import { ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { saveMockApplication } from '../mock';

const QualificationFunnel = ({ language }) => {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    ageConfirm: false,
    webcamConfirm: false,
    onlyfansConfirm: false,
    comfortConfirm: false,
    englishConfirm: false,
    name: '',
    email: '',
    age: '',
    location: '',
    experience: '',
    currentWork: '',
    goals: '',
    hoursAvailable: '',
    socials: '',
    message: '',
    startDate: ''
  });

  const content = {
    en: {
      step1Title: 'Are You Qualified?',
      next: 'Continue',
      back: 'Back',
      submit: 'Submit Application',
      checkAll: 'Please check all required boxes',
      stepOf: 'Step {current} of 4'
    },
    es: {
      step1Title: 'Estas Calificada?',
      next: 'Continuar',
      back: 'Atras',
      submit: 'Enviar Solicitud',
      checkAll: 'Marca todas las casillas',
      stepOf: 'Paso {current} de 4'
    },
    ru: {
      step1Title: 'Ty Podhodish?',
      next: 'Prodolzhit',
      back: 'Nazad',
      submit: 'Otpravit Zayavku',
      checkAll: 'Otmet vse punkty',
      stepOf: 'Shag {current} iz 4'
    }
  };

  const t = content[language] || content.en;

  const handleNext = () => {
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    saveMockApplication(formData);
    toast({
      title: 'Application Submitted!',
      description: 'We will review and contact you within 24 hours.',
    });
    setStep(1);
  };

  return (
    <section id=\"apply-form\" className=\"py-24 px-6 bg-gradient-to-b from-black via-pink-500/5 to-black\">\n      <div className=\"max-w-3xl mx-auto\">\n        <div className=\"mb-8\">\n          <div className=\"w-full h-2 bg-gray-800 rounded-full overflow-hidden\">\n            <div \n              className=\"h-full bg-gradient-to-r from-pink-500 to-teal-500 transition-all duration-500\"\n              style={{ width: `${(step / 4) * 100}%` }}\n            ></div>\n          </div>\n        </div>\n\n        <Card className=\"p-8 md:p-12 bg-gradient-to-br from-pink-500/10 to-teal-500/10 border-pink-500/30\">\n          <div className=\"text-center mb-8\">\n            <h2 className=\"text-4xl font-bold mb-2 text-teal-400\">{t.step1Title}</h2>\n          </div>\n\n          <div className=\"flex gap-4 mt-8\">\n            {step > 1 && (\n              <Button \n                type=\"button\"\n                onClick={handleBack}\n                variant=\"outline\"\n                className=\"flex-1\"\n              >\n                <ArrowLeft className=\"mr-2 w-5 h-5\" />\n                {t.back}\n              </Button>\n            )}\n            \n            {step < 4 ? (\n              <Button \n                type=\"button\"\n                onClick={handleNext}\n                className=\"flex-1 bg-teal-500 hover:bg-teal-400 text-black font-bold\"\n              >\n                {t.next}\n                <ArrowRight className=\"ml-2 w-5 h-5\" />\n              </Button>\n            ) : (\n              <Button \n                type=\"button\"\n                onClick={handleSubmit}\n                className=\"flex-1 bg-gradient-to-r from-pink-500 to-teal-500 text-white font-bold\"\n              >\n                <CheckCircle className=\"mr-2 w-5 h-5\" />\n                {t.submit}\n              </Button>\n            )}\n          </div>\n        </Card>\n      </div>\n    </section>\n  );\n};\n\nexport default QualificationFunnel;