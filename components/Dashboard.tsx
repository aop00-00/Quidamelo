import React, { useState } from 'react';
import { Icon } from './Icon';

interface DashboardProps {
  onLogout: () => void;
}

type Tab = 'resumen' | 'bodega' | 'pagos' | 'soporte';

// Mock Data for Inventory
const inventoryItems = [
    { id: 1, item: 'Cajas de Archivo', category: 'Documentos', dimensions: '40x30x25 cm', qty: 15, date: '12 Oct 2023', status: 'stored' },
    { id: 2, item: 'Bicicleta Montaña', category: 'Deportes', dimensions: '1.80 x 0.60 m', qty: 1, date: '15 Oct 2023', status: 'stored' },
    { id: 3, item: 'Sofá Seccional', category: 'Muebles', dimensions: '2.20 x 0.90 m', qty: 1, date: '15 Oct 2023', status: 'stored' },
    { id: 4, item: 'Decoración Navidad', category: 'Temporada', dimensions: '60x40x40 cm', qty: 4, date: '10 Ene 2024', status: 'stored' },
    { id: 5, item: 'Herramientas', category: 'Varios', dimensions: '50x30x30 cm', qty: 2, date: '20 Feb 2024', status: 'removed' },
];

// Mock Data for Payments
const paymentHistory = [
    { id: 101, date: '15 Oct 2023', concept: 'Renta Mensual - Octubre', amount: '$1,200.00', status: 'paid', invoice: '#' },
    { id: 102, date: '15 Sep 2023', concept: 'Renta Mensual - Septiembre', amount: '$1,200.00', status: 'paid', invoice: '#' },
    { id: 103, date: '15 Ago 2023', concept: 'Renta Mensual - Agosto', amount: '$1,200.00', status: 'paid', invoice: '#' },
    { id: 104, date: '15 Jul 2023', concept: 'Depósito en Garantía', amount: '$1,200.00', status: 'paid', invoice: '#' },
];

export const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<Tab>('resumen');
  const [showCode, setShowCode] = useState(false);
  const [cameraActive, setCameraActive] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // --- Sub-View: Resumen (Original Dashboard) ---
  const renderResumen = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in-up">
        {/* Main Stats Card */}
        <div className="lg:col-span-2 bg-white dark:bg-[#1a212e] rounded-3xl p-6 md:p-8 shadow-sm border border-gray-200 dark:border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10">
                <Icon name="inventory_2" className="text-9xl text-primary" />
            </div>
            
            <h2 className="text-xl font-bold mb-6 relative z-10">Tu Espacio</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 relative z-10">
                <div className="flex flex-col gap-1">
                    <span className="text-gray-400 text-xs font-bold uppercase tracking-wider">Tipo</span>
                    <span className="text-2xl font-black">Estándar</span>
                    <span className="text-sm text-gray-500">7m² (2.5 x 2.8m)</span>
                </div>
                <div className="flex flex-col gap-1">
                    <span className="text-gray-400 text-xs font-bold uppercase tracking-wider">Ubicación</span>
                    <span className="text-2xl font-black">Zona B</span>
                    <span className="text-sm text-gray-500">Pasillo 4, Nivel PB</span>
                </div>
                <div className="flex flex-col gap-1">
                    <span className="text-gray-400 text-xs font-bold uppercase tracking-wider">Estado</span>
                    <div className="flex items-center gap-2 mt-1">
                        <span className="px-3 py-1 bg-green-500/10 text-green-500 rounded-lg text-sm font-bold border border-green-500/20">
                            Activa
                        </span>
                    </div>
                </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100 dark:border-white/5 flex gap-4">
                <button 
                    onClick={() => setActiveTab('bodega')}
                    className="flex-1 bg-gray-50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 text-text-main dark:text-white py-3 rounded-xl font-bold text-sm transition-colors border border-gray-200 dark:border-white/10 flex items-center justify-center gap-2"
                >
                    <Icon name="inventory" className="text-lg" /> Ver Inventario
                </button>
                <button className="flex-1 bg-primary hover:bg-primary-hover text-white py-3 rounded-xl font-bold text-sm transition-colors shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
                    <Icon name="add_circle" className="text-lg" /> Solicitar Más Espacio
                </button>
            </div>
        </div>

        {/* Access Control Card */}
        <div className="bg-gradient-to-br from-[#1a212e] to-black text-white rounded-3xl p-6 md:p-8 shadow-xl shadow-gray-200 dark:shadow-none flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
            
            <div>
                <div className="flex justify-between items-start mb-4">
                    <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                        <Icon name="lock" />
                    </div>
                    <span className="bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">EN LÍNEA</span>
                </div>
                <h3 className="text-lg font-bold mb-1">Código de Acceso</h3>
                <p className="text-gray-400 text-sm">Usa este PIN en la entrada principal.</p>
            </div>

            <div className="my-6">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
                    <span className={`text-3xl font-mono tracking-widest font-bold ${showCode ? 'text-white' : 'text-white/50 blur-sm'}`}>
                        {showCode ? '8492 #' : '•••• #'}
                    </span>
                    <button 
                        onClick={() => setShowCode(!showCode)}
                        className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                    >
                        <Icon name={showCode ? "visibility_off" : "visibility"} />
                    </button>
                </div>
            </div>

            <div className="text-xs text-gray-500 flex items-center gap-1">
                <Icon name="history" className="text-sm" />
                Último acceso: Hoy, 10:42 AM
            </div>
        </div>

        {/* Camera Feed Card */}
        <div className="lg:col-span-2 bg-white dark:bg-[#1a212e] rounded-3xl p-6 shadow-sm border border-gray-200 dark:border-white/5">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold flex items-center gap-2">
                    <Icon name="videocam" className="text-primary" />
                    Cámara en vivo
                </h3>
                <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${cameraActive ? 'bg-red-500 animate-pulse' : 'bg-gray-400'}`}></span>
                        <span className="text-xs font-medium text-gray-500">{cameraActive ? 'GRABANDO' : 'DESCONECTADO'}</span>
                </div>
            </div>
            
            <div className="w-full aspect-video bg-black rounded-2xl overflow-hidden relative group">
                <div className="absolute top-4 left-4 z-10 bg-black/40 backdrop-blur px-2 py-1 rounded text-white text-xs font-mono border border-white/10">
                    CAM-04 | {new Date().toLocaleTimeString()}
                </div>
                
                {cameraActive ? (
                    <>
                        <img 
                            src="https://images.unsplash.com/photo-1590247813693-5541d1c609fd?auto=format&fit=crop&q=80&w=1000" 
                            alt="CCTV Feed" 
                            className="w-full h-full object-cover opacity-80"
                        />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                            <button className="bg-white/10 hover:bg-white/20 backdrop-blur text-white px-4 py-2 rounded-lg border border-white/20 font-bold text-sm flex items-center gap-2">
                                <Icon name="fullscreen" /> Ampliar
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-gray-500">
                            <Icon name="videocam_off" className="text-4xl mb-2" />
                            <span className="text-sm">Señal perdida</span>
                    </div>
                )}
            </div>
        </div>

        {/* Payments Card (Small) */}
        <div className="bg-white dark:bg-[#1a212e] rounded-3xl p-6 shadow-sm border border-gray-200 dark:border-white/5 flex flex-col">
            <h3 className="font-bold flex items-center gap-2 mb-6">
                <Icon name="receipt" className="text-primary" />
                Facturación
            </h3>
            
            <div className="flex-1 flex flex-col gap-4">
                <div className="p-4 bg-gray-50 dark:bg-black/20 rounded-2xl border border-gray-100 dark:border-white/5">
                    <span className="text-xs text-gray-500 font-bold uppercase">Próximo cargo</span>
                    <div className="flex justify-between items-end mt-1">
                        <span className="text-2xl font-black">$1,200</span>
                        <span className="text-sm text-gray-500">15 de Nov</span>
                    </div>
                </div>

                <div>
                    <span className="text-xs text-gray-400 font-bold ml-1 mb-2 block">HISTORIAL RECIENTE</span>
                    <div className="space-y-3">
                        {[
                            { date: '15 Oct', amount: '$1,200', status: 'Pagado' },
                            { date: '15 Sep', amount: '$1,200', status: 'Pagado' },
                        ].map((pay, i) => (
                            <div key={i} className="flex justify-between items-center text-sm">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-green-50 dark:bg-green-900/10 flex items-center justify-center text-green-600">
                                        <Icon name="check" className="text-sm" />
                                    </div>
                                    <span className="font-medium">{pay.date}</span>
                                </div>
                                <span className="text-gray-500">{pay.amount}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            
            <button 
                onClick={() => setActiveTab('pagos')}
                className="mt-6 w-full py-3 border border-gray-200 dark:border-white/10 rounded-xl text-sm font-bold hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
            >
                Ver todas las facturas
            </button>
        </div>
    </div>
  );

  // --- Sub-View: Mi Bodega ---
  const renderMiBodega = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in-up">
        
        {/* Header Section for this Tab */}
        <div className="lg:col-span-3 flex flex-col md:flex-row justify-between items-end gap-4 mb-2">
             <div>
                <h2 className="text-2xl font-black">Mi Bodega B-24</h2>
                <p className="text-gray-500">Gestión de inventario y monitoreo.</p>
             </div>
             <div className="flex gap-2">
                 <button className="px-4 py-2 bg-white dark:bg-[#1a212e] border border-gray-200 dark:border-white/10 rounded-lg text-sm font-bold shadow-sm hover:bg-gray-50 flex items-center gap-2">
                    <Icon name="qr_code" /> Código QR
                 </button>
                 <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary-hover flex items-center gap-2">
                    <Icon name="add" /> Agregar Item
                 </button>
             </div>
        </div>

        {/* Sensor & Capacity Panel */}
        <div className="lg:col-span-2 bg-white dark:bg-[#1a212e] rounded-3xl p-6 border border-gray-200 dark:border-white/5 shadow-sm">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                <Icon name="sensors" className="text-primary" /> Sensores en Vivo
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Temp */}
                <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-2xl flex items-center justify-between border border-blue-100 dark:border-white/5">
                    <div>
                        <span className="text-xs font-bold text-gray-500 uppercase">Temperatura</span>
                        <div className="text-2xl font-black text-blue-600 dark:text-blue-400 mt-1">22.4°C</div>
                    </div>
                    <Icon name="thermostat" className="text-3xl text-blue-500" />
                </div>
                {/* Humidity */}
                <div className="p-4 bg-teal-50 dark:bg-teal-900/10 rounded-2xl flex items-center justify-between border border-teal-100 dark:border-white/5">
                    <div>
                        <span className="text-xs font-bold text-gray-500 uppercase">Humedad</span>
                        <div className="text-2xl font-black text-teal-600 dark:text-teal-400 mt-1">45%</div>
                    </div>
                    <Icon name="water_drop" className="text-3xl text-teal-500" />
                </div>
                {/* Capacity */}
                <div className="p-4 bg-purple-50 dark:bg-purple-900/10 rounded-2xl flex flex-col justify-center border border-purple-100 dark:border-white/5">
                     <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-bold text-gray-500 uppercase">Ocupación</span>
                        <span className="text-xs font-bold text-purple-600">75%</span>
                     </div>
                     <div className="w-full bg-white dark:bg-black/20 rounded-full h-2">
                        <div className="bg-purple-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                     </div>
                </div>
            </div>
        </div>

        {/* Authorized Users */}
        <div className="bg-white dark:bg-[#1a212e] rounded-3xl p-6 border border-gray-200 dark:border-white/5 shadow-sm">
             <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg">Usuarios</h3>
                <button className="text-xs text-primary font-bold hover:underline">Gestionar</button>
             </div>
             
             <div className="space-y-4">
                 <div className="flex items-center gap-3">
                     <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-white/10 flex items-center justify-center font-bold text-gray-600 dark:text-gray-300">YO</div>
                     <div className="flex flex-col">
                         <span className="text-sm font-bold">Alejandro (Tú)</span>
                         <span className="text-[10px] text-green-500 font-bold bg-green-50 dark:bg-green-900/20 px-1.5 rounded w-fit">Administrador</span>
                     </div>
                 </div>
                 <div className="flex items-center gap-3 opacity-70">
                     <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/5 flex items-center justify-center font-bold text-gray-500">MR</div>
                     <div className="flex flex-col">
                         <span className="text-sm font-bold">Maria R.</span>
                         <span className="text-[10px] text-gray-500 font-bold bg-gray-50 dark:bg-white/5 px-1.5 rounded w-fit">Invitado</span>
                     </div>
                 </div>
                 <button className="w-full py-2 border border-dashed border-gray-300 dark:border-white/20 rounded-xl text-gray-400 text-sm font-bold hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2">
                     <Icon name="person_add" /> Agregar Usuario
                 </button>
             </div>
        </div>

        {/* Inventory List (Full Width) */}
        <div className="lg:col-span-3 bg-white dark:bg-[#1a212e] rounded-3xl p-6 md:p-8 border border-gray-200 dark:border-white/5 shadow-sm">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
                <h3 className="font-bold text-xl flex items-center gap-2 w-full md:w-auto">
                    <Icon name="list_alt" className="text-primary" /> Inventario
                </h3>
                <div className="relative w-full md:w-64">
                    <Icon name="search" className="absolute left-3 top-2.5 text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Buscar item..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm"
                    />
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="text-xs text-gray-400 uppercase border-b border-gray-100 dark:border-white/5">
                            <th className="font-bold py-3 pl-2">Item</th>
                            <th className="font-bold py-3">Categoría</th>
                            <th className="font-bold py-3">Dimensiones</th>
                            <th className="font-bold py-3">Cantidad</th>
                            <th className="font-bold py-3">Ingreso</th>
                            <th className="font-bold py-3">Estado</th>
                            <th className="font-bold py-3 text-right pr-2">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm">
                        {inventoryItems.filter(i => i.item.toLowerCase().includes(searchTerm.toLowerCase())).map((item) => (
                            <tr key={item.id} className="group border-b border-gray-50 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                <td className="py-3 pl-2 font-bold text-text-main dark:text-white flex items-center gap-3">
                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${item.status === 'removed' ? 'bg-gray-100 text-gray-400' : 'bg-primary/10 text-primary'}`}>
                                        <Icon name="inventory_2" className="text-lg" />
                                    </div>
                                    {item.item}
                                </td>
                                <td className="py-3 text-gray-500">{item.category}</td>
                                <td className="py-3 text-gray-500 font-mono text-xs">{item.dimensions}</td>
                                <td className="py-3 font-medium">{item.qty}</td>
                                <td className="py-3 text-gray-500">{item.date}</td>
                                <td className="py-3">
                                    {item.status === 'stored' ? (
                                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-green-50 dark:bg-green-900/20 text-green-600 text-xs font-bold">
                                            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Guardado
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-gray-100 dark:bg-white/10 text-gray-500 text-xs font-bold">
                                            Retirado
                                        </span>
                                    )}
                                </td>
                                <td className="py-3 text-right pr-2">
                                    <button className="text-gray-400 hover:text-primary p-1">
                                        <Icon name="edit" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            
            <div className="mt-6 flex justify-between items-center text-xs text-gray-500">
                 <span>Mostrando {inventoryItems.length} items</span>
                 <button className="font-bold hover:text-primary flex items-center gap-1">
                    Ver historial completo <Icon name="arrow_forward" className="text-xs" />
                 </button>
            </div>
        </div>

        {/* Insurance Info */}
        <div className="lg:col-span-3 p-4 bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-white/5 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center text-yellow-600">
                    <Icon name="security" className="text-2xl" />
                </div>
                <div>
                    <h4 className="font-bold text-yellow-800 dark:text-yellow-500">Cobertura de Seguro Activa</h4>
                    <p className="text-sm text-yellow-700/80 dark:text-yellow-600">Tus bienes están protegidos hasta por $50,000 MXN contra robo e incendio.</p>
                </div>
            </div>
            <button className="px-6 py-2 bg-white dark:bg-black/20 text-yellow-700 font-bold text-sm rounded-lg border border-yellow-200 dark:border-white/10 hover:bg-yellow-50 transition-colors">
                Ver Póliza
            </button>
        </div>

    </div>
  );

  // --- Sub-View: Pagos ---
  const renderPagos = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in-up">
        {/* Header */}
        <div className="lg:col-span-3 mb-2">
             <h2 className="text-2xl font-black">Pagos y Facturación</h2>
             <p className="text-gray-500">Administra tus métodos de pago y descarga tus facturas.</p>
        </div>

        {/* Next Payment Card (Hero for this section) */}
        <div className="lg:col-span-2 bg-gradient-to-br from-primary to-blue-600 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-blue-500/20">
            <div className="absolute top-0 right-0 p-8 opacity-10">
                <Icon name="receipt_long" className="text-9xl text-white" />
            </div>
            
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-end gap-6">
                <div>
                    <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur rounded-lg text-xs font-bold mb-4 border border-white/10">
                        PRÓXIMO VENCIMIENTO
                    </span>
                    <h3 className="text-lg opacity-90 mb-1">Renta Bodega B-24</h3>
                    <div className="flex items-baseline gap-2">
                        <span className="text-5xl font-black tracking-tight">$1,200.00</span>
                        <span className="text-xl opacity-80">MXN</span>
                    </div>
                    <p className="mt-2 opacity-90 font-medium">Vence el 15 de Noviembre, 2023</p>
                </div>
                <button className="w-full md:w-auto px-8 py-4 bg-white text-primary font-black rounded-xl shadow-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                    Pagar Ahora <Icon name="arrow_forward" />
                </button>
            </div>
        </div>

        {/* Payment Method Card */}
        <div className="bg-white dark:bg-[#1a212e] rounded-3xl p-6 border border-gray-200 dark:border-white/5 shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-lg">Método de Pago</h3>
                <button className="text-xs text-primary font-bold hover:underline">Cambiar</button>
            </div>
            
            {/* Credit Card Visual */}
            <div className="bg-gray-900 text-white p-5 rounded-2xl relative overflow-hidden mb-6 aspect-[1.58/1] flex flex-col justify-between shadow-lg">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-[40px] -translate-y-1/2 translate-x-1/2"></div>
                
                <div className="flex justify-between items-start">
                     <Icon name="contactless" className="text-2xl opacity-80" />
                     <span className="font-bold italic text-lg">VISA</span>
                </div>
                <div>
                    <div className="flex gap-4 text-xl font-mono tracking-widest mb-2 opacity-90">
                        <span>••••</span><span>••••</span><span>••••</span><span>4242</span>
                    </div>
                    <div className="flex justify-between items-end">
                        <div className="flex flex-col">
                            <span className="text-[8px] opacity-60 uppercase">Titular</span>
                            <span className="text-xs font-bold tracking-wide">ALEJANDRO G.</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[8px] opacity-60 uppercase">Expira</span>
                            <span className="text-xs font-bold tracking-wide">12/25</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-500 justify-center">
                <Icon name="lock" className="text-sm" /> Pagos procesados de forma segura
            </div>
        </div>

        {/* History Table */}
        <div className="lg:col-span-3 bg-white dark:bg-[#1a212e] rounded-3xl p-6 md:p-8 border border-gray-200 dark:border-white/5 shadow-sm">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-xl flex items-center gap-2">
                    <Icon name="history" className="text-primary" /> Historial
                </h3>
                <button className="text-sm font-bold text-gray-500 hover:text-primary flex items-center gap-1">
                    <Icon name="download" /> Descargar Todo
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="text-xs text-gray-400 uppercase border-b border-gray-100 dark:border-white/5">
                            <th className="font-bold py-3 pl-2">Concepto</th>
                            <th className="font-bold py-3">Fecha</th>
                            <th className="font-bold py-3">Monto</th>
                            <th className="font-bold py-3">Estado</th>
                            <th className="font-bold py-3 text-right pr-2">Factura</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm">
                        {paymentHistory.map((pay) => (
                            <tr key={pay.id} className="group border-b border-gray-50 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                <td className="py-4 pl-2 font-bold text-text-main dark:text-white flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900/10 flex items-center justify-center text-primary">
                                        <Icon name="receipt" className="text-sm" />
                                    </div>
                                    {pay.concept}
                                </td>
                                <td className="py-4 text-gray-500">{pay.date}</td>
                                <td className="py-4 font-bold">{pay.amount}</td>
                                <td className="py-4">
                                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-green-50 dark:bg-green-900/20 text-green-600 text-xs font-bold">
                                        <Icon name="check_circle" className="text-xs" filled /> Pagado
                                    </span>
                                </td>
                                <td className="py-4 text-right pr-2">
                                    <button className="text-gray-400 hover:text-primary p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-lg transition-colors">
                                        <Icon name="description" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>

        {/* Invoice Info */}
        <div className="lg:col-span-3 p-6 bg-gray-50 dark:bg-black/20 rounded-2xl border border-gray-200 dark:border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-white dark:bg-white/5 rounded-xl flex items-center justify-center text-gray-400 border border-gray-200 dark:border-white/5">
                     <Icon name="domain" className="text-2xl" />
                 </div>
                 <div>
                     <h4 className="font-bold text-text-main dark:text-white">Datos de Facturación</h4>
                     <p className="text-sm text-gray-500">RFC: XAXX010101000 • Razón Social: Alejandro González</p>
                 </div>
            </div>
            <button className="px-6 py-2.5 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl text-sm font-bold shadow-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                Editar Datos
            </button>
        </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-background-dark text-text-main dark:text-white flex flex-col md:flex-row">
      
      {/* Sidebar */}
      <aside className="bg-white dark:bg-[#1a212e] border-r border-gray-200 dark:border-white/5 w-full md:w-64 flex-shrink-0 flex md:flex-col justify-between md:h-screen fixed md:sticky top-0 bottom-0 z-40 order-2 md:order-1 h-16 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] md:shadow-none">
        <div className="p-6 hidden md:flex items-center gap-2 border-b border-gray-100 dark:border-white/5">
           <Icon name="warehouse" className="text-2xl text-primary" filled />
           <span className="font-black text-xl tracking-tight">Quidamelo</span>
        </div>

        <nav className="flex md:flex-col gap-1 p-2 md:p-4 w-full justify-around md:justify-start">
           {[
             { id: 'resumen', name: 'Resumen', icon: 'dashboard' },
             { id: 'bodega', name: 'Mi Bodega', icon: 'inventory_2' },
             { id: 'pagos', name: 'Pagos', icon: 'receipt_long' },
             { id: 'soporte', name: 'Soporte', icon: 'support_agent' },
           ].map((item) => (
             <button 
                key={item.id}
                onClick={() => setActiveTab(item.id as Tab)}
                className={`flex flex-col md:flex-row items-center gap-1 md:gap-3 p-2 md:px-4 md:py-3 rounded-xl transition-all ${
                    activeTab === item.id 
                    ? 'text-primary bg-primary/10 font-bold' 
                    : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-text-main dark:hover:text-white font-medium'
                }`}
             >
                <Icon name={item.icon} className="text-2xl md:text-xl" />
                <span className="text-[10px] md:text-sm">{item.name}</span>
             </button>
           ))}
        </nav>

        <div className="hidden md:block p-4 border-t border-gray-100 dark:border-white/5">
           <button 
             onClick={onLogout}
             className="flex items-center gap-3 w-full px-4 py-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-colors text-sm font-bold"
           >
              <Icon name="logout" className="text-xl" />
              Cerrar Sesión
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 lg:p-12 pb-24 md:pb-12 order-1 md:order-2 overflow-y-auto">
         
         {/* Top Bar (Mobile) */}
         <div className="md:hidden flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
                <Icon name="warehouse" className="text-2xl text-primary" filled />
                <span className="font-black text-lg">Quidamelo</span>
            </div>
            <button onClick={onLogout} className="text-gray-500">
                <Icon name="logout" />
            </button>
         </div>

         {/* Header */}
         <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
            <div>
               <h1 className="text-3xl font-black mb-1">
                   {activeTab === 'resumen' ? 'Hola, Alejandro 👋' : 
                    activeTab === 'bodega' ? 'Gestión de Inventario' : 
                    activeTab === 'pagos' ? 'Historial de Pagos' : 'Ayuda y Soporte'}
               </h1>
               <p className="text-gray-500 dark:text-gray-400">
                   {activeTab === 'resumen' ? 'Aquí está el estado de tu bodega hoy.' : 
                    activeTab === 'bodega' ? 'Controla lo que guardas y quién accede.' : 
                    activeTab === 'pagos' ? 'Administra tus finanzas.' : 'Gestiona tu cuenta.'}
               </p>
            </div>
            <div className="flex items-center gap-3 bg-white dark:bg-[#1a212e] px-4 py-2 rounded-full border border-gray-200 dark:border-white/5 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white font-bold text-xs">
                    AL
                </div>
                <div className="flex flex-col">
                    <span className="text-xs font-bold">Bodega B-24</span>
                    <span className="text-[10px] text-green-500 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                        Al corriente
                    </span>
                </div>
                <Icon name="expand_more" className="text-gray-400" />
            </div>
         </header>

         {/* Content Switcher */}
         {activeTab === 'resumen' && renderResumen()}
         {activeTab === 'bodega' && renderMiBodega()}
         {activeTab === 'pagos' && renderPagos()}
         {activeTab === 'soporte' && (
             <div className="flex items-center justify-center h-64 text-gray-400">
                 <div className="text-center">
                     <Icon name="support_agent" className="text-4xl mb-2" />
                     <p>Contacta a soporte al +52 55 1234 5678</p>
                 </div>
             </div>
         )}

      </main>
    </div>
  );
};