import React, { useState } from 'react';
import { Icon } from './Icon';
import { ScrollReveal } from './ScrollReveal';

const faqs = [
  {
    question: "¿Qué servicios ofrece Quidamelo?",
    answer: "Ofrecemos alquiler de mini bodegas personales y comerciales y asesoría experta para optimizar tu espacio."
  },
  {
    question: "¿Cuánto tiempo mínimo puedo rentar?",
    answer: "Nuestros contratos son flexibles. Puedes rentar desde un mes sin plazos forzosos a largo plazo."
  },
  {
    question: "¿Cómo es el proceso de contratación?",
    answer: "Es sencillo: cotiza tu espacio ideal, realiza tu reserva en línea y en un lapso de 5 días hábiles deberás presentarte físicamente en nuestra sucursal con los documentos requeridos para formalizar el contrato. Después de eso, ¡solo guarda tus cosas y nosotros te las qüidamos!"
  },
  {
    question: "¿Tienen seguro para mis cosas?",
    answer: "Sí, todas las rentas incluyen un seguro básico con opción a ampliar la cobertura según el valor de tus bienes."
  },
  {
    question: "¿Puedo cambiar de tamaño de bodega?",
    answer: "¡Por supuesto! Puedes aumentar o reducir tu espacio en cualquier momento según tu necesidad, sujeto a disponibilidad."
  },
  {
    question: "¿Cómo puedo acceder a mi bodega?",
    answer: "Contarás con una llave física personal para entrar a tu bodega cuando lo necesites, durante los horarios de acceso establecidos."
  }
];

export const ContactSection: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section id="contacto" className="w-full py-24 px-4 md:px-10 lg:px-40 bg-gradient-to-b from-background-light to-white dark:from-background-dark dark:to-[#0a1016] relative overflow-hidden scroll-mt-28">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none -translate-x-1/2"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-[1200px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left Column: Info & FAQ */}
          <div className="flex flex-col gap-10">
            <ScrollReveal animation="fade-up">
              <span className="inline-flex items-center gap-2 text-primary font-bold tracking-wider uppercase text-xs mb-4 bg-primary/10 px-3 py-1 rounded-full w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                Contáctanos
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-text-main dark:text-white leading-[1.1] mb-6">
                Hablemos de tus <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">necesidades.</span>
              </h2>
              <p className="text-text-secondary dark:text-gray-400 text-lg leading-relaxed mb-8">
                Hay cosas que se van, otras que se qüidan. Estamos aquí para ayudarte a darle su lugar a lo que te importa.
              </p>

              {/* Contact Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                <div className="bg-white dark:bg-card-dark p-5 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-md transition-all group">
                  <div className="w-10 h-10 bg-blue-50 dark:bg-white/5 rounded-xl flex items-center justify-center text-primary mb-3 group-hover:scale-110 transition-transform">
                    <Icon name="mail" className="text-xl" />
                  </div>
                  <h4 className="font-bold text-text-main dark:text-white mb-1">Escríbenos</h4>
                  <a href="mailto:hello@quidamelo.com" className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors">hello@quidamelo.com</a>
                </div>

                <div className="bg-white dark:bg-card-dark p-5 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-md transition-all group">
                  <div className="w-10 h-10 bg-green-50 dark:bg-white/5 rounded-xl flex items-center justify-center text-green-600 mb-3 group-hover:scale-110 transition-transform">
                    <Icon name="chat" className="text-xl" />
                  </div>
                  <h4 className="font-bold text-text-main dark:text-white mb-1">WhatsApp</h4>
                  <a href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors">+52 55 1234 5678</a>
                </div>
              </div>
            </ScrollReveal>

            {/* Map Card */}
            <ScrollReveal animation="fade-up" delay={100} className="mb-10">
              <div className="bg-white dark:bg-card-dark rounded-3xl overflow-hidden shadow-lg border border-gray-100 dark:border-white/5 relative group">
                <div className="absolute top-4 left-4 z-10 bg-white/90 dark:bg-black/80 backdrop-blur-md px-4 py-2 rounded-xl border border-gray-100 dark:border-white/10 shadow-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    <span className="text-xs font-bold text-text-main dark:text-white">Ubicación</span>
                  </div>
                </div>
                <div className="w-full h-64 md:h-80 grayscale group-hover:grayscale-0 transition-all duration-700">
                  <iframe
                    src="https://maps.google.com/maps?q=20.720611,-101.338417&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Ubicación Quidamelo"
                  ></iframe>
                </div>
                <div className="p-5 flex items-start gap-4 bg-white dark:bg-card-dark relative z-20">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Icon name="location_on" className="text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-text-main dark:text-white mb-1">Visítanos</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                      Av. Siglo XXI #826, Ejido Lo de Juárez, Irapuato, Gto.
                    </p>
                    <a
                      href="https://maps.google.com/?q=20.720611,-101.338417"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-3 text-xs font-bold text-primary hover:text-primary-hover transition-colors"
                    >
                      Ver en Google Maps →
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* FAQ Section */}
            <ScrollReveal animation="fade-up" delay={200}>
              <h3 className="text-xl font-bold text-text-main dark:text-white mb-6 flex items-center gap-2">
                <Icon name="help" className="text-primary" /> Preguntas Frecuentes
              </h3>
              <div className="flex flex-col gap-3">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className={`border border-transparent rounded-xl transition-all duration-300 ${openFaq === index
                      ? 'bg-white dark:bg-card-dark border-gray-200 dark:border-white/10 shadow-lg shadow-gray-200/50 dark:shadow-none'
                      : 'hover:bg-white/50 dark:hover:bg-white/5'
                      }`}
                  >
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full flex justify-between items-center text-left p-4"
                    >
                      <span className={`text-base font-bold transition-colors ${openFaq === index ? 'text-primary' : 'text-text-main dark:text-white'}`}>
                        {faq.question}
                      </span>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${openFaq === index ? 'bg-primary text-white rotate-45' : 'bg-gray-100 dark:bg-white/10 text-gray-400'}`}>
                        <Icon name="add" className="text-xl" />
                      </div>
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 ease-in-out px-4 ${openFaq === index ? 'max-h-40 opacity-100 pb-4' : 'max-h-0 opacity-0'
                        }`}
                    >
                      <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed border-t border-gray-100 dark:border-white/5 pt-3">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Form */}
          <ScrollReveal animation="slide-in-right" delay={300} className="lg:sticky lg:top-24">
            <div className="bg-white dark:bg-[#151b24] p-8 md:p-10 rounded-3xl shadow-2xl shadow-primary/5 border border-gray-100 dark:border-white/5 relative overflow-hidden group">
              {/* Decorative background element */}
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full blur-3xl opacity-50 pointer-events-none group-hover:opacity-70 transition-opacity duration-700"></div>

              <div className="relative z-10">
                <h3 className="text-2xl font-black text-text-main dark:text-white mb-2">
                  ¡Escríbenos hoy mismo!
                </h3>
                <p className="text-text-secondary dark:text-gray-400 text-sm mb-8">
                  Completa el formulario y te responderemos en breve.
                </p>

                <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-text-main dark:text-white ml-1">Tu nombre</label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="Ej. Juan Pérez"
                          className="w-full pl-10 pr-4 py-3 bg-background-light dark:bg-black/30 border border-gray-200 dark:border-white/10 rounded-xl focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all text-text-main dark:text-white placeholder-gray-400 text-sm"
                        />
                        <Icon name="person" className="absolute left-3 top-3.5 text-gray-400 text-lg" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-text-main dark:text-white ml-1">Email</label>
                      <div className="relative">
                        <input
                          type="email"
                          placeholder="tu@email.com"
                          className="w-full pl-10 pr-4 py-3 bg-background-light dark:bg-black/30 border border-gray-200 dark:border-white/10 rounded-xl focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all text-text-main dark:text-white placeholder-gray-400 text-sm"
                        />
                        <Icon name="alternate_email" className="absolute left-3 top-3.5 text-gray-400 text-lg" />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 align-top">
                    <label className="text-xs font-bold text-text-main dark:text-white ml-1">Código Postal</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Ej. 02300"
                        className="w-full pl-10 pr-4 py-3 bg-background-light dark:bg-black/30 border border-gray-200 dark:border-white/10 rounded-xl focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all text-text-main dark:text-white placeholder-gray-400 text-sm"
                      />
                      <Icon name="map" className="absolute left-3 top-3.5 text-gray-400 text-lg" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-text-main dark:text-white ml-1">Celular</label>
                    <div className="relative">
                      <input
                        type="tel"
                        placeholder="Ej. 55 1234 5678"
                        className="w-full pl-10 pr-4 py-3 bg-background-light dark:bg-black/30 border border-gray-200 dark:border-white/10 rounded-xl focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all text-text-main dark:text-white placeholder-gray-400 text-sm"
                      />
                      <Icon name="phone" className="absolute left-3 top-3.5 text-gray-400 text-lg" />
                    </div>
                  </div>


                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-text-main dark:text-white ml-1">¿En qué podemos ayudarte?</label>
                    <textarea
                      rows={4}
                      placeholder="Cuéntanos un poco sobre lo que necesitas guardar..."
                      className="w-full p-4 bg-background-light dark:bg-black/30 border border-gray-200 dark:border-white/10 rounded-xl focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all text-text-main dark:text-white placeholder-gray-400 text-sm resize-none"
                    ></textarea>
                  </div>

                  <div className="flex flex-col gap-3">
                    <label className="text-xs font-bold text-text-main dark:text-white ml-1">Estoy interesado en...</label>
                    <div className="flex flex-wrap gap-2">
                      {['Básico (3m²)', 'Estándar (7m²)', 'Master (9m²)', 'Empresarial (15m²)'].map((option) => (
                        <label key={option} className="cursor-pointer">
                          <input type="checkbox" className="peer sr-only" />
                          <span className="inline-block px-3 py-1.5 rounded-lg border border-gray-200 dark:border-white/10 text-xs font-medium text-gray-600 dark:text-gray-400 bg-white dark:bg-white/5 hover:bg-gray-50 dark:hover:bg-white/10 peer-checked:bg-primary peer-checked:text-white peer-checked:border-primary transition-all select-none">
                            {option}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <button className="mt-4 w-full bg-primary hover:bg-primary-hover text-white font-bold py-4 px-6 rounded-xl shadow-xl shadow-primary/20 transition-all transform hover:-translate-y-1 hover:shadow-primary/30 active:translate-y-0 flex items-center justify-center gap-2 group-hover:gap-3">
                    <span>Enviar mensaje</span>
                    <Icon name="send" className="text-lg transition-transform group-hover:translate-x-1" />
                  </button>

                  <p className="text-center text-[10px] text-gray-400 mt-2">
                    Al enviar este formulario aceptas nuestra política de privacidad.
                  </p>
                </form>
              </div>
            </div>
          </ScrollReveal>
        </div >
      </div >
    </section >
  );
};