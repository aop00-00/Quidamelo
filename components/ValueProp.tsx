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
                <span className="text-primary font-bold tracking-wider uppercase text-sm">Industrial Clean</span>
                <h2 className="text-text-main dark:text-white text-3xl md:text-5xl font-black leading-tight tracking-tight">
                  Recupera el control de tu hogar u oficina
                </h2>
                <p className="text-text-secondary dark:text-gray-400 text-lg leading-relaxed">
                  Despeja tus ambientes y mantén tus pertenencias seguras sin sacrificar la comodidad. Nuestras instalaciones están diseñadas para ser una extensión natural de tu espacio vital, con la robustez industrial que necesitas.
                </p>
              </div>
              <div className="pt-2">
                <button className="flex items-center gap-2 text-primary font-bold text-lg hover:gap-3 transition-all group">
                  Ver soluciones
                  <Icon name="arrow_forward" className="text-xl group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
           </ScrollReveal>
           
           <ScrollReveal animation="slide-in-right" className="order-1 md:order-2 relative h-[400px] w-full rounded-2xl overflow-hidden shadow-2xl group">
             <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAUQqH-YoqIGGHPNix-rV8iv1LMFsxPV_lzQAFso0MHzoFbD11X2ABbkJ_G5v-oRExq75Y6se-LwrwhSScucllsm5WBzPYYaGLsDc29ZmEw7SfsMqykOa_bFo-7tqAufneJhXMnenf71UHT5j8fm_wKaUzwxj1uh17JD1ul1c_sapxlnTNfNahcMIWhlaii6zEcDbHSabXEhwmcw3pTZcsKK3r7dDsKBgi8MPW6ZkqZfcaki_qJWYu2rl88j6xq6eUnrr44fsOUyQ')" }}
             />
             <div className="absolute inset-0 bg-black/10"></div>
           </ScrollReveal>
        </div>

        {/* 3 Column Features */}
        <div className="flex flex-col gap-12">
            <ScrollReveal animation="fade-up" className="text-center max-w-2xl mx-auto">
                <h2 className="text-text-main dark:text-white text-3xl md:text-4xl font-black leading-tight mb-4">
                    Tu tranquilidad es nuestra prioridad
                </h2>
                <p className="text-text-secondary dark:text-gray-400 text-lg">
                    Infraestructura de clase mundial simplificada para tu uso diario.
                </p>
            </ScrollReveal>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { title: "Seguridad 24/7", icon: "shield_lock", desc: "Monitoreo constante con sistemas de CCTV de última generación y control de acceso." },
                    { title: "Acceso Digital", icon: "phonelink_lock", desc: "Abre tu bodega, gestiona pagos y autoriza visitas desde la palma de tu mano." },
                    { title: "Contratos Flexibles", icon: "contract_edit", desc: "Sin plazos forzosos. Alquila por mes, semana o el tiempo exacto que necesites." }
                ].map((item, idx) => (
                    <ScrollReveal key={idx} delay={idx * 150} animation="fade-up">
                        <div className="group flex flex-col gap-5 p-8 rounded-2xl bg-gray-50 dark:bg-[#1a212e] border border-transparent hover:border-primary/20 transition-all hover:shadow-xl hover:-translate-y-1 h-full">
                            <div className="w-14 h-14 rounded-xl bg-white dark:bg-white/5 flex items-center justify-center text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-colors">
                                <Icon name={item.icon} className="text-3xl" />
                            </div>
                            <div className="flex flex-col gap-2">
                                <h3 className="text-text-main dark:text-white text-xl font-bold">{item.title}</h3>
                                <p className="text-text-secondary dark:text-gray-400 leading-relaxed text-sm">
                                    {item.desc}
                                </p>
                            </div>
                        </div>
                    </ScrollReveal>
                ))}
            </div>
        </div>

      </div>
    </section>
  );
};