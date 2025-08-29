import React from 'react';
import { BarChart3, Building2, Calculator, Users } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: BarChart3,
      title: 'Gestão Contábil',
      description: 'Organização completa da sua contabilidade.',
      features: ['Escrituração fiscal', 'Balanços e demonstrativos', 'Compliance tributário'],
      whatsappMessage: 'Olá! Tenho interesse no serviço de Gestão Contábil da Mensure. Gostaria de saber mais sobre como vocês podem organizar a contabilidade da minha empresa de forma moderna e eficiente.'
    },
    {
      icon: Building2,
      title: 'Abertura de Empresas',
      description: 'Do zero ao funcionamento, sem burocracia.',
      features: ['Consulta viabilidade', 'Registro nos órgãos', 'Licenças necessárias'],
      whatsappMessage: 'Olá! Preciso abrir uma empresa e vi que a Mensure oferece esse serviço sem burocracia. Gostaria de entender melhor o processo e os custos envolvidos.'
    },
    {
      icon: Calculator,
      title: 'Consultoria Tributária',
      description: 'Estratégias inteligentes para pagar menos impostos.',
      features: ['Planejamento tributário', 'Recuperação de tributos', 'Otimização fiscal'],
      whatsappMessage: 'Olá! Tenho interesse na Consultoria Tributária da Mensure. Gostaria de saber como vocês podem me ajudar a otimizar os impostos da minha empresa e implementar estratégias inteligentes de planejamento tributário.'
    },
    {
      icon: Users,
      title: 'Folha de Pagamento',
      description: 'Gestão ágil e segura do seu time.',
      features: ['Cálculos automáticos', 'Obrigações trabalhistas', 'Relatórios completos'],
      whatsappMessage: 'Olá! Preciso de ajuda com a gestão da folha de pagamento da minha empresa. Gostaria de conhecer melhor o serviço da Mensure e como vocês podem simplificar esse processo.'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-primary mb-4">
            Nossos Serviços
          </h2>
          <div className="w-20 h-1 bg-accent rounded-full mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Soluções completas para sua empresa crescer com segurança e eficiência
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-t-4 border-accent"
            >
              <div className="bg-accent/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors duration-300">
                <service.icon className="text-accent" size={32} />
              </div>
              
              <h3 className="font-heading font-semibold text-xl text-primary mb-3">
                {service.title}
              </h3>
              
              <p className="text-gray-600 mb-4 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="text-sm text-gray-500 flex items-center">
                    <div className="w-1.5 h-1.5 bg-success rounded-full mr-2"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-4 border-t border-gray-100">
                <a
                  href={`https://wa.me/554391504058?text=${encodeURIComponent(service.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent font-medium hover:text-primary transition-colors duration-200 flex items-center gap-2"
                >
                  Saiba mais
                  <div className="w-4 h-4 bg-accent/20 rounded-full flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                  </div>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;