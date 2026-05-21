import React from 'react';
import { Icon } from './Icon';
import { ScrollReveal } from './ScrollReveal';

const location = {
  name: 'Irapuato',
  address: 'Av. Siglo XXI #826, Ejido Lo de Juárez',
  city: 'Irapuato, Gto. México',
  phone: '+52 55 1234 5678',
  hours: 'Lunes a Sábado: 8:00 AM - 8:00 PM',
  image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1000',
  features: ['Acceso Tráiler', 'Muelle de Carga', 'Seguridad Armada']
};

export const LocationSection: React.FC = () => {
  return (
    <section id="ubicaciones" className="w-full py-20 bg-white dark:bg-[#0f1923] scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">

        <ScrollReveal animation="fade-up" className="text-center mb-16">
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">
            Nuestra Ubicación
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-text-main dark:text-white mb-4">
            Visítanos
          </h2>
          <p className="text-text-secondary dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Irapuato, tierra de fresas y de lo bien qüidado. Nuestra instalación está lista para recibirte.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* Información de la ubicación */}
          <ScrollReveal animation="slide-in-left">
            <div className="w-full p-8 rounded-2xl bg-primary text-white border border-primary shadow-xl shadow-primary/20">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon name="location_on" className="text-2xl text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-1">{location.name}</h3>
                  <p className="text-blue-100">{location.address}</p>
                  <p className="text-blue-100">{location.city}</p>
                </div>
              </div>

              <div className="flex flex-col gap-3 mb-6 border-t border-white/20 pt-6">
                <div className="flex items-center gap-3">
                  <Icon name="call" className="text-lg" />
                  <span className="font-medium">{location.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="schedule" className="text-lg" />
                  <span className="font-medium">{location.hours}</span>
                </div>
              </div>

              <div className="border-t border-white/20 pt-6">
                <span className="text-xs font-bold uppercase tracking-wider opacity-80 mb-3 block">Características</span>
                <div className="flex flex-wrap gap-2">
                  {location.features.map((feature, i) => (
                    <span key={i} className="text-sm font-bold px-4 py-2 bg-white/20 rounded-full flex items-center gap-1.5">
                      <Icon name="check" className="text-sm" /> {feature}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=20.720611,-101.338417"
                target="_blank"
                rel="noreferrer"
                className="mt-6 w-full flex items-center justify-center gap-2 py-3 bg-white/20 hover:bg-white/30 rounded-xl font-bold transition-colors"
              >
                <Icon name="directions" className="text-xl" /> Cómo llegar
              </a>
            </div>
          </ScrollReveal>

          {/* Visual / Imagen */}
          <ScrollReveal animation="slide-in-right" className="lg:sticky lg:top-28 h-full min-h-[400px]">
            <div className="relative w-full h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-gray-100 dark:border-white/10 group">
              <div
                className="absolute inset-0 bg-cover bg-center transition-all duration-700 transform"
                style={{ backgroundImage: `url('${location.image}')` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              </div>

              {/* Overlay Content */}
              <div className="absolute bottom-0 left-0 w-full p-8">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform">
                  <h4 className="text-2xl font-black mb-1">{location.name}</h4>
                  <p className="text-sm opacity-80">{location.city}</p>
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