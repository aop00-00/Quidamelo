import React, { useState } from 'react';
import { Icon } from './Icon';

interface AdminDashboardProps {
    onLogout: () => void;
}

type Tab = 'overview' | 'map';

// Facility layout based on actual floor plan (1ra Fase)
// Row A (top):    28 units × 9m²  (3.00m × 3.00m)
// Row B (middle): 6 units × 3m²  (columna izquierda, apiladas)
//                 16 units × 7m²  (2.44m × 3.00m)
//                  4 units × 15m² (4.32m × 3.00m, intercaladas)
// Row C (bottom): 28 units × 9m²  (2.95m × 3.00m)

type UnitStatus = 'available' | 'occupied' | 'reserved' | 'maintenance' | 'late';
type UnitRow = 'A' | 'B-small' | 'B-mid' | 'C';

interface FacilityUnit {
    id: string;
    row: UnitRow;
    size: string;
    status: UnitStatus;
    tenant: string | null;
    endDate: string;
    lastPayment: string;
}

const randomStatus = (seed: number): UnitStatus => {
    const pool: UnitStatus[] = ['occupied', 'occupied', 'occupied', 'available', 'available', 'reserved', 'maintenance', 'late'];
    return pool[seed % pool.length];
};

const makeUnits = (): FacilityUnit[] => {
    const units: FacilityUnit[] = [];
    let counter = 100;

    // Row A — 28 × 9m²
    for (let i = 0; i < 28; i++) {
        const status = i === 6 ? 'late' : randomStatus(i * 3);
        units.push({ id: `A-${counter++}`, row: 'A', size: '9m²', status, tenant: status !== 'available' ? 'Inquilino' : null, endDate: '15 Mar 2025', lastPayment: '15 Feb 2025' });
    }

    // Row B-small — 6 × 3m² (left column)
    counter = 200;
    for (let i = 0; i < 6; i++) {
        const status = randomStatus(i * 7 + 1);
        units.push({ id: `S-${counter++}`, row: 'B-small', size: '3m²', status, tenant: status !== 'available' ? 'Inquilino' : null, endDate: '15 Mar 2025', lastPayment: '15 Feb 2025' });
    }

    // Row B-mid — mix of 7m² and 15m² (4 units of 15m² at positions 4, 9, 14, 19)
    counter = 300;
    const largePositions = new Set([4, 9, 14, 19]);
    for (let i = 0; i < 20; i++) {
        const isLarge = largePositions.has(i);
        const size = isLarge ? '15m²' : '7m²';
        const status = i === 11 ? 'late' : randomStatus(i * 5 + 2);
        units.push({ id: `M-${counter++}`, row: 'B-mid', size, status, tenant: status !== 'available' ? 'Inquilino' : null, endDate: '15 Mar 2025', lastPayment: '15 Feb 2025' });
    }

    // Row C — 28 × 9m²
    counter = 400;
    for (let i = 0; i < 28; i++) {
        const status = i === 15 ? 'late' : randomStatus(i * 4 + 3);
        units.push({ id: `C-${counter++}`, row: 'C', size: '9m²', status, tenant: status !== 'available' ? 'Inquilino' : null, endDate: '15 Mar 2025', lastPayment: '15 Feb 2025' });
    }

    return units;
};

const facilityUnits = makeUnits();

// Mock Data for Finances
const financialData = {
    monthlyStats: [
        { month: 'Jun', income: 38000, expense: 12000 },
        { month: 'Jul', income: 39500, expense: 11500 },
        { month: 'Ago', income: 41000, expense: 14000 },
        { month: 'Sep', income: 42500, expense: 12000 },
        { month: 'Oct', income: 44000, expense: 11000 },
        { month: 'Nov', income: 45200, expense: 12500 },
    ],
    latePayers: [
        { id: 1, name: 'Roberto Gómez', unit: 'B-112', amount: 1200, daysLate: 5 },
        { id: 2, name: 'Lucía Méndez', unit: 'B-104', amount: 1200, daysLate: 12 },
        { id: 3, name: 'Carlos Slim (Fake)', unit: 'B-129', amount: 3600, daysLate: 2 },
    ],
    transactions: [
        { id: 'TX-901', tenant: 'Juan Pérez', unit: 'B-101', amount: 1200, date: 'Hoy, 10:30 AM', method: 'Tarjeta', status: 'completed' },
        { id: 'TX-902', tenant: 'Maria R.', unit: 'B-105', amount: 1800, date: 'Ayer, 4:15 PM', method: 'Transferencia', status: 'completed' },
        { id: 'TX-903', tenant: 'Empresa ACME', unit: 'B-200', amount: 3600, date: 'Ayer, 2:00 PM', method: 'Tarjeta', status: 'completed' },
        { id: 'TX-904', tenant: 'Pedro S.', unit: 'B-102', amount: 1200, date: '12 Nov', method: 'Efectivo', status: 'pending' },
    ]
};

// Mock Data for Active Reservations (leads from calculator)
const activeReservations = [
    { id: 'RES-001', name: 'Ana López', email: 'ana.lopez@email.com', phone: '55 8821 3490', bodega: 'Bodega Pequeña (3m²)', price: '$500/mes', date: 'Hoy, 09:15 AM' },
    { id: 'RES-002', name: 'Carlos Ruiz', email: 'carlos.ruiz@gmail.com', phone: '55 4412 7730', bodega: 'Bodega Mediana (7m²)', price: '$1,350/mes', date: 'Hoy, 11:40 AM' },
    { id: 'RES-003', name: 'Fernanda Torres', email: 'ftorres@outlook.com', phone: '55 9903 2210', bodega: 'Bodega Estándar (9m²)', price: '$1,800/mes', date: 'Ayer, 3:22 PM' },
    { id: 'RES-004', name: 'Miguel Ángel Soto', email: 'masoto@empresa.mx', phone: '55 1234 5678', bodega: 'Bodega Grande (15m²)', price: '$2,800/mes', date: 'Ayer, 5:08 PM' },
];

// Mock Data for Real-Time Activity
const realTimeActivities = [
    { id: 'LOG-8821', unit: 'B-101', action: 'Acceso Concedido (PIN)', time: '10:45 AM', user: 'Juan Pérez', status: 'success' },
    { id: 'LOG-8820', unit: 'B-105', action: 'Puerta Cerrada', time: '10:32 AM', user: 'Maria R.', status: 'info' },
    { id: 'LOG-8819', unit: 'Pasillo 4', action: 'Sensor Movimiento', time: '10:28 AM', user: 'Sistema', status: 'warning' },
    { id: 'LOG-8818', unit: 'B-112', action: 'Intento Acceso (Bloqueado)', time: '10:15 AM', user: 'Roberto Gómez', status: 'error' },
    { id: 'LOG-8817', unit: 'Entrada Principal', action: 'Vehículo Salida', time: '10:05 AM', user: 'Juan Pérez', status: 'info' },
    { id: 'LOG-8816', unit: 'B-204', action: 'Acceso Concedido (APP)', time: '09:52 AM', user: 'Lucía Méndez', status: 'success' },
    { id: 'LOG-8815', unit: 'B-310', action: 'Alarma Desactivada', time: '09:40 AM', user: 'Carlos Ruiz', status: 'success' },
    { id: 'LOG-8814', unit: 'B-101', action: 'Acceso Concedido (PIN)', time: '09:12 AM', user: 'Juan Pérez', status: 'success' },
];

// Mock Data for Expedientes
const expedientesData: Record<string, {
    name: string; email: string; phone: string; curp: string;
    startDate: string; endDate: string; monthlyRate: string;
    depositPaid: string; contractStatus: string;
    payments: { month: string; amount: string; date: string; method: string; status: string }[];
    accesses: { date: string; time: string; action: string; method: string }[];
    notes: string;
}> = {
    default: {
        name: 'Inquilino Ejemplo', email: 'inquilino@email.com', phone: '462 123 4567',
        curp: 'INEJ900101HGTXXX01', startDate: '01 Ene 2025', endDate: '31 Dic 2025',
        monthlyRate: '$1,200/mes', depositPaid: '$2,400', contractStatus: 'Activo',
        payments: [
            { month: 'Mar 2025', amount: '$1,200', date: '05 Mar 2025', method: 'Transferencia', status: 'paid' },
            { month: 'Feb 2025', amount: '$1,200', date: '03 Feb 2025', method: 'Tarjeta', status: 'paid' },
            { month: 'Ene 2025', amount: '$1,200', date: '07 Ene 2025', method: 'Efectivo', status: 'paid' },
        ],
        accesses: [
            { date: '31 Mar 2025', time: '10:45 AM', action: 'Acceso Concedido', method: 'PIN' },
            { date: '29 Mar 2025', time: '02:30 PM', action: 'Puerta Cerrada', method: 'APP' },
            { date: '27 Mar 2025', time: '09:00 AM', action: 'Acceso Concedido', method: 'PIN' },
        ],
        notes: 'Cliente puntual. Sin incidencias reportadas.'
    }
};

const getStatusColor = (status: string) => {
    switch (status) {
        case 'available': return 'bg-green-500';
        case 'occupied': return 'bg-red-500';
        case 'reserved': return 'bg-yellow-500';
        case 'maintenance': return 'bg-gray-500';
        case 'late': return 'bg-red-600 animate-pulse border-4 border-red-800';
        default: return 'bg-gray-200';
    }
};

const UnitCell: React.FC<{ unit: FacilityUnit }> = ({ unit }) => (
    <div className="relative group flex-shrink-0">
        <div className={`rounded-lg ${getStatusColor(unit.status)} shadow transition-all duration-300 hover:scale-105 hover:shadow-xl hover:z-10 cursor-pointer flex flex-col items-center justify-center text-white border border-white/10 relative overflow-hidden
            ${unit.size === '15m²' ? 'w-14 h-10 md:w-20 md:h-14' : unit.size === '9m²' ? 'w-10 h-10 md:w-14 md:h-14' : unit.size === '7m²' ? 'w-10 h-10 md:w-12 md:h-12' : 'w-8 h-8 md:w-10 md:h-10'}`}
        >
            <span className="text-[9px] md:text-[10px] font-black tracking-tight z-10 leading-none">{unit.id}</span>
            <span className="text-[8px] font-medium opacity-70 z-10">{unit.size}</span>
            <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none"></div>
        </div>

        {/* Hover Card */}
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-52 bg-[#0f1923] text-white p-3 rounded-xl shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 flex flex-col gap-2 border border-white/10">
            <div className="flex justify-between items-start border-b border-white/10 pb-2">
                <div>
                    <span className="font-black text-base block">{unit.id}</span>
                    <span className="text-xs text-gray-400 bg-white/10 px-1.5 py-0.5 rounded">{unit.size}</span>
                </div>
                <div className={`w-2.5 h-2.5 rounded-full mt-1 ${getStatusColor(unit.status).split(' ')[0]}`}></div>
            </div>
            {unit.status === 'available' ? (
                <span className="text-green-400 font-bold text-xs flex items-center gap-1">
                    <Icon name="check_circle" className="text-xs" /> LISTA PARA RENTAR
                </span>
            ) : (
                <div className="space-y-1 text-xs">
                    <div className="flex justify-between"><span className="text-gray-400">Cliente:</span><span className="font-medium truncate max-w-[100px]">{unit.tenant}</span></div>
                    <div className="flex justify-between"><span className="text-gray-400">Fin:</span><span className="font-medium">{unit.endDate}</span></div>
                    <div className="flex justify-between"><span className="text-gray-400">Último pago:</span><span className={`font-medium ${unit.status === 'late' ? 'text-red-400' : 'text-green-400'}`}>{unit.lastPayment}</span></div>
                    {unit.status === 'late' && <div className="pt-1 border-t border-white/10 text-center text-red-500 font-bold animate-pulse text-[10px]">⛔ BLOQUEADA POR MORA</div>}
                </div>
            )}
            <div className="absolute bottom-[-5px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-[#0f1923] rotate-45 border-r border-b border-white/10"></div>
        </div>
    </div>
);

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
    const [activeTab, setActiveTab] = useState<Tab>('overview');
    const [mapFilter, setMapFilter] = useState<string>('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUnitId, setSelectedUnitId] = useState<string | null>(null);

    const selectedUnit = selectedUnitId ? facilityUnits.find(u => u.id === selectedUnitId) || null : null;
    const expediente = expedientesData[selectedUnitId || ''] || expedientesData['default'];

    const handleWhatsAppBlast = () => {
        alert("Enviando recordatorios por WhatsApp a usuarios con pagos atrasados...");
    };

    const sendSingleReminder = (name: string) => {
        alert(`Recordatorio enviado a ${name}`);
    }



    // --- Sub-View: Map Section ---
    const renderMapSection = () => {
        const filteredUnits = mapFilter === 'all'
            ? facilityUnits
            : facilityUnits.filter(u => u.status === mapFilter);

        const stats = {
            total: facilityUnits.length,
            occupied: facilityUnits.filter(u => u.status === 'occupied' || u.status === 'late').length,
            available: facilityUnits.filter(u => u.status === 'available').length,
            late: facilityUnits.filter(u => u.status === 'late').length
        };

        const occupancyRate = Math.round((stats.occupied / stats.total) * 100);

        return (
            <div className="animate-fade-in-up space-y-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                    <div>
                        <h2 className="text-2xl font-black mb-1">Mapa de la Instalación</h2>
                        <p className="text-gray-500">Visualización en tiempo real del estado de cada unidad.</p>
                    </div>

                    {/* Quick Stats */}
                    <div className="flex gap-4">
                        <div className="px-4 py-2 bg-white dark:bg-[#252d3d] rounded-xl border border-gray-100 dark:border-white/5 shadow-sm text-center">
                            <span className="block text-xs text-gray-400 font-bold uppercase">Ocupación</span>
                            <span className="block text-xl font-black text-primary">{occupancyRate}%</span>
                        </div>
                        <div className="px-4 py-2 bg-red-50 dark:bg-red-900/10 rounded-xl border border-red-100 dark:border-white/5 shadow-sm text-center">
                            <span className="block text-xs text-red-400 font-bold uppercase">En Mora</span>
                            <span className="block text-xl font-black text-red-600">{stats.late}</span>
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-2">
                    {[
                        { id: 'all', label: 'Todos', icon: 'grid_view' },
                        { id: 'available', label: 'Disponibles', icon: 'check_circle', color: 'text-green-500' },
                        { id: 'occupied', label: 'Ocupados', icon: 'lock', color: 'text-red-500' },
                        { id: 'late', label: 'Mora', icon: 'warning', color: 'text-red-600' },
                        { id: 'reserved', label: 'Reservados', icon: 'bookmark', color: 'text-yellow-500' },
                        { id: 'maintenance', label: 'Mantenimiento', icon: 'build', color: 'text-gray-500' }
                    ].map((filter) => (
                        <button
                            key={filter.id}
                            onClick={() => setMapFilter(filter.id)}
                            className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${mapFilter === filter.id
                                    ? 'bg-primary text-white shadow-lg shadow-primary/20'
                                    : 'bg-white dark:bg-[#252d3d] text-gray-500 hover:bg-gray-50 dark:hover:bg-white/5 border border-gray-200 dark:border-white/5'
                                }`}
                        >
                            <Icon name={filter.icon} className={mapFilter === filter.id ? 'text-white' : filter.color || ''} />
                            {filter.label}
                        </button>
                    ))}
                </div>

                {/* The Floor Plan Grid */}
                <div className="bg-white dark:bg-[#252d3d] p-4 md:p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-white/5 overflow-x-auto">

                    {(() => {
                        const rowA    = facilityUnits.filter(u => u.row === 'A');
                        const rowSmall = facilityUnits.filter(u => u.row === 'B-small');
                        const rowMid  = facilityUnits.filter(u => u.row === 'B-mid');
                        const rowC    = facilityUnits.filter(u => u.row === 'C');

                        const visibleRowA    = mapFilter === 'all' ? rowA    : rowA.filter(u => u.status === mapFilter);
                        const visibleSmall   = mapFilter === 'all' ? rowSmall: rowSmall.filter(u => u.status === mapFilter);
                        const visibleMid     = mapFilter === 'all' ? rowMid  : rowMid.filter(u => u.status === mapFilter);
                        const visibleRowC    = mapFilter === 'all' ? rowC    : rowC.filter(u => u.status === mapFilter);

                        return (
                            <div className="space-y-3 min-w-[600px]">
                                {/* Row label helper */}
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-[10px] font-bold text-gray-400 uppercase w-16 shrink-0">Fila A · 9m²</span>
                                    <div className="flex flex-wrap gap-1">
                                        {visibleRowA.map(u => <UnitCell key={u.id} unit={u} />)}
                                    </div>
                                </div>

                                {/* Divider — corridor */}
                                <div className="flex items-center gap-2">
                                    <span className="text-[10px] font-bold text-gray-300 dark:text-gray-600 uppercase w-16 shrink-0">Pasillo</span>
                                    <div className="flex-1 border-t-2 border-dashed border-gray-200 dark:border-white/10"></div>
                                </div>

                                {/* Row B — small (left column) + mid units */}
                                <div className="flex items-start gap-3">
                                    <div className="shrink-0">
                                        <span className="text-[10px] font-bold text-gray-400 uppercase block mb-1 w-16">Col · 3m²</span>
                                        <div className="flex flex-col gap-1">
                                            {visibleSmall.map(u => <UnitCell key={u.id} unit={u} />)}
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <span className="text-[10px] font-bold text-gray-400 uppercase block mb-0">Fila B · 7m² / 15m²</span>
                                        <div className="flex flex-wrap gap-1">
                                            {visibleMid.map(u => <UnitCell key={u.id} unit={u} />)}
                                        </div>
                                    </div>
                                </div>

                                {/* Divider — corridor */}
                                <div className="flex items-center gap-2">
                                    <span className="text-[10px] font-bold text-gray-300 dark:text-gray-600 uppercase w-16 shrink-0">Pasillo</span>
                                    <div className="flex-1 border-t-2 border-dashed border-gray-200 dark:border-white/10"></div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <span className="text-[10px] font-bold text-gray-400 uppercase w-16 shrink-0">Fila C · 9m²</span>
                                    <div className="flex flex-wrap gap-1">
                                        {visibleRowC.map(u => <UnitCell key={u.id} unit={u} />)}
                                    </div>
                                </div>
                            </div>
                        );
                    })()}

                    {/* Legend */}
                    <div className="mt-8 flex flex-wrap justify-center gap-6 border-t border-gray-100 dark:border-white/5 pt-6">
                        <div className="flex items-center gap-2 text-xs text-gray-500"><span className="w-3 h-3 rounded bg-green-500"></span> Disponible</div>
                        <div className="flex items-center gap-2 text-xs text-gray-500"><span className="w-3 h-3 rounded bg-red-500"></span> Ocupado</div>
                        <div className="flex items-center gap-2 text-xs text-gray-500"><span className="w-3 h-3 rounded bg-yellow-500"></span> Reservado</div>
                        <div className="flex items-center gap-2 text-xs text-gray-500"><span className="w-3 h-3 rounded bg-gray-500"></span> Mantenimiento</div>
                        <div className="flex items-center gap-2 text-xs font-bold text-red-500"><span className="w-3 h-3 rounded bg-red-600 animate-pulse border border-red-800"></span> Mora (Bloqueado)</div>
                    </div>
                </div>

                {/* Inventory List Table */}
                <div className="bg-white dark:bg-[#252d3d] p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-white/5">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-lg flex items-center gap-2">
                            <Icon name="list_alt" className="text-gray-500" /> Detalle de Unidades
                        </h3>
                        <button className="text-xs font-bold text-primary hover:underline flex items-center gap-1">
                            <Icon name="download" className="text-sm" /> Exportar CSV
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="text-gray-400 border-b border-gray-100 dark:border-white/5 text-xs uppercase">
                                    <th className="pb-3 pl-2">ID Unidad</th>
                                    <th className="pb-3">Tamaño</th>
                                    <th className="pb-3">Estado</th>
                                    <th className="pb-3">Inquilino Actual</th>
                                    <th className="pb-3">Vencimiento Contrato</th>
                                    <th className="pb-3">Último Pago</th>
                                    <th className="pb-3 text-right">Acción</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredUnits.map((unit) => (
                                    <tr key={unit.id} className="border-b border-gray-50 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                        <td className="py-3 pl-2 font-black text-gray-700 dark:text-gray-200">{unit.id}</td>
                                        <td className="py-3 font-medium text-gray-500">{unit.size}</td>
                                        <td className="py-3">
                                            <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase flex w-fit items-center gap-1 ${unit.status === 'available' ? 'bg-green-50 text-green-600 dark:bg-green-900/20' :
                                                    unit.status === 'occupied' ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20' :
                                                        unit.status === 'late' ? 'bg-red-50 text-red-600 dark:bg-red-900/20' :
                                                            unit.status === 'reserved' ? 'bg-yellow-50 text-yellow-600 dark:bg-yellow-900/20' :
                                                                'bg-gray-100 text-gray-500 dark:bg-white/10'
                                                }`}>
                                                <span className={`w-1.5 h-1.5 rounded-full ${unit.status === 'available' ? 'bg-green-500' :
                                                        unit.status === 'occupied' ? 'bg-blue-500' :
                                                            unit.status === 'late' ? 'bg-red-500' :
                                                                unit.status === 'reserved' ? 'bg-yellow-500' :
                                                                    'bg-gray-500'
                                                    }`}></span>
                                                {unit.status === 'available' ? 'Disponible' :
                                                    unit.status === 'occupied' ? 'Ocupado' :
                                                        unit.status === 'late' ? 'Mora' :
                                                            unit.status === 'reserved' ? 'Reservado' : 'Mantenimiento'}
                                            </span>
                                        </td>
                                        <td className="py-3 text-gray-600 dark:text-gray-300">
                                            {unit.tenant ? (
                                                <span className="font-medium">{unit.tenant}</span>
                                            ) : (
                                                <span className="text-gray-400 italic text-xs">Sin asignar</span>
                                            )}
                                        </td>
                                        <td className="py-3 text-gray-500 text-xs">{unit.endDate || '--'}</td>
                                        <td className="py-3 text-gray-500 text-xs font-mono">{unit.lastPayment || '--'}</td>
                                        <td className="py-3 text-right">
                                            <button
                                                onClick={() => setSelectedUnitId(unit.id)}
                                                className="text-gray-400 hover:text-primary transition-colors flex items-center gap-1 ml-auto text-xs font-bold px-2 py-1 rounded-lg hover:bg-primary/10"
                                            >
                                                <Icon name="folder_open" className="text-sm" /> Expediente
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        );
    };


    // --- Sub-View: Overview Section (Existing) ---
    const renderOverview = () => (
        <div className="animate-fade-in-up">
            {/* Red List Panel (Previously in Finances) */}
            <div className="bg-white dark:bg-[#252d3d] p-6 rounded-3xl shadow-sm border border-red-100 dark:border-red-900/20 mb-8 flex flex-col shadow-red-100 dark:shadow-none">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-red-500">
                    <Icon name="error" /> Lista Roja (Morosos)
                </h3>

                <div className="flex-1 overflow-y-auto space-y-3 pr-1 max-h-96 custom-scrollbar">
                    {financialData.latePayers.map((payer) => (
                        <div key={payer.id} className="p-3 border border-red-100 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10 rounded-xl flex flex-col md:flex-row justify-between items-center gap-4">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-red-600 font-bold text-xs">
                                    !
                                </div>
                                <div>
                                    <p className="font-bold text-sm text-gray-800 dark:text-gray-200">{payer.name}</p>
                                    <p className="text-xs text-red-500 font-bold">Bodega {payer.unit}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 w-full md:w-auto mt-2 md:mt-0">
                                <div className="text-right flex-1 md:flex-none">
                                    <p className="font-black text-sm text-red-600">${payer.amount}</p>
                                    <p className="text-[10px] text-gray-500">{payer.daysLate} días tarde</p>
                                </div>
                                <button
                                    onClick={() => sendSingleReminder(payer.name)}
                                    className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white text-xs font-bold rounded-lg flex items-center gap-1 transition-colors shadow-sm"
                                >
                                    <Icon name="chat" className="text-xs" /> <span className="hidden sm:inline">Cobrar</span>
                                </button>
                            </div>
                        </div>
                    ))}
                    {financialData.latePayers.length === 0 && (
                        <div className="text-center py-8 text-gray-400 text-sm">
                            ¡Excelente! No hay pagos atrasados.
                        </div>
                    )}
                </div>

                {financialData.latePayers.length > 0 && (
                    <button
                        onClick={handleWhatsAppBlast}
                        className="mt-4 w-full py-3 border border-red-200 dark:border-red-900/30 text-red-500 font-bold text-sm rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors flex items-center justify-center gap-2"
                    >
                        <Icon name="send" /> Cobrar a Todos (WhatsApp)
                    </button>
                )}
            </div>

            {/* Access History Section */}
            <div className="bg-white dark:bg-[#252d3d] p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-white/5 mb-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                    <div>
                        <h3 className="font-bold text-lg flex items-center gap-2">
                            <Icon name="history" className="text-primary" /> Historial de Accesos por Cliente
                        </h3>
                        <p className="text-xs text-gray-500 mt-1">Monitorea quién entra y sale de la instalación.</p>
                    </div>

                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <div className="relative flex-grow md:w-64">
                            <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                            <input
                                type="text"
                                placeholder="Buscar por cliente o unidad..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 rounded-xl text-sm focus:ring-2 focus:ring-primary outline-none transition-all placeholder:text-gray-400"
                            />
                        </div>
                        <div className="flex items-center gap-2 px-3 py-2 bg-primary/5 rounded-xl border border-primary/10">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            <span className="text-[10px] font-black text-primary uppercase">Live</span>
                        </div>
                    </div>
                </div>

                <div className="space-y-3">
                    {realTimeActivities
                        .filter(log =>
                            log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            log.unit.toLowerCase().includes(searchTerm.toLowerCase())
                        )
                        .map((log) => (
                            <div key={log.id} className="group relative flex items-center justify-between p-4 bg-gray-50/50 dark:bg-white/[0.02] border border-transparent hover:border-primary/20 hover:bg-white dark:hover:bg-white/[0.05] rounded-2xl transition-all duration-300">
                                <div className="flex items-center gap-4">
                                    {/* User Initials Circle */}
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs shadow-sm border border-white/20 ${
                                        log.user === 'Sistema' ? 'bg-gray-100 text-gray-500' : 'bg-primary/10 text-primary'
                                    }`}>
                                        {log.user === 'Sistema' ? <Icon name="settings" className="text-sm" /> : log.user.split(' ').map(n => n[0]).join('')}
                                    </div>

                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="font-bold text-sm text-text-main dark:text-white capitalize">{log.user}</span>
                                            <span className="text-[10px] font-black bg-primary/10 text-primary px-1.5 py-0.5 rounded uppercase tracking-tight">{log.unit}</span>
                                        </div>
                                        <p className="text-xs text-gray-500 flex items-center gap-1.5 mt-0.5">
                                            <span className={`w-1.5 h-1.5 rounded-full ${
                                                log.status === 'success' ? 'bg-green-500' :
                                                log.status === 'warning' ? 'bg-yellow-500' :
                                                log.status === 'error' ? 'bg-red-500' : 'bg-blue-500'
                                            }`}></span>
                                            {log.action}
                                        </p>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <span className="text-xs font-mono font-medium text-gray-400 block">{log.time}</span>
                                    <span className={`text-[9px] font-black uppercase mt-1 inline-block ${
                                        log.status === 'success' ? 'text-green-500' :
                                        log.status === 'warning' ? 'text-yellow-600' :
                                        log.status === 'error' ? 'text-red-500' : 'text-blue-500'
                                    }`}>
                                        {log.status === 'success' ? 'Completado' :
                                         log.status === 'warning' ? 'Advertencia' :
                                         log.status === 'error' ? 'Fallo' : 'Info'}
                                    </span>
                                </div>

                                {/* Link action on hover */}
                                <button className="absolute inset-0 z-10 opacity-0"></button>
                                <Icon name="chevron_right" className="text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 group-hover:translate-x-0 ml-4 hidden md:block" />
                            </div>
                        ))}
                    
                    {realTimeActivities.filter(log =>
                        log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        log.unit.toLowerCase().includes(searchTerm.toLowerCase())
                    ).length === 0 && (
                        <div className="py-12 text-center">
                            <Icon name="search_off" className="text-4xl text-gray-200 dark:text-gray-700 mb-3" />
                            <p className="text-gray-500 text-sm">No se encontraron registros para "{searchTerm}"</p>
                        </div>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

                {/* Operational Efficiency */}
                <div className="xl:col-span-2 flex flex-col gap-6">

                    {/* Active Reservations */}
                    <div className="bg-white dark:bg-[#252d3d] p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-white/5 flex-1">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-bold text-lg flex items-center gap-2">
                                <Icon name="bookmark" className="text-primary" /> Reservas Activas
                            </h3>
                            <span className="text-xs font-bold text-gray-400 bg-gray-50 dark:bg-white/5 px-2 py-1 rounded-lg">
                                {activeReservations.length} total
                            </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {activeReservations.map((res) => (
                                <div key={res.id} className="group p-4 bg-gray-50/50 dark:bg-white/[0.02] border border-gray-100 dark:border-white/5 hover:border-primary/30 hover:bg-white dark:hover:bg-white/[0.05] rounded-2xl transition-all duration-300">
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                                                {res.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-sm text-text-main dark:text-white truncate max-w-[150px]">{res.name}</h4>
                                                <span className="text-[10px] font-mono text-gray-400">{res.id}</span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-xs font-black text-primary block">{res.price}</span>
                                            <span className="text-[10px] text-gray-400">{res.date}</span>
                                        </div>
                                    </div>

                                    <div className="space-y-2 mb-4">
                                        <div className="flex items-center gap-2 text-xs text-gray-500">
                                            <Icon name="mail" className="text-[14px]" />
                                            <span className="truncate">{res.email}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-gray-500">
                                            <Icon name="call" className="text-[14px]" />
                                            <span>{res.phone}</span>
                                        </div>
                                        <div className="mt-2 pt-2 border-t border-gray-100 dark:border-white/5">
                                            <span className="text-[10px] font-black bg-primary/10 text-primary px-2 py-1 rounded-md uppercase tracking-tight inline-flex items-center gap-1">
                                                <Icon name="warehouse" className="text-[12px]" /> {res.bodega}
                                            </span>
                                        </div>
                                    </div>

                                    <button className="w-full py-2 bg-green-500 hover:bg-green-600 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm shadow-green-500/10">
                                        <Icon name="chat" className="text-sm" /> Contactar por WhatsApp
                                    </button>
                                </div>
                            ))}
                            {activeReservations.length === 0 && (
                                <div className="col-span-full py-12 text-center border-2 border-dashed border-gray-100 dark:border-white/5 rounded-2xl">
                                    <Icon name="event_busy" className="text-4xl text-gray-200 dark:text-white/10 mb-2" />
                                    <p className="text-gray-400 text-sm">No hay reservas activas en este momento</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Move-Out Forecaster */}
                    <div className="bg-white dark:bg-[#252d3d] p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-white/5">
                        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                            <Icon name="event_busy" className="text-orange-500" /> Próximas Salidas
                        </h3>
                        <ul className="space-y-3">
                            <li className="flex justify-between items-center text-sm border-b border-gray-100 dark:border-white/5 pb-2">
                                <span className="font-medium">B-112 (9m²)</span>
                                <span className="text-orange-500 font-bold">5 días</span>
                            </li>
                            <li className="flex justify-between items-center text-sm border-b border-gray-100 dark:border-white/5 pb-2">
                                <span className="font-medium">B-104 (3m²)</span>
                                <span className="text-orange-500 font-bold">12 días</span>
                            </li>
                        </ul>
                        <button className="w-full mt-4 py-2 border border-gray-200 dark:border-white/10 rounded-lg text-xs font-bold hover:bg-gray-50 dark:hover:bg-white/5">
                            Contactar para renovación
                        </button>
                    </div>

                </div>

            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-background-dark text-text-main dark:text-white flex flex-col md:flex-row font-sans">

            {/* Sidebar */}
            <aside className="bg-[#1a212e] text-white w-full md:w-20 lg:w-64 flex-shrink-0 flex md:flex-col items-center lg:items-start justify-between fixed md:sticky top-0 bottom-0 z-40 h-16 md:h-screen shadow-xl">
                <div className="p-4 lg:p-6 flex items-center gap-3 w-full">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                        <Icon name="admin_panel_settings" className="text-xl text-white" />
                    </div>
                    <span className="font-black text-lg tracking-tight hidden lg:block">Admin</span>
                </div>

                <nav className="flex md:flex-col gap-2 p-2 w-full">
                    <button
                        onClick={() => setActiveTab('overview')}
                        className={`flex items-center gap-3 p-3 rounded-xl w-full justify-center lg:justify-start transition-colors ${activeTab === 'overview' ? 'bg-primary text-white font-bold' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                    >
                        <Icon name="dashboard" /> <span className="hidden lg:block">Panel Principal</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('map')}
                        className={`flex items-center gap-3 p-3 rounded-xl w-full justify-center lg:justify-start transition-colors ${activeTab === 'map' ? 'bg-primary text-white font-bold' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                    >
                        <Icon name="map" /> <span className="hidden lg:block">Mapa Bodega</span>
                    </button>

                </nav>

                <div className="p-4 w-full">
                    <button onClick={onLogout} className="flex items-center gap-3 p-3 rounded-xl text-red-400 hover:bg-red-500/10 w-full justify-center lg:justify-start transition-colors">
                        <Icon name="logout" /> <span className="hidden lg:block font-bold">Salir</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-6 md:p-10 overflow-y-auto">
                <header className="mb-8 flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-black">
                            {activeTab === 'overview' ? 'Centro de Comando' :
                                activeTab === 'map' ? 'God Mode: Inventario' : ''}
                        </h1>
                        <p className="text-gray-500">
                            {activeTab === 'overview' ? 'Vista general de operaciones.' :
                                activeTab === 'map' ? 'Visualización física de la planta.' : ''}
                        </p>
                    </div>
                    <div className="flex items-center gap-3 bg-white dark:bg-[#252d3d] px-4 py-2 rounded-full shadow-sm border border-gray-100 dark:border-white/5">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        <span className="text-xs font-bold">Sistema Operativo</span>
                    </div>
                </header>

                {activeTab === 'overview' && renderOverview()}
                {activeTab === 'map' && renderMapSection()}

            </main>

            {/* Expediente Drawer — rendered at root level so it covers everything */}
            {selectedUnit && (
                <>
                    <div
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
                        onClick={() => setSelectedUnitId(null)}
                    />
                    <div className="fixed top-0 right-0 h-full w-full max-w-xl bg-white dark:bg-[#1a212e] shadow-2xl z-50 flex flex-col overflow-hidden">
                        <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-white/10 bg-gradient-to-r from-primary/5 to-transparent">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                                    <Icon name="folder_open" className="text-primary text-xl" />
                                </div>
                                <div>
                                    <h2 className="font-black text-lg">Expediente</h2>
                                    <p className="text-xs text-gray-500 font-mono">Unidad {selectedUnit.id} · {selectedUnit.size}</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setSelectedUnitId(null)}
                                className="w-9 h-9 rounded-xl bg-gray-100 dark:bg-white/10 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-white/20 transition-colors"
                            >
                                <Icon name="close" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            <div className="bg-gray-50 dark:bg-white/5 rounded-2xl p-5">
                                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Datos del Inquilino</h3>
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-black text-xl">
                                        {expediente.name.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <div>
                                        <p className="font-black text-base">{expediente.name}</p>
                                        <p className="text-xs text-gray-500">{expediente.curp}</p>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2 text-sm">
                                        <Icon name="mail" className="text-gray-400 text-base" />
                                        <span className="text-gray-600 dark:text-gray-300">{expediente.email}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <Icon name="call" className="text-gray-400 text-base" />
                                        <span className="text-gray-600 dark:text-gray-300">{expediente.phone}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gray-50 dark:bg-white/5 rounded-2xl p-5">
                                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Contrato</h3>
                                <div className="grid grid-cols-2 gap-3">
                                    {[
                                        { label: 'Inicio', value: expediente.startDate, icon: 'event' },
                                        { label: 'Vencimiento', value: expediente.endDate, icon: 'event_busy' },
                                        { label: 'Renta Mensual', value: expediente.monthlyRate, icon: 'payments' },
                                        { label: 'Depósito', value: expediente.depositPaid, icon: 'savings' },
                                    ].map(item => (
                                        <div key={item.label} className="bg-white dark:bg-white/5 p-3 rounded-xl border border-gray-100 dark:border-white/5">
                                            <p className="text-[10px] text-gray-400 font-bold uppercase flex items-center gap-1">
                                                <Icon name={item.icon} className="text-xs" /> {item.label}
                                            </p>
                                            <p className="font-black text-sm mt-1">{item.value}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-3">
                                    <span className="text-[10px] font-black uppercase px-2 py-1 rounded-md bg-green-50 text-green-600 dark:bg-green-900/20 inline-flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                                        {expediente.contractStatus}
                                    </span>
                                </div>
                            </div>

                            <div className="bg-gray-50 dark:bg-white/5 rounded-2xl p-5">
                                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Historial de Pagos</h3>
                                <div className="space-y-2">
                                    {expediente.payments.map((p, i) => (
                                        <div key={i} className="flex items-center justify-between bg-white dark:bg-white/5 p-3 rounded-xl border border-gray-100 dark:border-white/5">
                                            <div>
                                                <p className="font-bold text-sm">{p.month}</p>
                                                <p className="text-[10px] text-gray-400">{p.date} · {p.method}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-black text-sm text-primary">{p.amount}</p>
                                                <span className="text-[10px] font-bold text-green-500">{p.status === 'paid' ? '✓ Pagado' : '⚠ Pendiente'}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-gray-50 dark:bg-white/5 rounded-2xl p-5">
                                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Últimos Accesos</h3>
                                <div className="space-y-2">
                                    {expediente.accesses.map((a, i) => (
                                        <div key={i} className="flex items-center gap-3 bg-white dark:bg-white/5 p-3 rounded-xl border border-gray-100 dark:border-white/5">
                                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                                <Icon name="key" className="text-primary text-sm" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-xs">{a.action}</p>
                                                <p className="text-[10px] text-gray-400">{a.date} · {a.time} · {a.method}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-gray-50 dark:bg-white/5 rounded-2xl p-5">
                                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                                    <Icon name="verified" className="text-blue-500" /> Expediente Digital
                                </h3>
                                <div className="space-y-3">
                                    {[
                                        { label: 'INE / Identificación', status: 'verified', icon: 'badge' },
                                        { label: 'Comprobante de Domicilio', status: 'verified', icon: 'home_pin' },
                                        { label: 'Contrato Firmado', status: 'pending', icon: 'history_edu' },
                                    ].map((doc, i) => (
                                        <div key={i} className="flex items-center justify-between bg-white dark:bg-white/5 p-3 rounded-xl border border-gray-100 dark:border-white/5">
                                            <div className="flex items-center gap-3">
                                                <Icon name={doc.icon} className="text-gray-400" />
                                                <span className="text-sm font-bold">{doc.label}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                {doc.status === 'verified' ? (
                                                    <span className="text-[10px] font-black text-green-500 uppercase">Validado</span>
                                                ) : (
                                                    <span className="text-[10px] font-black text-yellow-500 uppercase">Pendiente</span>
                                                )}
                                                <button className="p-1 px-3 bg-primary/10 text-primary text-[10px] font-black rounded-lg hover:bg-primary/20 transition-colors">
                                                    Ver
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-gray-50 dark:bg-white/5 rounded-2xl p-5">
                                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Notas Internas</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 italic">{expediente.notes}</p>
                            </div>
                        </div>

                        <div className="p-4 border-t border-gray-100 dark:border-white/10 flex gap-3">
                            <button className="flex-1 py-3 bg-green-500 hover:bg-green-600 text-white text-sm font-bold rounded-xl flex items-center justify-center gap-2 transition-colors">
                                <Icon name="chat" /> WhatsApp
                            </button>
                            <button className="flex-1 py-3 bg-primary hover:bg-primary-hover text-white text-sm font-bold rounded-xl flex items-center justify-center gap-2 transition-colors">
                                <Icon name="edit_document" /> Editar
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};