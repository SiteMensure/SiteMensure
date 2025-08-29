import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';

const Hero = () => {
  const scrollToServices = () => {
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url(https://i.ibb.co/bghzBr6p/Banner-sess-o-1.png)' 
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-32 md:mt-40 mb-20">
        <h1 className="font-heading font-bold text-4xl md:text-6xl lg:text-7xl text-white mb-6 leading-tight">
          Transformando a contabilidade em algo{' '}
          <span style={{ color: '#3de3da' }}>simples</span>,{' '}
          <span style={{ color: '#3de3da' }}>jovem</span> e{' '}
          <span style={{ color: '#3de3da' }}>descomplicado</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed">
          Na Mensure, cuidamos da sua empresa sem burocracia e com agilidade
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="https://wa.me/554391504058?text=Olá! Gostaria de conhecer mais sobre os serviços da Mensure e como vocês podem ajudar minha empresa com contabilidade moderna e descomplicada."
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-accent hover:bg-success text-primary font-semibold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl flex items-center gap-2"
          >
            <MessageCircle size={20} />
            Fale com um especialista
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
          
          <button
            onClick={scrollToServices}
            className="group border-2 border-white text-white hover:bg-white hover:text-primary font-semibold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
          >
            Conheça nossos serviços
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;