import React from 'react';
import { Rocket, Zap, Monitor, Headphones } from 'lucide-react';

const Benefits = () => {
  const benefits = [
    {
      icon: Rocket,
      title: 'Contabilidade Jovem',
      description: 'Modernidade e agilidade nos processos'
    },
    {
      icon: Zap,
      title: 'Baixa Burocracia',
      description: 'Menos papelada, mais resultado'
    },
    {
      icon: Monitor,
      title: '100% Digital',
      description: 'Acesso fácil, rápido e transparente'
    },
    {
      icon: Headphones,
      title: 'Atendimento Ágil',
      description: 'Sempre perto de você, no WhatsApp ou e-mail'
    }
  ];

  return (
    <section id="benefits" className="py-20 bg-primary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-white mb-4">
            Por que escolher a Mensure?
          </h2>
          <div className="w-20 h-1 bg-accent rounded-full mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Nossos diferenciais fazem toda a diferença no seu negócio
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group text-center space-y-4 p-6 rounded-2xl hover:bg-white/5 transition-all duration-300"
            >
              <div className="bg-success/20 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto group-hover:bg-success/30 transition-colors duration-300 group-hover:scale-110 transform">
                <benefit.icon className="text-success" size={36} />
              </div>
              
              <h3 className="font-heading font-semibold text-xl text-white">
                {benefit.title}
              </h3>
              
              <p className="text-gray-300 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Additional Content */}
        <div className="mt-16 text-center">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="font-heading font-semibold text-2xl text-white mb-4">
              Tecnologia a serviço da sua empresa
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Utilizamos as melhores ferramentas digitais para garantir precisão, segurança 
              e agilidade em todos os nossos processos. Sua contabilidade sempre atualizada 
              e acessível quando você precisar.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;