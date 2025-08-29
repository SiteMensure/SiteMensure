import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const menuItems = [
    { label: 'Início', id: 'home' },
    { label: 'Sobre nós', id: 'about' },
    { label: 'Serviços', id: 'services' },
    { label: 'Benefícios', id: 'benefits' },
    { label: 'Contato', id: 'contact' },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-white/20 backdrop-blur-sm'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src="https://i.ibb.co/mVzN5cQN/logo-site.png" 
              alt="Mensure Assessoria e Gestão de Negócios" 
              className="h-10 md:h-12 w-auto"
            />
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`${isScrolled ? 'text-primary' : 'text-white'} hover:text-accent transition-colors duration-200 font-medium`}
              >
                {item.label}
              </button>
            ))}
            <a
              href="https://wa.me/554391504058?text=Olá! Vim através do site da Mensure e gostaria de saber mais sobre os serviços de assessoria contábil."
              target="_blank"
              rel="noopener noreferrer"
              className={`${isScrolled ? 'bg-accent hover:bg-success text-primary' : 'bg-accent hover:bg-success text-primary'} font-semibold px-6 py-2.5 rounded-lg transition-all duration-300 transform hover:scale-105`}
            >
              Fale Conosco
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden ${isScrolled ? 'text-primary' : 'text-white'}`}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-sm">
            <nav className="px-4 py-4 space-y-4">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block text-primary hover:text-accent transition-colors duration-200 font-medium w-full text-left"
                >
                  {item.label}
                </button>
              ))}
              <a
                href="https://wa.me/554391504058?text=Olá! Vim através do site da Mensure e gostaria de saber mais sobre os serviços de assessoria contábil."
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-accent hover:bg-success text-primary font-semibold px-4 py-2 rounded-lg transition-all duration-300 text-center"
              >
                Fale Conosco
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;