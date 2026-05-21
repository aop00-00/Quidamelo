import React, { useState, useEffect } from 'react';
import { Icon } from './Icon';

interface HeaderProps {
  onLoginClick: () => void;
  onNavigateHome: () => void;
}

const navLinks = [
  { name: 'Inicio', target: '#inicio' },
  { name: 'Tamaños', target: '#tamanos' },
  { name: 'Ubicaciones', target: '#ubicaciones' },
  { name: 'Ayuda', target: '#contacto' },
];

export const Header: React.FC<HeaderProps> = ({ onLoginClick, onNavigateHome }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = React.useRef(0);

  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== 'undefined') {
        const currentScrollY = window.scrollY;

        // Show if scrolling up or at the top
        if (currentScrollY < lastScrollY.current || currentScrollY < 10) {
          setIsVisible(true);
        }
        // Hide if scrolling down and not at the top
        else if (currentScrollY > lastScrollY.current && currentScrollY > 10) {
          setIsVisible(false);
        }

        lastScrollY.current = currentScrollY;
      }
    };

    window.addEventListener('scroll', controlNavbar);

    return () => {
      window.removeEventListener('scroll', controlNavbar);
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    // If navigating to home section, ensure we render the landing page first if we were elsewhere
    onNavigateHome();
    // Allow default behavior to scroll to ID
  };

  return (
    <header className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl bg-white/10 dark:bg-black/20 backdrop-blur-md rounded-full border border-white/20 ring-1 ring-white/10 shadow-lg transition-transform duration-300 ease-in-out ${isVisible ? 'translate-y-0' : '-translate-y-[150%]'}`}>
      <div className="mx-auto flex w-full items-center justify-between px-6 py-3">

        {/* Desktop Nav - Links on left */}
        <div className="hidden md:flex flex-1 items-center">
          <nav className="flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.target}
                onClick={(e) => handleLinkClick(e, link.target)}
                className="text-sm font-medium text-white/90 hover:text-white transition-colors flex items-center gap-2"
              >
                {link.name === 'Inicio' && (
                  <img src="/images/logo.png" alt="Logo" className="w-12 h-12 object-contain invert brightness-0" />
                )}
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 ml-auto">
            <button
              onClick={onLoginClick}
              className="text-sm font-bold text-white/90 hover:text-white transition-colors px-3 py-2"
            >
              Iniciar Sesión
            </button>
            <a
              href="#calculator"
              onClick={onNavigateHome}
              className="flex items-center justify-center rounded-full h-9 px-5 bg-white text-black text-sm font-bold shadow-lg hover:bg-gray-100 transition-all transform hover:scale-105"
            >
              Cotizar
            </a>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-white">
            <Icon name={isMenuOpen ? "close" : "menu"} className="text-2xl" />
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 mt-2 w-full bg-black/95 backdrop-blur-xl rounded-2xl border border-white/10 p-4 shadow-xl flex flex-col gap-4 overflow-hidden">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.target}
              className="text-base font-medium text-white/90 hover:text-white py-3 border-b border-white/10 transition-colors flex items-center gap-3"
              onClick={(e) => {
                setIsMenuOpen(false);
                handleLinkClick(e, link.target);
              }}
            >
              {link.name === 'Inicio' && (
                <img src="/images/logo.png" alt="Logo" className="w-16 h-16 object-contain invert brightness-0" />
              )}
              {link.name}
            </a>
          ))}
          <div className="flex flex-col gap-3 mt-2 border-t border-white/10 pt-4">
            <button
              onClick={() => { setIsMenuOpen(false); onLoginClick(); }}
              className="w-full text-center py-3 text-white/90 hover:text-white font-bold transition-colors"
            >
              Iniciar Sesión
            </button>
            <a
              href="#calculator"
              onClick={() => { setIsMenuOpen(false); onNavigateHome(); }}
              className="w-full rounded-lg h-12 bg-primary hover:bg-primary-hover text-white font-bold transition-colors flex items-center justify-center"
            >
              Cotizar
            </a>
          </div>
        </div>
      )}
    </header>
  );
};