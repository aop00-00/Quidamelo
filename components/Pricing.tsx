import React from 'react';
import { Icon } from './Icon';
import { ScrollReveal } from './ScrollReveal';

const sizes = [
    {
        id: 'small',
        area: "3m²",
        title: "Básico",
        subtitle: "Locker Personal",
        dims: "1.50m x 2.00m",
        equivalent: "Closet Walk-in",
        desc: "Ideal para liberar espacio en casa. Maletas, decoración o archivos.",
        price: 500,
        period: "/mes",
        image: "/images/3mstorage.png",
        capacityItems: [
            { icon: "inventory_2", label: "Cajas Med.", count: 10 },
            { icon: "pedal_bike", label: "Bicicleta", count: 1 },
            { icon: "sports_golf", label: "Eq. Deportivo", count: 1 }
        ],
        highlight: false,
        totalUnits: 16,
        gridClass: "md:col-span-1 md:row-span-1",
        bgClass: "bg-primary/5 dark:bg-primary/10 border border-primary/10 dark:border-white/5"
    },
    {
        id: 'medium',
        area: "7m²",
        title: "Estándar",
        subtitle: "La opción versátil",
        dims: "2.44m x 3.00m",
        equivalent: "Habitación Mediana",
        desc: "Espacio perfecto para mudanzas parciales o inventario de negocio Pyme.",
        price: 1350,
        period: "/mes",
        image: "/images/7.23mstorage.png",
        capacityItems: [
            { icon: "bed", label: "Cama Queen", count: 1 },
            { icon: "chair", label: "Sofá 2 Plazas", count: 1 },
            { icon: "inventory_2", label: "Cajas Grandes", count: 20 },
            { icon: "desk", label: "Escritorio", count: 1 }
        ],
        highlight: true,
        tag: "MÁS POPULAR",
        totalUnits: 18,
        gridClass: "md:col-span-1 md:row-span-1",
        bgClass: "bg-[#1a212e] text-white"
    },
    {
        id: 'large',
        area: "9m²",
        title: "Master",
        subtitle: "Maximizando espacio",
        dims: "3.00m x 3.00m",
        equivalent: "Garage Pequeño",
        desc: "Capacidad para el menaje de un departamento de 2 habitaciones.",
        price: 1800,
        period: "/mes",
        image: "/images/9mstorage.png",
        capacityItems: [
            { icon: "kitchen", label: "Línea Blanca", count: 3 },
            { icon: "chair", label: "Sala en L", count: 1 },
            { icon: "table_restaurant", label: "Comedor 6 sillas", count: 1 }
        ],
        highlight: false,
        totalUnits: 18,
        gridClass: "md:col-span-1 md:row-span-1",
        bgClass: "bg-primary/5 dark:bg-primary/10 border border-primary/10 dark:border-white/5"
    },
    {
        id: 'xl',
        area: "15m²",
        title: "Empresarial",
        subtitle: "Gran Almacén",
        dims: "2.44m x 6.00m",
        equivalent: "Local Comercial",
        desc: "La solución definitiva para empresas o grandes mudanzas residenciales.",
        price: 2800,
        period: "/mes",
        image: "/images/14.64mstorage.png",
        capacityItems: [
            { icon: "pallet", label: "Tarimas", count: 6 },
            { icon: "shelves", label: "Estanterías", count: 4 },
            { icon: "inventory_2", label: "Inventario Masivo", count: 1 }
        ],
        highlight: false,
        tag: "EXCLUSIVA (Solo 2)",
        totalUnits: 2,
        gridClass: "md:col-span-1 md:row-span-1",
        bgClass: "bg-primary/5 dark:bg-primary/10 border border-primary/10 dark:border-white/5"
    }
];

import { LeadCaptureModal } from './LeadCaptureModal';

export const Pricing: React.FC = () => {
    const [billingCycles, setBillingCycles] = React.useState<Record<string, 'monthly' | 'quarterly'>>({});
    const [modalOpen, setModalOpen] = React.useState(false);
    const [selectedPlan, setSelectedPlan] = React.useState<any>(null);

    const toggleBilling = (id: string, cycle: 'monthly' | 'quarterly') => {
        setBillingCycles(prev => ({ ...prev, [id]: cycle }));
    };

    const getPrice = (basePrice: any, cycle: 'monthly' | 'quarterly') => {
        const priceNum = typeof basePrice === 'number' ? basePrice : parseFloat(basePrice.replace(/[^0-9.]/g, ''));
        if (cycle === 'quarterly') {
            return priceNum * 0.75;
        }
        return priceNum;
    };

    const handleReserve = (item: any) => {
        const cycle = billingCycles[item.id] || 'monthly';
        const finalPrice = getPrice(item.price, cycle);

        setSelectedPlan({
            ...item,
            price: `$${finalPrice.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`,
            billingPeriod: cycle
        });
        setModalOpen(true);
    };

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
                </ScrollReveal>

                {/* Bento Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 auto-rows-[minmax(280px,auto)]">
                    {sizes.map((item, idx) => {
                        const currentCycle = billingCycles[item.id] || 'monthly';
                        const displayPrice = getPrice(item.price, currentCycle).toLocaleString('es-MX', { minimumFractionDigits: 2 });

                        return (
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

                                            {/* Billing Toggle */}
                                            <div className={`flex p-1 rounded-lg mb-4 ${item.highlight ? 'bg-black/20' : 'bg-gray-100 dark:bg-white/10'}`}>
                                                <button
                                                    onClick={() => toggleBilling(item.id, 'monthly')}
                                                    className={`flex-1 text-xs font-bold py-2 rounded-md transition-all ${currentCycle === 'monthly'
                                                        ? (item.highlight ? 'bg-primary text-white shadow-md' : 'bg-white shadow-sm text-primary')
                                                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'}`}
                                                >
                                                    Mes a Mes
                                                </button>
                                                <button
                                                    onClick={() => toggleBilling(item.id, 'quarterly')}
                                                    className={`flex-1 text-xs font-bold py-2 rounded-md transition-all flex items-center justify-center gap-1 ${currentCycle === 'quarterly'
                                                        ? (item.highlight ? 'bg-white text-primary shadow-md' : 'bg-primary shadow-sm text-white')
                                                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'}`}
                                                >
                                                    3+ Meses <span className="text-[10px] bg-red-500 text-white px-1 rounded">-25%</span>
                                                </button>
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
                                                <div className="flex items-baseline gap-1">
                                                    <span className={`text-xl font-bold tracking-tight ${item.highlight ? 'text-white' : 'text-text-main dark:text-white'}`}>
                                                        Cotizar
                                                    </span>
                                                </div>
                                                <span className={`text-[10px] uppercase tracking-wider ${item.highlight ? 'text-gray-400' : 'text-gray-500'}`}>
                                                    Reserva inmediata
                                                </span>
                                            </div>
                                            <button
                                                onClick={() => handleReserve(item)}
                                                className={`px-5 py-2.5 rounded-lg font-bold text-sm transition-all flex items-center gap-2 ${item.highlight
                                                    ? 'bg-primary hover:bg-primary-hover text-white shadow-lg shadow-primary/30'
                                                    : 'bg-black/5 dark:bg-white/10 hover:bg-primary hover:text-white text-current dark:text-white'
                                                    }`}>
                                                Cotizar
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </ScrollReveal>
                        )
                    })}
                </div>
            </div>

            <LeadCaptureModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                selectedPlan={selectedPlan}
            />
        </section>
    );
};