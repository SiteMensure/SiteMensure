import React from 'react';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { label: 'Início', id: 'home' },
    { label: 'Sobre', id: 'about' },
    { label: 'Serviços', id: 'services' },
    { label: 'Contato', id: 'contact' }
  ];

  return (
    <footer className="bg-primary py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center space-y-6">
          {/* Logo */}
          <img 
            src="https://i.ibb.co/pvmxQcvS/logo-rodap.png" 
            alt="Mensure Assessoria e Gestão de Negócios" 
            className="h-12 w-auto"
          />

          {/* Quick Links */}
          <nav className="flex flex-wrap justify-center gap-8">
            {quickLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-gray-300 hover:text-success transition-colors duration-200 font-medium"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Divider */}
          <div className="w-full max-w-2xl h-px bg-gray-600"></div>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-gray-300 text-sm">
              © 2024 Mensure Assessoria e Gestão de Negócios – Todos os direitos reservados.
            </p>
            <p className="text-gray-400 text-xs mt-2">
              Desenvolvido com dedicação para simplificar sua contabilidade
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;