import React from 'react';
import { Icon } from './Icon';
import { ScrollReveal } from './ScrollReveal';

export const ValueProp: React.FC = () => {
  return (
    <section className="w-full py-20 px-4 md:px-10 lg:px-40 bg-white dark:bg-background-dark">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-24">

        {/* Top Feature Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <ScrollReveal animation="slide-in-left" className="order-2 md:order-1 flex flex-col gap-6">
            <div className="space-y-4">
              <span className="text-primary font-bold tracking-wider uppercase text-sm">MANIFIESTO QÜIDAMELO</span>
              <h2 className="text-text-main dark:text-white text-3xl md:text-5xl font-black leading-tight tracking-tight">
                Hay cosas que no se tiran, se qüidan.
              </h2>
              <p className="text-text-secondary dark:text-gray-400 text-lg leading-relaxed">
                Cosas con historia, con cariño, o que simplemente 'por si acaso'. Aquí no te vamos a juzgar por guardar esa colección de CD's o la bici estática que ahora es perchero.
              </p>
              <p className="text-text-secondary dark:text-gray-400 text-lg leading-relaxed">
                Somos tu espacio extra. Un lugar sin rollos, pero con candado. Porque sabemos que lo tuyo vale.
              </p>
            </div>
            <div className="pt-2">
              <button
                onClick={() => document.getElementById('tamanos')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-2 text-primary font-bold text-lg hover:gap-3 transition-all group"
              >
                Ver soluciones
                <Icon name="arrow_forward" className="text-xl group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="slide-in-right" className="order-1 md:order-2 relative h-[400px] w-full rounded-2xl overflow-hidden shadow-2xl group">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: "url('/images/premium_storage_manifiesto.png')" }}
            />
            <div className="absolute inset-0 bg-black/10"></div>
          </ScrollReveal>
        </div>



      </div>
    </section>
  );
};