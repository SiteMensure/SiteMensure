import React, { useState } from 'react';
import { Smartphone, Download, Star, Shield, Clock } from 'lucide-react';

const AppSection = () => {
  const [showPopup, setShowPopup] = useState(false);

  const handleDownloadClick = () => {
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
  };

  const features = [
    {
      icon: Clock,
      title: 'Acesso 24/7',
      description: 'Consulte seus dados contábeis a qualquer hora'
    },
    {
      icon: Shield,
      title: 'Segurança Total',
      description: 'Seus dados protegidos com criptografia avançada'
    },
    {
      icon: Star,
      title: 'Interface Intuitiva',
      description: 'Design moderno e fácil de usar'
    }
  ];

  return (
    <>
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left Column - Content */}
            <div className="space-y-8">
              <div>
                <h2 className="font-heading font-bold text-4xl md:text-5xl text-primary mb-4">
                  Nosso Aplicativo
                </h2>
                <div className="w-20 h-1 bg-accent rounded-full mb-6"></div>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Tenha toda a gestão da sua empresa na palma da mão com nosso aplicativo exclusivo
                </p>
              </div>

              <div className="space-y-6">
                <p className="text-lg text-gray-700 leading-relaxed">
                  O app da Mensure foi desenvolvido pensando na praticidade do empresário moderno. 
                  Com ele, você acompanha em tempo real a situação financeira e contábil da sua empresa, 
                  recebe notificações importantes e tem acesso direto à nossa equipe.
                </p>

                {/* Features */}
                <div className="space-y-4">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200">
                      <div className="bg-accent/10 p-2 rounded-lg">
                        <feature.icon className="text-accent" size={20} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-primary mb-1">
                          {feature.title}
                        </h4>
                        <p className="text-gray-600 text-sm">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Download Button */}
                <div className="pt-4">
                  <button
                    onClick={handleDownloadClick}
                    className="group bg-gradient-to-r from-accent to-success hover:from-success hover:to-accent text-primary font-semibold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl flex items-center gap-3"
                  >
                    <Download size={20} />
                    Baixar aplicativo
                    <Smartphone size={18} className="group-hover:rotate-12 transition-transform duration-300" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column - App Image */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-success/20 rounded-3xl blur-2xl transform rotate-6"></div>
                <img
                  src="https://i.ibb.co/39VcGYVD/APP-MENSURE.png"
                  alt="Aplicativo Mensure"
                  className="relative z-10 max-w-xs md:max-w-sm lg:max-w-md w-full h-auto rounded-2xl transform hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popup Modal */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl transform animate-pulse">
            <div className="text-center space-y-6">
              <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <Smartphone className="text-accent" size={32} />
              </div>
              
              <h3 className="font-heading font-bold text-2xl text-primary">
                APP em desenvolvimento
              </h3>
              
              <p className="text-gray-600 text-lg">
                Por favor aguarde!
              </p>
              
              <p className="text-sm text-gray-500">
                Estamos trabalhando para trazer a melhor experiência para você
              </p>

              <button
                onClick={closePopup}
                className="w-full bg-accent hover:bg-success text-primary font-semibold px-6 py-3 rounded-xl transition-all duration-300"
              >
                Entendi
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AppSection;