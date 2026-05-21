import React, { useState, useMemo } from 'react';
import { Icon } from './Icon';
import { ScrollReveal } from './ScrollReveal';
import { CALCULATOR_CATEGORIES, CalculatorItem } from '../data/CalculatorData';

interface CustomItem {
    id: string;
    label: string;
    width: number;  // cm
    height: number; // cm
    depth: number;  // cm
    volume: number; // m³
}

export const Calculator: React.FC = () => {
    const [mode, setMode] = useState<'auto' | 'assisted' | null>(null);
    const [currentCategory, setCurrentCategory] = useState<string>('custom');
    const [inventory, setInventory] = useState<Record<string, number>>({});
    const [showForm, setShowForm] = useState(false);
    const [showCapacityModal, setShowCapacityModal] = useState(false);

    const MAX_VOLUME = 15;

    // Custom items state
    const [customItems, setCustomItems] = useState<CustomItem[]>([]);
    const [customForm, setCustomForm] = useState({ label: '', width: '', height: '', depth: '' });
    const [customFormError, setCustomFormError] = useState('');
    const [customAdded, setCustomAdded] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        zip: ''
    });
    const [isQuoteRevealed, setIsQuoteRevealed] = useState(false);
    const [submissionSuccess, setSubmissionSuccess] = useState(false);

    const updateItem = (itemId: string, delta: number) => {
        // Only block when adding (delta > 0) and already at/above cap
        if (delta > 0 && totalVolume >= MAX_VOLUME) {
            setShowCapacityModal(true);
            return;
        }
        setInventory(prev => {
            const current = prev[itemId] || 0;
            const next = Math.max(0, current + delta);
            if (next === 0) {
                const { [itemId]: _, ...rest } = prev;
                return rest;
            }
            return { ...prev, [itemId]: next };
        });
    };
    const totalVolume = useMemo(() => {
        const inventoryVol = Object.entries(inventory).reduce((acc, [id, count]) => {
            const item = CALCULATOR_CATEGORIES.flatMap(c => c.items).find(i => i.id === id);
            return acc + (item?.volume || 0) * (count as number);
        }, 0);
        const customVol = customItems.reduce((acc, item) => acc + item.volume, 0);
        return Math.min(inventoryVol + customVol, MAX_VOLUME);
    }, [inventory, customItems]);

    const addCustomItem = () => {
        const w = parseFloat(customForm.width);
        const h = parseFloat(customForm.height);
        const d = parseFloat(customForm.depth);
        const label = customForm.label.trim();

        if (!label) { setCustomFormError('Por favor ingresa un nombre para el objeto.'); return; }
        if (isNaN(w) || w <= 0 || isNaN(h) || h <= 0 || isNaN(d) || d <= 0) {
            setCustomFormError('Ingresa medidas válidas y mayores a 0.');
            return;
        }
        setCustomFormError('');
        const volumeM3 = (w / 100) * (h / 100) * (d / 100);

        // Check if adding this custom item would exceed the cap
        if (totalVolume + volumeM3 > MAX_VOLUME) {
            setShowCapacityModal(true);
            return;
        }

        const newItem: CustomItem = {
            id: `custom_${Date.now()}`,
            label,
            width: w,
            height: h,
            depth: d,
            volume: volumeM3,
        };
        setCustomItems(prev => [...prev, newItem]);
        setCustomForm({ label: '', width: '', height: '', depth: '' });
        setCustomAdded(true);
        setTimeout(() => setCustomAdded(false), 2000);
    };

    const removeCustomItem = (id: string) => {
        setCustomItems(prev => prev.filter(i => i.id !== id));
    };


    // Volume thresholds use a 0.6 packing factor (items fill ~60% of gross storage volume).
    // Bodega Pequeña  (3m²):  ~4.3m³ usable → recommend up to 3.5m³
    // Bodega Mediana  (7m²):  ~10.4m³ usable → recommend up to 9m³
    // Bodega Estándar (9m²):  ~13m³ usable   → recommend up to 12m³
    // Bodega Grande  (15m²):  ~21m³ usable   → anything above 12m³
    const recommendation = useMemo(() => {
        if (totalVolume === 0) return null;
        if (totalVolume <= 3.5) return { title: 'Bodega Pequeña (3m²)', size: '1.50m x 2.00m', price: '$500', img: '/images/3mstorage.png' };
        if (totalVolume <= 8) return { title: 'Bodega Mediana (7m²)', size: '2.44m x 3.00m', price: '$1,350', img: '/images/7.23mstorage.png' };
        if (totalVolume <= 12) return { title: 'Bodega Estándar (9m²)', size: '3.00m x 3.00m', price: '$1,800', img: '/images/9mstorage.png' };
        return { title: 'Bodega Grande (15m²)', size: '2.44m x 6.00m', price: '$2,800', img: '/images/14.64mstorage.png' };
    }, [totalVolume]);

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would integrate with an API to send the lead
        console.log('Lead info:', formData);

        // Show success view and reveal price
        setSubmissionSuccess(true);
        setIsQuoteRevealed(true);
    };

    const renderModeSelection = () => (
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
            <button
                onClick={() => setMode('auto')}
                className="group relative bg-white dark:bg-[#1a212e] p-6 md:p-8 rounded-3xl border border-gray-100 dark:border-white/5 shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 text-left overflow-hidden"
            >
                <div className="absolute top-0 right-0 p-8 w-48 h-48 md:w-64 md:h-64 bg-primary/5 rounded-full blur-2xl md:blur-3xl -mr-24 -mt-24 md:-mr-32 md:-mt-32 group-hover:bg-primary/10 transition-colors"></div>

                <div className="relative z-10">
                    <div className="w-14 h-14 md:w-16 md:h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                        <Icon name="calculate" className="text-3xl md:text-4xl" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-black text-text-main dark:text-white mb-2">Auto Cotización</h3>
                    <p className="text-gray-500 dark:text-gray-400 mb-6 font-medium text-sm md:text-base">
                        Yo lo haré usando la calculadora de espacio. Es súper fácil, solo agrega tus artículos.
                    </p>
                    <span className="inline-flex items-center gap-2 text-primary font-bold text-sm md:text-base group-hover:gap-4 transition-all">
                        Ir a la calculadora <Icon name="arrow_forward" />
                    </span>
                </div>
            </button>

            <button
                onClick={() => setMode('assisted')}
                className="group relative bg-white dark:bg-[#1a212e] p-6 md:p-8 rounded-3xl border border-gray-100 dark:border-white/5 shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 text-left overflow-hidden"
            >
                <div className="absolute top-0 right-0 p-8 w-48 h-48 md:w-64 md:h-64 bg-green-500/5 rounded-full blur-2xl md:blur-3xl -mr-24 -mt-24 md:-mr-32 md:-mt-32 group-hover:bg-green-500/10 transition-colors"></div>

                <div className="relative z-10">
                    <div className="w-14 h-14 md:w-16 md:h-16 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-600 mb-6 group-hover:scale-110 transition-transform">
                        <Icon name="support_agent" className="text-3xl md:text-4xl" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-black text-text-main dark:text-white mb-2">Cotización Asistida</h3>
                    <p className="text-gray-500 dark:text-gray-400 mb-6 font-medium text-sm md:text-base">
                        Quiero ayuda personalizada. Mándanos un mensaje por WhatsApp y te guiamos.
                    </p>
                    <span className="inline-flex items-center gap-2 text-green-600 font-bold text-sm md:text-base group-hover:gap-4 transition-all">
                        Contactar asesor <Icon name="chat" />
                    </span>
                </div>
            </button>
        </div>
    );

    const renderCustomItemPanel = () => (
        <div className="bg-white dark:bg-[#1a212e] rounded-2xl border border-primary/20 p-5 md:p-6 shadow-lg animate-fade-in">
            <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                    <Icon name="straighten" className="text-xl" />
                </div>
                <div>
                    <h4 className="font-black text-text-main dark:text-white text-base">Agregar objeto personalizado</h4>
                    <p className="text-gray-400 text-xs mt-0.5">Ingresa las medidas en centímetros</p>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                {/* Name */}
                <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Nombre del objeto</label>
                    <input
                        type="text"
                        placeholder='Ej: Caja de herramientas, Cuadro grande...'
                        value={customForm.label}
                        onChange={e => setCustomForm(f => ({ ...f, label: e.target.value }))}
                        className="w-full px-4 py-2.5 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200 dark:border-white/10 focus:ring-2 focus:ring-primary outline-none text-sm text-text-main dark:text-white placeholder-gray-300"
                    />
                </div>
                {/* Width */}
                <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Ancho (cm)</label>
                    <input
                        type="number" min="1" placeholder="Ej: 80"
                        value={customForm.width}
                        onChange={e => setCustomForm(f => ({ ...f, width: e.target.value }))}
                        className="w-full px-4 py-2.5 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200 dark:border-white/10 focus:ring-2 focus:ring-primary outline-none text-sm text-text-main dark:text-white placeholder-gray-300"
                    />
                </div>
                {/* Height */}
                <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Alto (cm)</label>
                    <input
                        type="number" min="1" placeholder="Ej: 120"
                        value={customForm.height}
                        onChange={e => setCustomForm(f => ({ ...f, height: e.target.value }))}
                        className="w-full px-4 py-2.5 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200 dark:border-white/10 focus:ring-2 focus:ring-primary outline-none text-sm text-text-main dark:text-white placeholder-gray-300"
                    />
                </div>
                {/* Depth */}
                <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Profundidad (cm)</label>
                    <input
                        type="number" min="1" placeholder="Ej: 60"
                        value={customForm.depth}
                        onChange={e => setCustomForm(f => ({ ...f, depth: e.target.value }))}
                        className="w-full px-4 py-2.5 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200 dark:border-white/10 focus:ring-2 focus:ring-primary outline-none text-sm text-text-main dark:text-white placeholder-gray-300"
                    />
                </div>
            </div>

            {customForm.width && customForm.height && customForm.depth &&
                !isNaN(parseFloat(customForm.width)) && !isNaN(parseFloat(customForm.height)) && !isNaN(parseFloat(customForm.depth)) && (
                <div className="mb-4 text-center py-2 px-4 bg-primary/5 rounded-xl border border-primary/10">
                    <span className="text-xs text-gray-500">Volumen calculado: </span>
                    <span className="font-black text-primary text-sm">
                        {((parseFloat(customForm.width)/100) * (parseFloat(customForm.height)/100) * (parseFloat(customForm.depth)/100)).toFixed(3)} m³
                    </span>
                </div>
            )}

            {customFormError && (
                <p className="text-red-500 text-xs mb-3 font-medium">{customFormError}</p>
            )}

            <button
                onClick={addCustomItem}
                className="w-full py-3 bg-primary hover:bg-primary-hover text-white rounded-xl font-bold transition-all hover:scale-105 flex items-center justify-center gap-2 shadow-md shadow-primary/20"
            >
                {customAdded
                    ? <><Icon name="check_circle" className="text-sm" /> ¡Objeto agregado!</>
                    : <><Icon name="add_circle" className="text-sm" /> Agregar al inventario</>
                }
            </button>

            {/* Custom items already added */}
            {customItems.length > 0 && (
                <div className="mt-5 space-y-2">
                    <p className="text-xs font-bold text-gray-400 uppercase mb-2">Objetos personalizados agregados</p>
                    {customItems.map(ci => (
                        <div key={ci.id} className="flex items-center justify-between bg-primary/5 border border-primary/10 rounded-xl px-4 py-2.5">
                            <div>
                                <span className="font-bold text-sm text-text-main dark:text-white block truncate max-w-[180px]">{ci.label}</span>
                                <span className="text-xs text-gray-400">{ci.width}×{ci.height}×{ci.depth} cm · <span className="text-primary font-bold">{ci.volume.toFixed(3)} m³</span></span>
                            </div>
                            <button onClick={() => removeCustomItem(ci.id)} className="text-gray-400 hover:text-red-500 transition-colors ml-3 flex-shrink-0">
                                <Icon name="delete_outline" />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );

    const renderCalculator = () => (
        <div className="grid lg:grid-cols-12 gap-8 items-start animate-fade-in max-w-full">
            {/* Main Interface */}
            <div className="lg:col-span-8 space-y-6 w-full max-w-full overflow-hidden">

                {/* Categories Nav */}
                <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide w-full">
                    {/* Custom tab */}
                    <button
                        onClick={() => setCurrentCategory('custom')}
                        className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold whitespace-nowrap transition-all ${
                            currentCategory === 'custom'
                                ? 'bg-primary text-white shadow-lg shadow-primary/25'
                                : 'bg-white dark:bg-[#1a212e] text-gray-500 hover:bg-gray-50 dark:hover:bg-white/5 border-2 border-dashed border-gray-200 dark:border-white/10'
                        }`}
                    >
                        <Icon name="add_box" className="text-base" />
                        Personalizado
                    </button>
                    {CALCULATOR_CATEGORIES.map(cat => (
                        <button
                            key={cat.id}
                            onClick={() => setCurrentCategory(cat.id)}
                            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold whitespace-nowrap transition-all ${currentCategory === cat.id
                                ? 'bg-primary text-white shadow-lg shadow-primary/25'
                                : 'bg-white dark:bg-[#1a212e] text-gray-500 hover:bg-gray-50 dark:hover:bg-white/5'
                                }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* Custom panel */}
                {currentCategory === 'custom' && renderCustomItemPanel()}

                {/* Items Grid */}
                {currentCategory !== 'custom' && (
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 w-full">
                    {CALCULATOR_CATEGORIES.find(c => c.id === currentCategory)?.items.map(item => {
                        const count = inventory[item.id] || 0;
                        return (
                            <div key={item.id} className={`bg-white dark:bg-[#1a212e] p-3 md:p-4 rounded-2xl border transition-all duration-300 ${count > 0 ? 'border-primary/50 shadow-md' : 'border-gray-100 dark:border-white/5'} overflow-hidden`}>
                                <div className="flex justify-between items-start mb-3">
                                    <div className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center transition-colors ${count > 0 ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-white/5 text-gray-400'}`}>
                                        <Icon name={item.icon} />
                                    </div>
                                    {count > 0 && <span className="font-black text-primary text-lg ml-2">{count}</span>}
                                </div>
                                <h4 className="font-bold text-xs md:text-sm text-text-main dark:text-white mb-3 min-h-[40px] truncate">{item.label}</h4>
                                <div className="flex items-center justify-between bg-gray-50 dark:bg-black/20 rounded-lg p-1">
                                    <button
                                        onClick={() => updateItem(item.id, -1)}
                                        className="w-8 h-8 flex shrink-0 items-center justify-center rounded-md hover:bg-white dark:hover:bg-white/10 text-gray-500 transition-colors disabled:opacity-50"
                                        disabled={count === 0}
                                    >
                                        <Icon name="remove" className="text-sm" />
                                    </button>
                                    <button
                                        onClick={() => updateItem(item.id, 1)}
                                        className="w-8 h-8 flex shrink-0 items-center justify-center rounded-md hover:bg-white dark:hover:bg-white/10 text-primary transition-colors"
                                    >
                                        <Icon name="add" className="text-sm" />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
                )}
            </div>

            {/* Sidebar Summary */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6 w-full max-w-full">
                <div className="bg-white dark:bg-[#1a212e] rounded-2xl md:rounded-3xl p-5 md:p-6 border border-gray-100 dark:border-white/5 shadow-xl shadow-gray-200/50 dark:shadow-none overflow-hidden max-w-full">
                    <h3 className="text-lg font-black text-text-main dark:text-white mb-4 flex items-center gap-2">
                        <Icon name="inventory_2" className="text-primary shrink-0" />
                        Tu Espacio
                    </h3>

                    {totalVolume > 0 ? (
                        <>
                            <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                                {Object.entries(inventory).map(([id, count]) => {
                                    if (count === 0) return null;
                                    const item = CALCULATOR_CATEGORIES.flatMap(c => c.items).find(i => i.id === id);
                                    if (!item) return null;
                                    return (
                                        <div key={id} className="flex justify-between items-center text-sm p-3 bg-gray-50 dark:bg-white/5 rounded-xl">
                                            <div className="flex items-center gap-3">
                                                <span className="font-bold text-primary bg-primary/10 px-2 py-1 rounded-md text-xs">{count}x</span>
                                                <span className="text-gray-600 dark:text-gray-300 font-medium truncate max-w-[150px] sm:max-w-[200px]">{item.label}</span>
                                            </div>
                                            <button onClick={() => updateItem(id, -count)} className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0">
                                                <Icon name="close" className="text-xs" />
                                            </button>
                                        </div>
                                    );
                                })}
                                {customItems.map(ci => (
                                    <div key={ci.id} className="flex justify-between items-center text-sm p-3 bg-primary/5 rounded-xl border border-primary/10">
                                        <div className="flex items-center gap-3">
                                            <span className="font-bold text-primary bg-primary/10 px-2 py-1 rounded-md text-xs"><Icon name="straighten" className="text-xs" /></span>
                                            <span className="text-gray-600 dark:text-gray-300 font-medium truncate max-w-[120px] sm:max-w-[170px]">{ci.label}</span>
                                        </div>
                                        <button onClick={() => removeCustomItem(ci.id)} className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0">
                                            <Icon name="close" className="text-xs" />
                                        </button>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-gray-100 dark:border-white/10 pt-4 mb-6">
                                <div className="flex justify-between items-end mb-2">
                                    <span className="text-gray-500 font-medium text-sm">Volumen Estimado</span>
                                    <span className="text-2xl font-black text-text-main dark:text-white">{totalVolume.toFixed(2)}m³</span>
                                </div>
                                <div className="w-full h-2 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
                                    <div className="h-full bg-primary transition-all duration-500" style={{ width: `${Math.min(100, (totalVolume / 21) * 100)}%` }}></div>
                                </div>
                            </div>

                            {recommendation && (
                                <div className="bg-primary/5 rounded-2xl p-4 border border-primary/10 mb-6 overflow-hidden">
                                    <span className="text-xs font-bold text-primary uppercase mb-1 block">Recomendación</span>
                                    <h4 className="font-bold text-text-main dark:text-white truncate">{recommendation.title}</h4>
                                    <p className="text-sm text-gray-500 mb-2">{recommendation.size}</p>
                                    {isQuoteRevealed ? (
                                        <div className="text-xl font-black text-primary">{recommendation.price}<span className="text-xs font-normal text-gray-400">/mes</span></div>
                                    ) : (
                                        <div className="text-sm font-bold text-gray-400 mt-1 break-words">Completa tus datos para ver precio</div>
                                    )}
                                </div>
                            )}

                            <button
                                onClick={() => setShowForm(true)}
                                className="w-full py-4 bg-primary hover:bg-primary-hover text-white rounded-xl font-bold shadow-lg shadow-primary/25 transition-all hover:scale-105 flex items-center justify-center gap-2"
                            >
                                <span className="truncate">Ver mi cotización</span> <Icon name="arrow_forward" className="flex-shrink-0" />
                            </button>
                        </>
                    ) : (
                        <div className="text-center py-8 text-gray-400">
                            <Icon name="add_shopping_cart" className="text-4xl mb-2 opacity-50" />
                            <p className="text-sm">Agrega artículos para ver el estimado.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );

    const renderAssisted = () => (
        <div className="max-w-md mx-auto text-center animate-fade-in">
            <div className="bg-white dark:bg-[#1a212e] p-8 rounded-3xl shadow-xl border border-gray-100 dark:border-white/5">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                    <Icon name="whatsapp" className="text-4xl" />
                </div>
                <h3 className="text-2xl font-bold text-text-main dark:text-white mb-4">Hablemos por WhatsApp</h3>
                <p className="text-gray-500 mb-8">
                    Uno de nuestros expertos te ayudará a calcular exactamente qué tamaño de bodega necesitas.
                </p>
                <a
                    href="https://wa.me/1234567890"
                    target="_blank"
                    rel="noreferrer"
                    className="block w-full py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-xl font-bold shadow-lg shadow-green-500/25 transition-all hover:scale-105 mb-4"
                >
                    Iniciar Chat
                </a>
                <button
                    onClick={() => setMode(null)}
                    className="text-gray-400 hover:text-text-main text-sm font-medium"
                >
                    Volver a opciones
                </button>
            </div>
        </div>
    );

    const renderForm = () => (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="bg-white dark:bg-[#1a212e] w-full max-w-md p-8 rounded-3xl shadow-2xl relative">
                <button
                    onClick={() => setShowForm(false)}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-white"
                >
                    <Icon name="close" />
                </button>

                {!submissionSuccess ? (
                    <>
                        <h3 className="text-2xl font-bold text-text-main dark:text-white mb-2">Casi listo</h3>
                        <p className="text-gray-500 mb-6 text-sm">Déjanos tus datos para enviarte la cotización detallada de tu bodega ideal.</p>

                        <form onSubmit={handleFormSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Nombre</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full px-4 py-3 bg-gray-50 dark:bg-white/5 rounded-xl border-none focus:ring-2 focus:ring-primary outline-none"
                                    placeholder="Tu nombre completo"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Correo Electrónico</label>
                                <input
                                    type="email"
                                    required
                                    className="w-full px-4 py-3 bg-gray-50 dark:bg-white/5 rounded-xl border-none focus:ring-2 focus:ring-primary outline-none"
                                    placeholder="tucorreo@ejemplo.com"
                                    value={formData.email}
                                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Teléfono</label>
                                <input
                                    type="tel"
                                    required
                                    className="w-full px-4 py-3 bg-gray-50 dark:bg-white/5 rounded-xl border-none focus:ring-2 focus:ring-primary outline-none"
                                    placeholder="55 1234 5678"
                                    value={formData.phone}
                                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>

                            <div className="pt-4">
                                <button type="submit" className="w-full py-4 bg-primary hover:bg-primary-hover text-white rounded-xl font-bold shadow-lg shadow-primary/25 transition-all hover:scale-105">
                                    Recibir Cotización
                                </button>
                            </div>
                        </form>
                    </>
                ) : (
                    <div className="text-center py-8 animate-fade-in">
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 animate-bounce">
                            <Icon name="verified_user" className="text-4xl" />
                        </div>
                        <h3 className="text-2xl font-bold text-text-main dark:text-white mb-2">¡Listo, {formData.name.split(' ')[0]}!</h3>
                        <p className="text-gray-500 mb-8">
                            Hemos calculado el espacio perfecto para ti.
                        </p>

                        {recommendation && (
                            <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10 mb-8 max-w-sm mx-auto">
                                <span className="text-xs font-bold text-primary uppercase mb-2 block">Tu Cotización</span>
                                <h4 className="text-xl font-bold text-text-main dark:text-white mb-1">{recommendation.title}</h4>
                                <div className="text-3xl font-black text-primary mb-2">{recommendation.price}<span className="text-sm font-normal text-gray-400">/mes</span></div>
                                <p className="text-sm text-gray-500">{recommendation.size}</p>
                            </div>
                        )}

                        <button
                            onClick={() => {
                                setShowForm(false);
                                setSubmissionSuccess(false); // Reset for next time if needed
                            }}
                            className="px-8 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold transition-all"
                        >
                            Cerrar y Ver Detalles
                        </button>
                    </div>
                )}
            </div>
        </div>
    );

    return (
        <section id="calculator" className="w-full py-24 bg-gray-50 dark:bg-background-dark relative overflow-hidden min-h-screen">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px]"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <ScrollReveal animation="fade-up" className="text-center mb-16">
                    <span className="text-primary font-bold text-sm tracking-widest uppercase mb-2 block">Calculadora Inteligente</span>
                    <h2 className="text-4xl md:text-5xl font-black text-text-main dark:text-white tracking-tight mb-6">
                        Encuentra tu espacio ideal
                    </h2>
                    <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
                        {!mode ? 'Elige cómo prefieres cotizar tu bodega.' :
                            mode === 'auto' ? 'Selecciona los artículos que vas a guardar.' :
                                'Contáctanos para una asesoría personalizada.'}
                    </p>
                </ScrollReveal>

                {mode && (
                    <div className="mb-8">
                        <button
                            onClick={() => setMode(null)}
                            className="flex items-center gap-2 text-gray-500 hover:text-primary transition-colors font-medium text-sm"
                        >
                            <Icon name="arrow_back" /> Volver al inicio
                        </button>
                    </div>
                )}

                {!mode && renderModeSelection()}
                {mode === 'auto' && renderCalculator()}
                {mode === 'assisted' && renderAssisted()}
                {showForm && renderForm()}
            </div>

            {/* Capacity Max Modal */}
            {showCapacityModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    {/* Overlay */}
                    <div
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={() => setShowCapacityModal(false)}
                    />
                    {/* Modal */}
                    <div className="relative bg-white dark:bg-[#1a212e] rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center z-10 border border-gray-100 dark:border-white/10">
                        <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rounded-2xl flex items-center justify-center mx-auto mb-5">
                            <Icon name="inventory_2" className="text-orange-500 text-3xl" />
                        </div>
                        <h3 className="font-black text-xl mb-2">Capacidad Máxima Alcanzada</h3>
                        <p className="text-gray-500 text-sm mb-2">
                            Has llegado al límite de <span className="font-black text-primary">15m³</span>, el tamaño máximo disponible para una sola bodega.
                        </p>
                        <p className="text-gray-500 text-sm mb-6">
                            Si necesitas más espacio, nuestro equipo puede ayudarte con una solución personalizada.
                        </p>
                        <div className="flex flex-col gap-3">
                            <a
                                href="https://wa.me/524621234567?text=Hola%2C%20necesito%20más%20de%2015m³%20de%20almacenamiento"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm"
                            >
                                <Icon name="chat" /> Contactar a Soporte
                            </a>
                            <button
                                onClick={() => setShowCapacityModal(false)}
                                className="w-full py-3 bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-gray-600 dark:text-gray-300 font-bold rounded-xl transition-colors text-sm"
                            >
                                Entendido
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};