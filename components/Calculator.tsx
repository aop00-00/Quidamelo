import React, { useState } from 'react';
import { Icon } from './Icon';
import { StorageItem } from '../types';
import { ScrollReveal } from './ScrollReveal';

const items: StorageItem[] = [
    { id: 'cajas', label: 'Cajas', icon: 'view_in_ar', sizeScore: 1 },
    { id: 'bicis', label: 'Bicicletas', icon: 'pedal_bike', sizeScore: 2 },
    { id: 'muebles', label: 'Muebles', icon: 'chair', sizeScore: 5 },
    { id: 'archivos', label: 'Archivos', icon: 'article', sizeScore: 1 },
    { id: 'equipo', label: 'Equipamiento', icon: 'fitness_center', sizeScore: 3 },
    { id: 'inventario', label: 'Inventario', icon: 'inventory', sizeScore: 4 },
];

export const Calculator: React.FC = () => {
  const [selected, setSelected] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setSelected(prev => 
        prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const totalScore = selected.reduce((acc, id) => {
      const item = items.find(i => i.id === id);
      return acc + (item?.sizeScore || 0);
  }, 0);

  const getRecommendation = () => {
      if (totalScore === 0) return null;
      if (totalScore <= 4) return { title: 'Pequeña (Locker)', icon: 'inventory_2' };
      if (totalScore <= 10) return { title: 'Mediana (Walk-in)', icon: 'door_front' };
      return { title: 'Grande (Garage)', icon: 'garage_home' };
  };

  const recommendation = getRecommendation();

  return (
    <section className="w-full py-20 bg-background-light dark:bg-background-dark">
        <div className="max-w-6xl mx-auto px-4 md:px-10">
            <ScrollReveal animation="fade-up" className="text-center mb-12">
                <h2 className="text-3xl md:text-5xl font-black text-text-main dark:text-white tracking-tight mb-4">
                    Encuentra tu espacio en <span className="text-primary">10 segundos</span>
                </h2>
                <p className="text-lg text-text-secondary dark:text-gray-400">
                    Selecciona lo que quieres guardar y te recomendamos el tamaño perfecto.
                </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                
                {/* Selection Area */}
                <ScrollReveal animation="slide-in-left" delay={200} className="h-full">
                    <div className="bg-white dark:bg-card-dark rounded-2xl shadow-xl border border-gray-100 dark:border-white/5 p-6 md:p-8 flex flex-col h-full">
                        <h3 className="text-xl font-bold text-text-main dark:text-white mb-6">
                            ¿Qué vas a guardar?
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 flex-grow">
                            {items.map((item) => {
                                const isSelected = selected.includes(item.id);
                                return (
                                    <button 
                                        key={item.id}
                                        onClick={() => toggleItem(item.id)}
                                        className={`group flex flex-col items-center justify-center p-6 border rounded-xl transition-all duration-200 outline-none ${
                                            isSelected 
                                            ? 'border-primary bg-primary/5 shadow-inner' 
                                            : 'border-gray-200 dark:border-white/10 hover:border-primary hover:bg-gray-50 dark:hover:bg-white/5'
                                        }`}
                                    >
                                        <Icon 
                                            name={item.icon} 
                                            className={`text-4xl mb-3 transition-colors ${isSelected ? 'text-primary' : 'text-gray-400 group-hover:text-primary'}`} 
                                        />
                                        <span className={`font-semibold text-sm ${isSelected ? 'text-primary' : 'text-gray-600 dark:text-gray-300 group-hover:text-primary'}`}>
                                            {item.label}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </ScrollReveal>

                {/* Result Area */}
                <ScrollReveal animation="slide-in-right" delay={200} className="h-full">
                    <div className="bg-white dark:bg-card-dark rounded-2xl shadow-xl border border-gray-100 dark:border-white/5 p-6 md:p-8 flex flex-col h-full relative overflow-hidden">
                        <div className="flex justify-between items-center mb-8 relative z-10">
                            <h3 className="text-xl font-bold text-text-main dark:text-white">Recomendación</h3>
                            <div className="bg-gray-100 dark:bg-black/30 p-1 rounded-lg flex text-xs font-bold">
                                <span className="px-3 py-1 bg-white dark:bg-gray-700 rounded shadow-sm">Mensual</span>
                                <span className="px-3 py-1 text-gray-400">Anual</span>
                            </div>
                        </div>

                        <div className="flex-grow flex flex-col items-center justify-center text-center py-8 relative z-10 transition-all duration-300">
                            {recommendation ? (
                                <div className="animate-fade-in-up">
                                    <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-white mb-6 shadow-lg shadow-primary/30 mx-auto">
                                        <Icon name={recommendation.icon} className="text-5xl" />
                                    </div>
                                    <h4 className="text-2xl font-black text-text-main dark:text-white mb-2">
                                        {recommendation.title}
                                    </h4>
                                    <p className="text-text-secondary dark:text-gray-400 max-w-xs mx-auto">
                                        Espacio suficiente para tus items seleccionados y un poco más.
                                    </p>
                                </div>
                            ) : (
                                 <>
                                    <div className="w-24 h-24 bg-gray-100 dark:bg-white/5 rounded-full flex items-center justify-center text-gray-300 dark:text-gray-600 mb-6">
                                        <Icon name="inbox" className="text-5xl" />
                                    </div>
                                    <p className="text-text-secondary dark:text-gray-400 text-lg max-w-xs">
                                        Selecciona algunos items para ver tu recomendación personalizada.
                                    </p>
                                 </>
                            )}
                        </div>

                        <button 
                            disabled={!recommendation}
                            className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all relative z-10 ${
                                recommendation 
                                ? 'bg-primary hover:bg-primary-hover text-white cursor-pointer shadow-primary/25' 
                                : 'bg-gray-200 dark:bg-white/5 text-gray-400 cursor-not-allowed'
                            }`}
                        >
                            {recommendation ? 'Reservar esta Bodega' : 'Esperando selección...'}
                        </button>
                        
                        {/* Background decoration */}
                        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
                    </div>
                </ScrollReveal>

            </div>
        </div>
    </section>
  );
};