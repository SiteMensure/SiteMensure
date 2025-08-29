import React from 'react';
import { Target, Users, Zap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image */}
          <div className="relative">
            <img
              src="https://i.ibb.co/HpR2W0dp/Img-pessoas.jpg"
              alt="Equipe moderna e jovem"
              className="rounded-2xl shadow-2xl w-full h-96 object-cover"
            />
            <div className="absolute -bottom-6 -right-6 bg-success p-4 rounded-2xl shadow-xl">
              <Users size={32} className="text-primary" />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <h2 className="font-heading font-bold text-4xl md:text-5xl text-primary mb-4">
                Quem Somos
              </h2>
              <div className="w-20 h-1 bg-accent rounded-full mb-6"></div>
            </div>

            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              A Mensure Assessoria e Gestão de Negócios nasceu com o propósito de descomplicar a contabilidade. 
              Nosso foco é oferecer soluções ágeis, digitais e com linguagem clara para pequenas e médias empresas 
              e profissionais liberais.
            </p>

            {/* Stats/Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
                <div className="bg-accent/10 p-3 rounded-lg">
                  <Target className="text-accent" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-primary">Foco Digital</h4>
                  <p className="text-sm text-gray-600">100% online</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
                <div className="bg-success/10 p-3 rounded-lg">
                  <Zap className="text-success" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-primary">Agilidade</h4>
                  <p className="text-sm text-gray-600">Sem burocracia</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;