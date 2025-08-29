import React, { useState } from 'react';
import { Mail, Phone, MapPin, Instagram } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: 'Telefone/WhatsApp',
      content: '+55 (43) 9 1504-058',
      link: 'https://wa.me/554391504058?text=Olá! Entrei em contato através do site da Mensure. Gostaria de conversar sobre os serviços de assessoria contábil para minha empresa.'
    },
    {
      icon: Mail,
      title: 'E-mail',
      content: 'consultoria@mensuregestao.com.br',
      link: 'mailto:consultoria@mensuregestao.com.br'
    },
    {
      icon: MapPin,
      title: 'Endereço',
      content: 'R. Michigan, 550 - SLJ 01 - Leonardo da Vinci, Londrina - PR, 86060-280',
      link: 'https://maps.google.com/?q=R. Michigan, 550, Londrina, PR'
    },
    {
      icon: Instagram,
      title: 'Instagram',
      content: '@mensureassessoria',
      link: 'https://instagram.com/mensureassessoria'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-primary mb-4">
            Entre em Contato
          </h2>
          <div className="w-20 h-1 bg-accent rounded-full mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Estamos prontos para simplificar a contabilidade da sua empresa
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.link}
                  target={info.title === 'Instagram' ? '_blank' : '_self'}
                  rel={info.title === 'Instagram' ? 'noopener noreferrer' : ''}
                  className="group flex flex-col items-center text-center space-y-4 p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all duration-200 hover:shadow-md"
                >
                  <div className="bg-accent/10 p-4 rounded-xl group-hover:bg-accent/20 transition-colors duration-200">
                    <info.icon className="text-accent" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-2">
                      {info.title}
                    </h4>
                    <p className="text-gray-600 group-hover:text-primary transition-colors duration-200 text-sm">
                      {info.content}
                    </p>
                  </div>
                </a>
              ))}
          </div>

          {/* Call to Action */}
          <div className="mt-12 text-center">
            <div className="bg-gradient-to-r from-accent/10 to-success/10 rounded-2xl p-8 max-w-2xl mx-auto border border-accent/20">
              <h4 className="font-heading font-semibold text-lg text-primary mb-2">
                Atendimento via WhatsApp
              </h4>
              <p className="text-gray-600 mb-4">
                Tire suas dúvidas diretamente conosco. Resposta rápida garantida!
              </p>
              <a
                href="https://wa.me/554391504058?text=Olá! Gostaria de tirar algumas dúvidas sobre os serviços da Mensure via WhatsApp. Podem me ajudar?"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent hover:bg-success text-primary font-semibold px-6 py-3 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                <Phone size={18} />
                Chamar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;