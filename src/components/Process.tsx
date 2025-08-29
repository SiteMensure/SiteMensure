import React from 'react';
import { MessageCircle, Search, PlaneTakeoff, TrendingUp } from 'lucide-react';

const Process = () => {
  const steps = [
    {
      number: '01',
      icon: MessageCircle,
      title: 'Primeiro contato',
      description: 'Conversamos sobre suas necessidades e objetivos empresariais de forma descomplicada.'
    },
    {
      number: '02',
      icon: Search,
      title: 'Diagnóstico da empresa',
      description: 'Analisamos sua situação atual e identificamos oportunidades de melhoria.'
    },
    {
      number: '03',
      icon: PlaneTakeoff,
      title: 'Planejamento contábil',
      description: 'Criamos uma estratégia personalizada para otimizar sua gestão financeira.'
    },
    {
      number: '04',
      icon: TrendingUp,
      title: 'Acompanhamento contínuo',
      description: 'Monitoramos constantemente para garantir o crescimento sustentável do seu negócio.'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-primary mb-4">
            Processo de Trabalho
          </h2>
          <div className="w-20 h-1 bg-accent rounded-full mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Um caminho simples e transparente para transformar a gestão da sua empresa
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-accent via-success to-accent opacity-30"></div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {steps.map((step, index) => (
              <div
                key={index}
                className="group relative"
              >
                {/* Step Card */}
                <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-t-4 border-accent relative z-10">
                  {/* Step Number */}
                  <div className="absolute -top-6 left-6 bg-gradient-to-r from-accent to-success text-primary font-bold text-lg w-12 h-12 rounded-full flex items-center justify-center shadow-lg">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="bg-accent/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors duration-300 mt-4">
                    <step.icon className="text-accent" size={32} />
                  </div>
                  
                  {/* Content */}
                  <h3 className="font-heading font-semibold text-xl text-primary mb-3">
                    {step.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Decorative Element */}
                  <div className="mt-6 flex justify-center">
                    <div className="w-8 h-1 bg-gradient-to-r from-accent to-success rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </div>

                {/* Mobile Connection Arrow */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center mt-4 mb-4">
                    <div className="w-0.5 h-8 bg-gradient-to-b from-accent to-success opacity-30"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto shadow-lg border border-accent/10">
            <h3 className="font-heading font-semibold text-2xl text-primary mb-4">
              Pronto para começar?
            </h3>
            <p className="text-gray-600 mb-6">
              Entre em contato conosco e descubra como podemos simplificar a contabilidade da sua empresa
            </p>
            <a
              href="https://wa.me/554391504058?text=Olá! Gostaria de iniciar o processo de assessoria contábil com a Mensure. Podem me explicar como funciona?"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-accent hover:bg-success text-primary font-semibold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105"
            >
              <MessageCircle size={20} />
              Iniciar processo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;