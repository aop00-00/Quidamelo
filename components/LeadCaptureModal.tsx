import React, { useState } from 'react';
import { Icon } from './Icon';

interface LeadCaptureModalProps {
    isOpen: boolean;
    onClose: () => void;
    selectedPlan: {
        title: string;
        price: string;
        image: string;
        area: string;
        dims: string;
        billingPeriod: 'monthly' | 'quarterly';
    } | null;
}

interface ContactData {
    firstName: string;
    lastName: string;
    email: string;
    zipCode: string;
}

export const LeadCaptureModal: React.FC<LeadCaptureModalProps> = ({ isOpen, onClose, selectedPlan }) => {
    if (!isOpen || !selectedPlan) return null;

    const [contactData, setContactData] = useState<ContactData>({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        zipCode: ''
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setContactData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = () => {
        // Handle submission
        console.log('Submitting Lead:', { contactData, plan: selectedPlan });
        // Here you would typically send data to backend/email
        setIsSubmitted(true);
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm overflow-y-auto cursor-pointer"
            onClick={onClose}
        >
            <div
                className="bg-white dark:bg-[#1a212e] rounded-3xl w-full max-w-6xl shadow-2xl flex flex-col lg:flex-row overflow-hidden max-h-[90vh] lg:max-h-[800px] cursor-auto"
                onClick={(e) => e.stopPropagation()}
            >

                {/* Left Panel - Summary */}
                <div className="lg:w-1/3 bg-gray-50 dark:bg-white/5 p-8 flex flex-col border-r border-gray-100 dark:border-white/5">
                    <button onClick={onClose} className="lg:hidden mb-4 flex items-center gap-2 text-gray-500 hover:text-gray-900">
                        <Icon name="arrow_back" /> Volver
                    </button>

                    <h3 className="text-xl font-bold text-primary mb-2">Resumen de Reserva</h3>
                    <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-1">{selectedPlan.title}</h2>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">{selectedPlan.dims} ({selectedPlan.area})</p>

                    <div className="mb-8">
                        <img src={selectedPlan.image} alt={selectedPlan.title} className="w-full h-48 object-contain mb-4 rounded-xl bg-white p-4 shadow-sm" />
                        <div className="text-center">
                            <span className="text-sm text-gray-400 uppercase tracking-widest font-bold">
                                {selectedPlan.billingPeriod === 'quarterly' ? 'Mensual (Plan 3+ Meses)' : 'Mensual'}
                            </span>
                        </div>
                    </div>

                    <div className="mt-auto hidden lg:block">
                        <p className="text-xs text-gray-400 text-center leading-relaxed">
                            Máxima flexibilidad, sin compromiso de estancia forzosa.
                        </p>
                    </div>
                </div>

                {/* Right Panel - Form */}
                <div className={`lg:w-2/3 p-6 lg:p-8 overflow-y-auto ${isSubmitted ? 'flex items-center justify-center' : ''}`}>
                    {isSubmitted ? (
                        <div className="text-center animate-fade-in flex flex-col items-center max-w-md mx-auto w-full">
                            <div className="w-20 h-20 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center mb-6">
                                <Icon name="check_circle" className="text-5xl text-green-500" />
                            </div>
                            <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-4">¡Solicitud Enviada!</h3>
                            <p className="text-gray-500 dark:text-gray-400 text-lg mb-8 leading-relaxed">
                                Hemos recibido tus datos correctamente. <br /><br />
                                <strong className="text-primary">Un asesor se comunicará contigo en breve</strong> para afinar los detalles de tu reserva.
                            </p>
                            <button
                                onClick={() => {
                                    setIsSubmitted(false);
                                    onClose();
                                }}
                                className="px-8 py-4 bg-primary hover:bg-primary-hover text-white rounded-xl font-bold text-lg shadow-lg shadow-primary/30 transition-all w-full"
                            >
                                Entendido, gracias
                            </button>
                        </div>
                    ) : (
                        <div className="animate-fade-in w-full pb-8">
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Completa tu información</h3>
                                    <p className="text-gray-500 dark:text-gray-400 text-sm max-w-lg">
                                        Ingresa tus datos para asegurar tu reserva. Te contactaremos enseguida.
                                    </p>
                                </div>
                            </div>

                            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Nombres</label>
                                    <input
                                        type="text"
                                        name="firstName"
                                        value={contactData.firstName}
                                        onChange={handleInputChange}
                                        placeholder="Nombres"
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-white/5 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Apellidos</label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        value={contactData.lastName}
                                        onChange={handleInputChange}
                                        placeholder="Apellidos"
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-white/5 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                    />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Correo electrónico</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={contactData.email}
                                        onChange={handleInputChange}
                                        placeholder="ejemplo@correo.com"
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-white/5 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                    />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Teléfono</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={contactData.phone}
                                        onChange={handleInputChange}
                                        placeholder="(55) 1234 5678"
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-white/5 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                    />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Código Postal</label>
                                    <input
                                        type="text"
                                        name="zipCode"
                                        value={contactData.zipCode}
                                        onChange={handleInputChange}
                                        placeholder="Ej. 02300"
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-white/5 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                    />
                                </div>
                            </form>

                            <div className="mt-6 mb-6">
                                <h4 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Ubicación de la Bodega</h4>
                                <div className="w-full h-36 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700">
                                    <iframe
                                        width="100%"
                                        height="100%"
                                        frameBorder="0"
                                        scrolling="no"
                                        marginHeight={0}
                                        marginWidth={0}
                                        src="https://maps.google.com/maps?q=20.720611,-101.338417&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                        title="Ubicación de la Bodega"
                                    ></iframe>
                                </div>
                                <p className="text-xs text-gray-500 mt-2 text-center">
                                    Av. Siglo XXI #826, Ejido Lo de Juárez, Irapuato, Gto.
                                </p>
                            </div>

                            <div className="mt-4 flex justify-end gap-3">
                                <button
                                    onClick={onClose}
                                    className="px-6 py-4 rounded-xl font-bold text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-all"
                                >
                                    Volver
                                </button>
                                <button
                                    onClick={handleSubmit}
                                    className="px-8 py-4 bg-primary hover:bg-primary-hover text-white rounded-xl font-bold text-lg shadow-lg shadow-primary/30 transition-all flex items-center gap-2"
                                >
                                    Solicitar Información <Icon name="arrow_forward" />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
