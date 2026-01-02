import React, { useState } from 'react';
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

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
      // If navigating to home section, ensure we render the landing page first if we were elsewhere
      onNavigateHome(); 
      // Allow default behavior to scroll to ID
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-gray-100 dark:border-white/10 transition-colors duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        
        {/* Logo */}
        <a 
            href="#inicio" 
            onClick={(e) => handleLinkClick(e, '#inicio')}
            className="flex items-center gap-2 text-text-main dark:text-white cursor-pointer select-none"
        >
          <Icon name="warehouse" className="text-3xl text-primary" filled />
          <h2 className="text-xl font-bold leading-tight tracking-tight">Quidamelo</h2>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex flex-1 justify-end gap-8 items-center">
          <nav className="flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.target}
                onClick={(e) => handleLinkClick(e, link.target)}
                className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>
          
          <div className="flex items-center gap-3">
              <button 
                onClick={onLoginClick}
                className="text-sm font-bold text-gray-600 dark:text-gray-300 hover:text-primary transition-colors px-3 py-2"
              >
                Iniciar Sesión
              </button>
              <button className="flex items-center justify-center rounded-lg h-10 px-6 bg-primary hover:bg-primary-hover text-white text-sm font-bold shadow-lg shadow-primary/20 transition-all transform hover:scale-105">
                Cotizar
              </button>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-text-main dark:text-white">
            <Icon name={isMenuOpen ? "close" : "menu"} className="text-2xl" />
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-background-dark border-b border-gray-100 dark:border-white/10 p-4 shadow-xl flex flex-col gap-4">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.target}
              className="text-base font-medium text-gray-800 dark:text-gray-200 py-2 border-b border-gray-100 dark:border-gray-800"
              onClick={(e) => {
                  setIsMenuOpen(false);
                  handleLinkClick(e, link.target);
              }}
            >
              {link.name}
            </a>
          ))}
          <div className="flex flex-col gap-3 mt-2 border-t border-gray-100 dark:border-gray-800 pt-4">
             <button 
                onClick={() => { setIsMenuOpen(false); onLoginClick(); }}
                className="w-full text-center py-3 text-gray-600 dark:text-gray-300 font-bold"
             >
                Iniciar Sesión
             </button>
             <button className="w-full rounded-lg h-12 bg-primary text-white font-bold">
                Cotizar
             </button>
          </div>
        </div>
      )}
    </header>
  );
};