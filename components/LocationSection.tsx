import React, { useState } from 'react';
import { Icon } from './Icon';
import { ScrollReveal } from './ScrollReveal';

const locations = [
  {
    id: 'norte',
    name: 'Zona Industrial Norte',
    address: 'Av. Tecnológico 2400, Industrial Vallejo',
    city: 'Ciudad de México, CDMX',
    phone: '+52 55 1234 5678',
    hours: 'Lunes a Sábado: 8:00 AM - 8:00 PM',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1000',
    features: ['Acceso Tráiler', 'Muelle de Carga', 'Seguridad Armada']
  },
  {
    id: 'sur',
    name: 'Sucursal Sur (Perisur)',
    address: 'Blvd. Adolfo López Mateos 4500',
    city: 'Ciudad de México, CDMX',
    phone: '+52 55 8765 4321',
    hours: '24 Horas (Acceso Automatizado)',
    image: 'https://images.unsplash.com/photo-1590247813693-5541d1c609fd?auto=format&fit=crop&q=80&w=1000',
    features: ['Acceso 24/7', 'Climatizado', 'Lockers Personales']
  },
  {
    id: 'centro',
    name: 'Centro Histórico',
    address: 'Calle Bolívar 45, Centro',
    city: 'Ciudad de México, CDMX',
    phone: '+52 55 1122 3344',
    hours: 'Lunes a Domingo: 9:00 AM - 7:00 PM',
    image: 'https://images.unsplash.com/photo-1595246140625-573b715d1128?auto=format&fit=crop&q=80&w=1000',
    features: ['Ubicación Céntrica', 'Elevador de Carga', 'Vigilancia CCTV']
  }
];

export const LocationSection: React.FC = () => {
  const [activeLoc, setActiveLoc] = useState(locations[0]);

  return (
    <section id="ubicaciones" className="w-full py-20 bg-white dark:bg-[#0f1923] scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        
        <ScrollReveal animation="fade-up" className="text-center mb-16">
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">
            Nuestra Cobertura
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-text-main dark:text-white mb-4">
            Encuéntranos cerca de ti
          </h2>
          <p className="text-text-secondary dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Instalaciones estratégicamente ubicadas para facilitar tu logística personal o empresarial.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          
          {/* List / Selector */}
          <div className="flex flex-col gap-4">
            {locations.map((loc, idx) => (
              <ScrollReveal key={loc.id} delay={idx * 100} animation="slide-in-left">
                <button
                  onClick={() => setActiveLoc(loc)}
                  className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 group ${
                    activeLoc.id === loc.id
                      ? 'bg-primary text-white border-primary shadow-xl shadow-primary/20 scale-[1.02]'
                      : 'bg-gray-50 dark:bg-[#1a212e] border-gray-100 dark:border-white/5 text-text-main dark:text-white hover:bg-white dark:hover:bg-white/5 hover:border-primary/30'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className={`text-xl font-bold mb-1 ${activeLoc.id === loc.id ? 'text-white' : 'text-text-main dark:text-white'}`}>
                        {loc.name}
                      </h3>
                      <p className={`text-sm mb-3 ${activeLoc.id === loc.id ? 'text-blue-100' : 'text-gray-500'}`}>
                        {loc.address}
                      </p>
                    </div>
                    {activeLoc.id === loc.id && (
                        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                            <Icon name="arrow_forward" className="text-white" />
                        </div>
                    )}
                  </div>

                  <div className={`flex flex-wrap gap-3 mt-2 ${activeLoc.id === loc.id ? 'text-white/90' : 'text-gray-400'}`}>
                      <div className="flex items-center gap-1.5 text-xs font-medium bg-black/5 dark:bg-white/5 px-2 py-1 rounded">
                          <Icon name="call" className="text-sm" /> {loc.phone}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-medium bg-black/5 dark:bg-white/5 px-2 py-1 rounded">
                          <Icon name="schedule" className="text-sm" /> {loc.hours.split(':')[0]}
                      </div>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>

          {/* Visual / Map Representation */}
          <ScrollReveal animation="slide-in-right" className="lg:sticky lg:top-28 h-full min-h-[400px]">
            <div className="relative w-full h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-gray-100 dark:border-white/10 group">
              
              {/* Background Image (Simulating Map View or Facility View) */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-all duration-700 transform"
                style={{ backgroundImage: `url('${activeLoc.image}')` }}
              >
                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              </div>

              {/* Overlay Content */}
              <div className="absolute bottom-0 left-0 w-full p-8">
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform">
                      <div className="flex items-start justify-between mb-4">
                          <div>
                            <h4 className="text-2xl font-black mb-1">{activeLoc.name}</h4>
                            <p className="text-sm opacity-80">{activeLoc.city}</p>
                          </div>
                          <a 
                             href={`https://maps.google.com/?q=${activeLoc.address}`} 
                             target="_blank" 
                             rel="noreferrer"
                             className="w-12 h-12 bg-primary hover:bg-primary-hover rounded-xl flex items-center justify-center text-white shadow-lg transition-colors"
                             title="Ver en Google Maps"
                          >
                              <Icon name="directions" className="text-2xl" />
                          </a>
                      </div>
                      
                      <div className="border-t border-white/10 pt-4 mt-4">
                          <span className="text-xs font-bold uppercase tracking-wider opacity-70 mb-2 block">Características Destacadas</span>
                          <div className="flex flex-wrap gap-2">
                              {activeLoc.features.map((feature, i) => (
                                  <span key={i} className="text-xs font-bold px-3 py-1 bg-white/20 rounded-full flex items-center gap-1">
                                      <Icon name="check" className="text-xs" /> {feature}
                                  </span>
                              ))}
                          </div>
                      </div>
                  </div>
              </div>

              {/* Floating Pin Animation */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                  <div className="relative">
                      <span className="w-4 h-4 bg-primary rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-ping"></span>
                      <Icon name="location_on" className="text-6xl text-primary drop-shadow-lg relative z-10" filled />
                  </div>
              </div>

            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
};