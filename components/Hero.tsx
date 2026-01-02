import React from 'react';
import { ScrollReveal } from './ScrollReveal';

export const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative w-full bg-background-light dark:bg-background-dark pt-12 md:pt-20 pb-12 scroll-mt-28">
      <div className="px-6 md:px-20 lg:px-40 flex flex-col justify-center items-center text-center">
        <ScrollReveal animation="fade-up" duration={1000} className="max-w-[960px] mx-auto">
          <h1 className="text-text-main dark:text-white tracking-tight text-4xl md:text-6xl font-black leading-[1.1] pb-6">
            Más espacio para tu vida <br />
            <span className="text-primary">menos complicaciones</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto pb-8 leading-relaxed">
            La solución de almacenamiento más simple y segura. Accede a tus cosas cuando quieras, sin trámites innecesarios.
          </p>
          <div className="flex justify-center gap-4">
            <button className="rounded-full h-14 px-8 bg-primary hover:bg-primary-hover text-white text-lg font-bold shadow-xl shadow-primary/30 transition-all transform hover:-translate-y-1">
              Ver tamaños y precios
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};