import React from 'react';
import { Icon } from './Icon';
import { ScrollReveal } from './ScrollReveal';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-background-dark text-white border-t border-white/5 relative overflow-hidden">
      
      {/* Newsletter Section */}
      <div className="relative border-b border-white/5 bg-[#181211] dark:bg-black/20">
         <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-primary/5 to-transparent pointer-events-none"></div>
         <ScrollReveal animation="fade-in" className="max-w-[1200px] mx-auto px-6 py-16 relative z-10">
             <div className="flex flex-col md:flex-row items-center justify-between gap-10">
                 <div className="text-center md:text-left max-w-lg">
                     <h2 className="text-2xl md:text-3xl font-black mb-3">
                         ¿Necesitas más espacio?
                     </h2>
                     <p className="text-gray-400">
                        Recibe ofertas exclusivas para nuestras mini bodegas y consejos de organización.
                     </p>
                 </div>
                 <div className="w-full max-w-md">
                     <form className="flex flex-col sm:flex-row gap-2" onSubmit={(e) => e.preventDefault()}>
                         <div className="relative flex-grow">
                             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                                 <Icon name="mail" />
                             </div>
                             <input 
                                type="email" 
                                placeholder="Tu correo electrónico..." 
                                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-primary focus:ring-1 focus:ring-primary text-white placeholder-gray-500 transition-all outline-none"
                             />
                         </div>
                         <button className="bg-primary hover:bg-primary-hover text-white font-bold py-3 px-6 rounded-lg transition-colors shadow-lg shadow-primary/20 flex items-center justify-center gap-2 whitespace-nowrap">
                             Suscribirse
                         </button>
                     </form>
                     <p className="text-gray-600 text-xs mt-3 text-center sm:text-left">
                        Al suscribirte aceptas nuestra política de privacidad.
                     </p>
                 </div>
             </div>
         </ScrollReveal>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            <div className="flex flex-col gap-6">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white">
                        <Icon name="warehouse" filled />
                    </div>
                    <span className="text-2xl font-bold tracking-tight">Quidamelo</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                    Soluciones de almacenamiento seguro y flexible para tu hogar o negocio. Recupera tu espacio con confianza.
                </p>
                <div className="flex gap-4">
                    {['public', 'share', 'thumb_up'].map(icon => (
                        <a key={icon} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all">
                            <Icon name={icon} className="text-xl" />
                        </a>
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-4">
                <h3 className="font-bold text-lg text-white">Navegación</h3>
                <ul className="flex flex-col gap-3">
                    {['Inicio', 'Bodegas', 'Cotizar', 'Nosotros'].map(item => (
                        <li key={item}>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm flex items-center gap-2">
                                <Icon name="chevron_right" className="text-base" /> {item}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="flex flex-col gap-4">
                <h3 className="font-bold text-lg text-white">Legal</h3>
                <ul className="flex flex-col gap-3">
                    {['Política de Privacidad', 'Términos de Servicio', 'Preguntas Frecuentes', 'Reglamento Interno'].map(item => (
                        <li key={item}>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">
                                {item}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="flex flex-col gap-4">
                <h3 className="font-bold text-lg text-white">Contacto</h3>
                <ul className="flex flex-col gap-4">
                    <li className="flex items-start gap-3">
                        <Icon name="location_on" className="text-primary" />
                        <div className="flex flex-col">
                            <span className="text-sm font-medium">Oficina Principal</span>
                            <span className="text-gray-400 text-sm">Av. Principal 123, Zona Industrial<br/>Ciudad de México</span>
                        </div>
                    </li>
                    <li className="flex items-center gap-3">
                        <Icon name="call" className="text-primary" />
                        <a href="tel:+525512345678" className="text-gray-400 hover:text-white text-sm">+52 55 1234 5678</a>
                    </li>
                    <li className="flex items-center gap-3">
                        <Icon name="mail" className="text-primary" />
                        <a href="mailto:contacto@quidamelo.com" className="text-gray-400 hover:text-white text-sm">contacto@quidamelo.com</a>
                    </li>
                </ul>
            </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
                © 2024 Quidamelo. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-6">
                <span className="text-gray-500 text-xs flex items-center gap-1">
                    <Icon name="lock" className="text-sm" /> Pago Seguro
                </span>
                <span className="text-gray-500 text-xs flex items-center gap-1">
                    <Icon name="verified_user" className="text-sm" /> Datos Protegidos
                </span>
            </div>
        </div>
      </div>
    </footer>
  );
};