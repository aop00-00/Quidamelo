import React from 'react';
import { Icon } from './Icon';
import { ScrollReveal } from './ScrollReveal';

const sizes = [
    {
        id: 'medium',
        area: "7m²",
        title: "Estándar",
        subtitle: "La opción favorita",
        dims: "2.5m x 2.8m",
        equivalent: "Depto. 1 Habitación",
        desc: "El equilibrio perfecto. Espacio suficiente para el contenido de una habitación principal o una sala pequeña.",
        price: "$1,200",
        period: "/mes",
        image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&q=80&w=800",
        capacityItems: [
            { icon: "bed", label: "Cama Queen", count: 1 },
            { icon: "chair", label: "Sofá 2 Plazas", count: 1 },
            { icon: "inventory_2", label: "Cajas Grandes", count: 15 },
            { icon: "desk", label: "Escritorio", count: 1 }
        ],
        highlight: true,
        tag: "MÁS POPULAR",
        gridClass: "md:col-span-2 md:row-span-2",
        bgClass: "bg-[#1a212e] text-white"
    },
    {
        id: 'small',
        area: "3m²",
        title: "Básico",
        subtitle: "Locker Personal",
        dims: "1.5m x 2m",
        equivalent: "Closet Walk-in",
        desc: "Ideal para liberar espacio en casa. Maletas, decoración o archivos.",
        price: "$500",
        period: "/mes",
        image: "https://images.unsplash.com/photo-1595846519845-68e298c2edd8?auto=format&fit=crop&q=80&w=600",
        capacityItems: [
            { icon: "inventory_2", label: "Cajas Med.", count: 10 },
            { icon: "pedal_bike", label: "Bicicleta", count: 1 },
            { icon: "sports_golf", label: "Eq. Deportivo", count: 1 }
        ],
        highlight: false,
        gridClass: "md:col-span-1 md:row-span-1",
        bgClass: "bg-white dark:bg-card-dark border border-gray-200 dark:border-white/5"
    },
    {
        id: 'large',
        area: "9m²",
        title: "Master",
        subtitle: "Gran Capacidad",
        dims: "3m x 3m",
        equivalent: "Garage Pequeño",
        desc: "Para mudanzas completas o inventario comercial.",
        price: "$1,800",
        period: "/mes",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=600",
        capacityItems: [
            { icon: "kitchen", label: "Línea Blanca", count: 3 },
            { icon: "chair", label: "Sala en L", count: 1 },
            { icon: "table_restaurant", label: "Comedor", count: 1 }
        ],
        highlight: false,
        gridClass: "md:col-span-1 md:row-span-1",
        bgClass: "bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-white/5"
    }
];

export const Pricing: React.FC = () => {
  return (
    <section id="tamanos" className="w-full px-4 sm:px-6 lg:px-20 py-24 flex justify-center bg-background-light dark:bg-background-dark scroll-mt-28">
        <div className="flex flex-col max-w-[1200px] w-full">
            
            <ScrollReveal animation="fade-up" className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                <div className="max-w-2xl">
                    <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">
                        Guía Visual de Espacios
                    </span>
                    <h2 className="text-4xl md:text-5xl font-black leading-tight tracking-tight text-text-main dark:text-white">
                        ¿Qué cabe en cada bodega?
                    </h2>
                    <p className="text-text-secondary dark:text-gray-400 text-lg mt-4">
                        Olvídate de calcular metros cuadrados. Encuentra la opción que se ajusta a tus cosas.
                    </p>
                </div>
                {/* Legend */}
                <div className="hidden md:flex gap-4 text-sm text-gray-500 dark:text-gray-400 font-medium bg-white dark:bg-white/5 px-4 py-2 rounded-full border border-gray-100 dark:border-white/10">
                    <div className="flex items-center gap-2">
                        <Icon name="check_circle" className="text-primary text-lg" />
                        <span>Altura 2.8m en todas</span>
                    </div>
                </div>
            </ScrollReveal>

            {/* Bento Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(280px,auto)]">
                {sizes.map((item, idx) => (
                    <ScrollReveal 
                        key={item.id} 
                        delay={idx * 100} 
                        animation="scale-up" 
                        className={`${item.gridClass} h-full`}
                    >
                        <div 
                            className={`group relative h-full rounded-[2rem] overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 ${item.bgClass} flex flex-col`}
                        >
                            {/* Image Header / Background */}
                            <div className={`relative w-full ${item.highlight ? 'h-[250px]' : 'h-[180px]'} overflow-hidden`}>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
                                <img 
                                    src={item.image} 
                                    alt={item.title} 
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                
                                <div className="absolute bottom-4 left-6 z-20">
                                    <div className="flex items-baseline gap-1 text-white text-shadow-sm">
                                        <h3 className="text-4xl font-black tracking-tighter">
                                            {item.area}
                                        </h3>
                                        <span className="text-sm font-medium opacity-90 ml-2 bg-white/20 backdrop-blur-md px-2 py-0.5 rounded text-white">
                                            {item.dims}
                                        </span>
                                    </div>
                                    <p className="text-white/90 text-sm font-bold mt-1 flex items-center gap-1">
                                        <Icon name="compare_arrows" className="text-base" /> Equivale a: {item.equivalent}
                                    </p>
                                </div>

                                {item.tag && (
                                    <span className="absolute top-4 right-4 z-20 bg-primary text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg shadow-primary/30">
                                        {item.tag}
                                    </span>
                                )}
                            </div>

                            {/* Content Body */}
                            <div className="p-6 md:p-8 flex flex-col justify-between flex-grow bg-inherit relative z-20">
                                <div>
                                    <div className="flex justify-between items-start mb-3">
                                        <div>
                                            <h4 className={`text-xl font-bold ${item.highlight ? 'text-white' : 'text-text-main dark:text-white'}`}>
                                                {item.title}
                                            </h4>
                                            <p className={`text-sm ${item.highlight ? 'text-gray-300' : 'text-gray-500 dark:text-gray-400'}`}>
                                                {item.subtitle}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Capacity Visualization */}
                                    <div className={`mt-4 mb-6 p-4 rounded-xl ${item.highlight ? 'bg-white/10' : 'bg-gray-50 dark:bg-white/5'}`}>
                                        <span className={`text-[10px] font-bold uppercase tracking-wider block mb-3 ${item.highlight ? 'text-gray-400' : 'text-gray-400'}`}>
                                            Capacidad Estimada:
                                        </span>
                                        <div className="grid grid-cols-2 gap-3">
                                            {item.capacityItems.map((cap, i) => (
                                                <div key={i} className={`flex items-center gap-2 text-xs font-medium ${item.highlight ? 'text-gray-200' : 'text-gray-600 dark:text-gray-300'}`}>
                                                    <Icon name={cap.icon} className={`text-lg ${item.highlight ? 'text-primary' : 'text-primary'}`} />
                                                    <span>
                                                        <span className="font-bold mr-1">{cap.count}</span>
                                                        {cap.label}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    
                                    <p className={`text-sm leading-relaxed mb-6 ${item.highlight ? 'text-gray-300' : 'text-gray-500 dark:text-gray-400'}`}>
                                        {item.desc}
                                    </p>
                                </div>

                                {/* Footer / CTA */}
                                <div className="flex items-center justify-between gap-4 mt-auto pt-4 border-t border-current border-opacity-10">
                                    <div className="flex flex-col">
                                        <span className={`text-2xl font-bold tracking-tight ${item.highlight ? 'text-white' : 'text-text-main dark:text-white'}`}>
                                            {item.price}
                                        </span>
                                        <span className={`text-[10px] uppercase tracking-wider ${item.highlight ? 'text-gray-400' : 'text-gray-500'}`}>
                                            Mensual
                                        </span>
                                    </div>
                                    <button className={`px-5 py-2.5 rounded-lg font-bold text-sm transition-all flex items-center gap-2 ${
                                        item.highlight 
                                        ? 'bg-primary hover:bg-primary-hover text-white shadow-lg shadow-primary/30' 
                                        : 'bg-black/5 dark:bg-white/10 hover:bg-primary hover:text-white text-current dark:text-white'
                                    }`}>
                                        Reservar
                                    </button>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>
                ))}
            </div>
        </div>
    </section>
  );
};