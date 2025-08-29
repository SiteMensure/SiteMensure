import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';

const CTA = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background with Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-accent/20">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ 
            backgroundImage: 'url(https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg)' 
          }}
        ></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading font-bold text-4xl md:text-6xl text-white mb-6 leading-tight">
            Vamos simplificar a contabilidade da sua empresa?
          </h2>
          
          <p className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
            Transforme a gestão da sua empresa com nossa assessoria moderna e descomplicada
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://wa.me/554391504058?text=Olá! Quero simplificar a contabilidade da minha empresa com a Mensure. Podem me ajudar a entender como funciona o processo de vocês?"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-accent hover:bg-success text-primary font-bold px-10 py-5 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center gap-3 text-lg"
            >
              <MessageCircle size={24} />
              Entre em contato agora
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-gray-300">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span className="text-sm">Atendimento personalizado</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span className="text-sm">Resposta em até 24h</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span className="text-sm">Sem compromisso inicial</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;