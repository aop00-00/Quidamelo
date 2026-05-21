import React from 'react';
import { Icon } from './Icon';
import { ScrollReveal } from './ScrollReveal';

const steps = [
  {
    id: '01',
    icon: 'straighten',
    title: 'Cotiza tu espacio',
    desc: 'Consulta nuestras opciones y encuentra el espacio perfecto para tus necesidades.'
  },
  {
    id: '02',
    icon: 'touch_app',
    title: 'Reserva en línea',
    desc: 'Proceso 100% digital, sin papeleos ni esperas. Desde tu celular o computadora.'
  },
  {
    id: '03',
    icon: 'key',
    title: 'Guarda tus cosas',
    desc: 'Accede a tu bodega al instante con tu clave personal segura y exclusiva.'
  },
  {
    id: '04',
    icon: 'verified_user',
    title: 'Nosotros te lo qüidamos',
    desc: 'Trae tus cosas y empieza a disfrutar de más espacio en tu hogar u oficina.'
  }
];

export const StepsSection: React.FC = () => {
  return (
    <section className="bg-primary w-full py-20 md:py-32 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-black opacity-10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

      <div className="px-6 md:px-12 lg:px-24 max-w-[1400px] mx-auto relative z-10">
        <ScrollReveal animation="fade-up" className="text-center mb-20">
          <h2 className="text-white tracking-tight text-3xl md:text-5xl font-bold leading-tight px-4 pb-3">
            Que esa bici estática deje de ser perchero. Aquí te la qüidamos.
          </h2>
          <p className="text-blue-100 text-lg font-medium max-w-2xl mx-auto mt-4">
            Lo importante no siempre se usa, pero se qüida en 4 simples pasos.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-16 gap-x-8">
          {steps.map((step, idx) => (
            <ScrollReveal key={step.id} delay={idx * 150} animation="fade-up" className="h-full">
              <div className="relative flex flex-col group hover:-translate-y-1 transition-transform duration-300 h-full">
                {/* Giant numeral */}
                <div className="absolute -top-14 -left-4 text-[8rem] font-black leading-none text-white/10 select-none giant-numeral pointer-events-none">
                  {step.id}
                </div>

                <div className="relative z-10 pt-4 pl-4">
                  <div className="mb-6 text-white opacity-100 bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center backdrop-blur-sm shadow-inner">
                    <Icon name={step.icon} className="text-4xl" />
                  </div>
                  <h3 className="text-white text-2xl font-bold leading-tight mb-3">
                    {step.title}
                  </h3>
                  <p className="text-blue-50 text-base leading-relaxed opacity-90">
                    {step.desc}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={400} animation="scale-up" className="mt-20 flex justify-center">
          <a
            href="#calculator"
            className="flex items-center gap-2 bg-white text-primary hover:bg-gray-50 font-bold py-4 px-10 rounded-full shadow-xl transition-all hover:gap-3"
          >
            <span>Comenzar ahora</span>
            <Icon name="arrow_forward" className="text-sm font-bold" />
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
};