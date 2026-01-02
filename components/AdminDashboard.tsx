import React, { useState } from 'react';
import { Icon } from './Icon';

interface AdminDashboardProps {
  onLogout: () => void;
}

type Tab = 'overview' | 'map' | 'finances';

// Mock Data for "God Mode" Map
const facilityUnits = Array.from({ length: 42 }, (_, i) => {
    const statuses = ['available', 'occupied', 'occupied', 'reserved', 'maintenance', 'late'];
    // Weighted random status to simulate a real facility
    const status = i === 12 ? 'late' : i === 28 ? 'late' : statuses[Math.floor(Math.random() * statuses.length)];
    
    // Size distribution pattern
    let size = '7m²';
    if (i % 5 === 0) size = '9m²'; // Large corners/ends
    else if (i % 3 === 0) size = '3m²'; // Small lockers
    
    return {
        id: `B-${100 + i}`,
        status: status as 'available' | 'occupied' | 'reserved' | 'maintenance' | 'late',
        size: size,
        tenant: status === 'available' ? null : 'Juan Pérez',
        endDate: '15 Nov 2024',
        lastPayment: '15 Oct 2024'
    };
});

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

// Mock Data for Real-Time Activity
const realTimeActivities = [
    { id: 'LOG-8821', unit: 'B-101', action: 'Acceso Concedido (PIN)', time: 'Ahora mismo', user: 'Juan Pérez', status: 'success' },
    { id: 'LOG-8820', unit: 'B-105', action: 'Puerta Cerrada', time: 'Hace 2 min', user: 'Maria R.', status: 'info' },
    { id: 'LOG-8819', unit: 'Pasillo 4', action: 'Sensor Movimiento', time: 'Hace 5 min', user: 'Sistema', status: 'warning' },
    { id: 'LOG-8818', unit: 'B-112', action: 'Intento Acceso (Bloqueado)', time: 'Hace 12 min', user: 'Roberto Gómez', status: 'error' },
    { id: 'LOG-8817', unit: 'Entrada Principal', action: 'Vehículo Salida', time: 'Hace 15 min', user: 'Juan Pérez', status: 'info' },
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [mapFilter, setMapFilter] = useState<string>('all');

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

  const handleWhatsAppBlast = () => {
      alert("Enviando recordatorios por WhatsApp a usuarios con pagos atrasados...");
  };

  const sendSingleReminder = (name: string) => {
      alert(`Recordatorio enviado a ${name}`);
  }

  // --- Sub-View: Finances Section ---
  const renderFinances = () => {
      const currentMonth = financialData.monthlyStats[financialData.monthlyStats.length - 1];
      const maxVal = 50000; // For chart scaling

      return (
        <div className="animate-fade-in-up space-y-6">
            
            {/* Top Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white dark:bg-[#252d3d] p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-white/5">
                    <div className="flex justify-between items-start mb-2">
                        <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg text-green-600">
                            <Icon name="attach_money" />
                        </div>
                        <span className="text-xs font-bold text-green-500 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full">+8%</span>
                    </div>
                    <span className="text-gray-500 text-xs uppercase font-bold tracking-wider">Ingreso Mensual</span>
                    <h3 className="text-2xl font-black text-text-main dark:text-white mt-1">${currentMonth.income.toLocaleString()}</h3>
                </div>

                <div className="bg-white dark:bg-[#252d3d] p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-white/5">
                    <div className="flex justify-between items-start mb-2">
                        <div className="p-2 bg-red-50 dark:bg-red-900/20 rounded-lg text-red-500">
                            <Icon name="money_off" />
                        </div>
                        <span className="text-xs font-bold text-gray-400 bg-gray-100 dark:bg-white/10 px-2 py-0.5 rounded-full">Operativo</span>
                    </div>
                    <span className="text-gray-500 text-xs uppercase font-bold tracking-wider">Gastos</span>
                    <h3 className="text-2xl font-black text-text-main dark:text-white mt-1">${currentMonth.expense.toLocaleString()}</h3>
                </div>

                <div className="bg-gradient-to-br from-primary to-blue-600 text-white p-6 rounded-2xl shadow-lg">
                    <div className="flex justify-between items-start mb-2">
                        <div className="p-2 bg-white/20 rounded-lg text-white">
                            <Icon name="savings" />
                        </div>
                        <span className="text-xs font-bold text-white bg-white/20 px-2 py-0.5 rounded-full">Neto</span>
                    </div>
                    <span className="text-blue-100 text-xs uppercase font-bold tracking-wider">Utilidad</span>
                    <h3 className="text-2xl font-black mt-1">${(currentMonth.income - currentMonth.expense).toLocaleString()}</h3>
                </div>

                <div className="bg-white dark:bg-[#252d3d] p-6 rounded-2xl shadow-sm border-2 border-red-100 dark:border-red-900/30">
                     <div className="flex justify-between items-start mb-2">
                        <div className="p-2 bg-red-50 dark:bg-red-900/20 rounded-lg text-red-600">
                            <Icon name="warning" />
                        </div>
                        <span className="text-xs font-bold text-red-500 bg-red-50 dark:bg-red-900/20 px-2 py-0.5 rounded-full">Acción Req.</span>
                    </div>
                    <span className="text-red-500 text-xs uppercase font-bold tracking-wider">Cartera Vencida</span>
                    <h3 className="text-2xl font-black text-red-600 mt-1">${financialData.latePayers.reduce((acc, curr) => acc + curr.amount, 0).toLocaleString()}</h3>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Cash Flow Chart */}
                <div className="lg:col-span-2 bg-white dark:bg-[#252d3d] p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-white/5">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-lg flex items-center gap-2">
                            <Icon name="bar_chart" className="text-primary" /> Flujo de Caja (6 Meses)
                        </h3>
                        <div className="flex gap-4 text-xs font-bold">
                            <div className="flex items-center gap-1"><span className="w-3 h-3 bg-primary rounded-sm"></span> Ingreso</div>
                            <div className="flex items-center gap-1"><span className="w-3 h-3 bg-gray-300 dark:bg-gray-600 rounded-sm"></span> Gasto</div>
                        </div>
                    </div>
                    
                    <div className="h-64 flex items-end justify-between gap-2 sm:gap-4 px-2">
                        {financialData.monthlyStats.map((data, idx) => (
                            <div key={idx} className="flex flex-col items-center gap-2 flex-1 group">
                                <div className="w-full flex justify-center items-end gap-1 h-full relative">
                                    {/* Tooltip */}
                                    <div className="absolute bottom-full mb-2 bg-gray-800 text-white text-[10px] p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                                        Ing: ${data.income} | Gas: ${data.expense}
                                    </div>

                                    <div 
                                        className="w-3 sm:w-6 bg-primary rounded-t-sm transition-all hover:bg-primary-hover relative"
                                        style={{ height: `${(data.income / maxVal) * 100}%` }}
                                    ></div>
                                    <div 
                                        className="w-3 sm:w-6 bg-gray-200 dark:bg-gray-700 rounded-t-sm transition-all"
                                        style={{ height: `${(data.expense / maxVal) * 100}%` }}
                                    ></div>
                                </div>
                                <span className="text-xs font-bold text-gray-400">{data.month}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Late Payers List (The Red List) */}
                <div className="bg-white dark:bg-[#252d3d] p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-white/5 flex flex-col">
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-red-500">
                        <Icon name="error" /> Lista Roja (Morosos)
                    </h3>
                    
                    <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                        {financialData.latePayers.map((payer) => (
                            <div key={payer.id} className="p-3 border border-red-100 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10 rounded-xl flex flex-col gap-2">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="font-bold text-sm text-gray-800 dark:text-gray-200">{payer.name}</p>
                                        <p className="text-xs text-red-500 font-bold">Bodega {payer.unit}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-black text-sm text-red-600">${payer.amount}</p>
                                        <p className="text-[10px] text-gray-500">{payer.daysLate} días tarde</p>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => sendSingleReminder(payer.name)}
                                    className="w-full py-1.5 bg-green-500 hover:bg-green-600 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-1 transition-colors"
                                >
                                    <Icon name="chat" className="text-xs" /> Cobrar por WhatsApp
                                </button>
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
                            className="mt-4 w-full py-2 border border-red-200 dark:border-red-900/30 text-red-500 font-bold text-xs rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        >
                            Cobrar a Todos
                        </button>
                    )}
                </div>

            </div>

            {/* Recent Transactions */}
            <div className="bg-white dark:bg-[#252d3d] p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-white/5">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                        <Icon name="receipt_long" className="text-gray-500" /> Transacciones Recientes
                    </h3>
                    <button className="text-xs font-bold text-primary hover:underline">Ver Todo</button>
                </div>
                
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="text-gray-400 border-b border-gray-100 dark:border-white/5 text-xs uppercase">
                                <th className="pb-3 pl-2">ID</th>
                                <th className="pb-3">Inquilino</th>
                                <th className="pb-3">Monto</th>
                                <th className="pb-3">Método</th>
                                <th className="pb-3">Fecha</th>
                                <th className="pb-3">Estado</th>
                            </tr>
                        </thead>
                        <tbody>
                            {financialData.transactions.map((tx) => (
                                <tr key={tx.id} className="border-b border-gray-50 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                    <td className="py-3 pl-2 font-mono text-gray-500 text-xs">{tx.id}</td>
                                    <td className="py-3 font-medium">
                                        <div className="flex flex-col">
                                            <span>{tx.tenant}</span>
                                            <span className="text-[10px] text-gray-400">{tx.unit}</span>
                                        </div>
                                    </td>
                                    <td className="py-3 font-bold">${tx.amount}</td>
                                    <td className="py-3 text-gray-500 flex items-center gap-1">
                                        <Icon name={tx.method === 'Tarjeta' ? 'credit_card' : 'account_balance'} className="text-xs" />
                                        {tx.method}
                                    </td>
                                    <td className="py-3 text-gray-500 text-xs">{tx.date}</td>
                                    <td className="py-3">
                                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                                            tx.status === 'completed' 
                                            ? 'bg-green-50 dark:bg-green-900/20 text-green-600' 
                                            : 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600'
                                        }`}>
                                            {tx.status === 'completed' ? 'Pagado' : 'Pendiente'}
                                        </span>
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
                        className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${
                            mapFilter === filter.id 
                            ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                            : 'bg-white dark:bg-[#252d3d] text-gray-500 hover:bg-gray-50 dark:hover:bg-white/5 border border-gray-200 dark:border-white/5'
                        }`}
                    >
                        <Icon name={filter.icon} className={mapFilter === filter.id ? 'text-white' : filter.color || ''} />
                        {filter.label}
                    </button>
                ))}
            </div>

            {/* The Grid */}
            <div className="bg-white dark:bg-[#252d3d] p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-white/5">
                <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-3 md:gap-4">
                    {filteredUnits.map((unit) => (
                        <div key={unit.id} className="relative group perspective">
                            <div 
                                className={`aspect-square rounded-xl ${getStatusColor(unit.status)} shadow-md transition-all duration-300 transform group-hover:scale-105 group-hover:shadow-xl group-hover:z-10 cursor-pointer flex flex-col items-center justify-center text-white border-2 border-white/10 relative overflow-hidden`}
                            >
                                <span className="text-xs md:text-sm font-black tracking-tight z-10">{unit.id.split('-')[1]}</span>
                                <span className="text-[10px] font-medium opacity-80 z-10">{unit.size}</span>
                                
                                {/* Inner Shadow/Gloss effect */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none"></div>
                            </div>
                            
                            {/* Detailed Hover Card */}
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-56 bg-[#0f1923] text-white p-4 rounded-xl shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 flex flex-col gap-2 border border-white/10">
                                <div className="flex justify-between items-start border-b border-white/10 pb-2">
                                    <div>
                                        <span className="font-black text-lg block">{unit.id}</span>
                                        <span className="text-xs text-gray-400 bg-white/10 px-1.5 py-0.5 rounded">{unit.size}</span>
                                    </div>
                                    <div className={`w-3 h-3 rounded-full ${getStatusColor(unit.status).split(' ')[0]}`}></div>
                                </div>
                                
                                {unit.status === 'available' ? (
                                    <div className="text-center py-2">
                                        <span className="text-green-400 font-bold text-sm flex items-center justify-center gap-1">
                                            <Icon name="check_circle" className="text-sm" /> LISTA PARA RENTAR
                                        </span>
                                    </div>
                                ) : (
                                    <div className="space-y-1.5 text-xs">
                                        <div className="flex justify-between">
                                            <span className="text-gray-400">Cliente:</span>
                                            <span className="font-medium text-right truncate max-w-[100px]">{unit.tenant}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-400">Fin contrato:</span>
                                            <span className="font-medium">{unit.endDate}</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-gray-400">Último pago:</span>
                                            <span className={`font-medium px-1.5 rounded ${unit.status === 'late' ? 'bg-red-500/20 text-red-400' : 'text-green-400'}`}>
                                                {unit.lastPayment}
                                            </span>
                                        </div>
                                        {unit.status === 'late' && (
                                            <div className="mt-2 pt-2 border-t border-white/10 text-center text-red-500 font-bold animate-pulse flex items-center justify-center gap-1">
                                                <Icon name="lock" className="text-sm" /> BLOQUEADA POR MORA
                                            </div>
                                        )}
                                    </div>
                                )}
                                {/* Arrow */}
                                <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-[#0f1923] transform rotate-45 border-r border-b border-white/10"></div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Legend */}
                <div className="mt-8 flex flex-wrap justify-center gap-6 border-t border-gray-100 dark:border-white/5 pt-6">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span className="w-3 h-3 rounded bg-green-500"></span> Disponible
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span className="w-3 h-3 rounded bg-red-500"></span> Ocupado
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span className="w-3 h-3 rounded bg-yellow-500"></span> Reservado
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span className="w-3 h-3 rounded bg-gray-500"></span> Mantenimiento
                    </div>
                    <div className="flex items-center gap-2 text-xs font-bold text-red-500">
                        <span className="w-3 h-3 rounded bg-red-600 animate-pulse border border-red-800"></span> Mora (Bloqueado)
                    </div>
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
                                         <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase flex w-fit items-center gap-1 ${
                                            unit.status === 'available' ? 'bg-green-50 text-green-600 dark:bg-green-900/20' :
                                            unit.status === 'occupied' ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20' :
                                            unit.status === 'late' ? 'bg-red-50 text-red-600 dark:bg-red-900/20' :
                                            unit.status === 'reserved' ? 'bg-yellow-50 text-yellow-600 dark:bg-yellow-900/20' :
                                            'bg-gray-100 text-gray-500 dark:bg-white/10'
                                        }`}>
                                            <span className={`w-1.5 h-1.5 rounded-full ${
                                                unit.status === 'available' ? 'bg-green-500' :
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
                                        <button className="text-gray-400 hover:text-primary transition-colors">
                                            <Icon name="more_vert" />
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
        {/* 1. The "Pulse" Section (Financial Health) */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* MRR */}
            <div className="bg-white dark:bg-[#252d3d] p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-5">
                    <Icon name="payments" className="text-8xl" />
                </div>
                <h3 className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">MRR (Ingreso Recurrente)</h3>
                <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black">$45,200</span>
                    <span className="text-sm text-gray-400">MXN</span>
                </div>
                <div className="mt-4 flex items-center gap-2 text-green-500 text-xs font-bold bg-green-500/10 px-2 py-1 rounded w-fit">
                    <Icon name="trending_up" className="text-sm" /> +12% vs mes anterior
                </div>
            </div>

            {/* Accounts Receivable (The Red Zone) */}
            <div className="bg-white dark:bg-[#252d3d] p-6 rounded-3xl shadow-sm border-2 border-red-100 dark:border-red-900/20 relative overflow-hidden">
                <h3 className="text-red-500 text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1">
                    <Icon name="warning" className="text-sm" filled /> Cuentas por Cobrar
                </h3>
                <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black text-red-600 dark:text-red-400">$2,400</span>
                    <span className="text-sm text-gray-400">MXN</span>
                </div>
                <div className="mt-4">
                    <button 
                        onClick={handleWhatsAppBlast}
                        className="w-full py-2 bg-red-500 hover:bg-red-600 text-white text-xs font-bold rounded-lg shadow-lg shadow-red-500/20 flex items-center justify-center gap-2 transition-colors"
                    >
                        <Icon name="send" /> Recordar a Todos (WhatsApp)
                    </button>
                </div>
            </div>

            {/* LTV Calculator */}
            <div className="bg-gradient-to-br from-primary to-blue-600 text-white p-6 rounded-3xl shadow-lg relative overflow-hidden">
                <h3 className="text-blue-100 text-xs font-bold uppercase tracking-wider mb-2">Valor de Vida (LTV)</h3>
                <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-3xl font-black">$18,500</span>
                    <span className="text-sm text-blue-100">promedio</span>
                </div>
                <p className="text-xs text-blue-100/80 mb-4">Un cliente promedio se queda 14 meses.</p>
                <div className="bg-white/20 backdrop-blur rounded-lg p-2 text-xs flex justify-between items-center">
                    <span>Costo Adquisición (CAC):</span>
                    <span className="font-bold">$850 MXN</span>
                </div>
            </div>
        </section>

        {/* Real-time Visualization Table */}
        <div className="bg-white dark:bg-[#252d3d] p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-white/5 mb-8">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-lg flex items-center gap-2">
                    <Icon name="sensors" className="text-primary" /> Visualización en Tiempo Real
                </h3>
                <div className="flex items-center gap-2 text-xs">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    <span className="text-gray-500 font-bold">Actualizando en vivo...</span>
                </div>
            </div>
            
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr className="text-gray-400 border-b border-gray-100 dark:border-white/5 text-xs uppercase">
                            <th className="pb-3 pl-2">ID Log</th>
                            <th className="pb-3">Unidad</th>
                            <th className="pb-3">Evento / Acción</th>
                            <th className="pb-3">Tiempo</th>
                            <th className="pb-3">Usuario</th>
                            <th className="pb-3 text-right">Estado</th>
                        </tr>
                    </thead>
                    <tbody>
                        {realTimeActivities.map((log) => (
                            <tr key={log.id} className="border-b border-gray-50 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                <td className="py-3 pl-2 font-mono text-xs text-gray-400">{log.id}</td>
                                <td className="py-3 font-bold text-text-main dark:text-white">{log.unit}</td>
                                <td className="py-3 font-medium text-gray-600 dark:text-gray-300">{log.action}</td>
                                <td className="py-3 text-xs text-gray-500">{log.time}</td>
                                <td className="py-3 text-xs text-gray-500">{log.user}</td>
                                <td className="py-3 text-right">
                                     <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] font-bold uppercase ${
                                        log.status === 'success' ? 'bg-green-50 text-green-600 dark:bg-green-900/20' :
                                        log.status === 'warning' ? 'bg-yellow-50 text-yellow-600 dark:bg-yellow-900/20' :
                                        log.status === 'error' ? 'bg-red-50 text-red-600 dark:bg-red-900/20' :
                                        'bg-blue-50 text-blue-600 dark:bg-blue-900/20'
                                    }`}>
                                        <span className={`w-1.5 h-1.5 rounded-full ${
                                            log.status === 'success' ? 'bg-green-500' :
                                            log.status === 'warning' ? 'bg-yellow-500' :
                                            log.status === 'error' ? 'bg-red-500' :
                                            'bg-blue-500'
                                        }`}></span>
                                        {log.status === 'success' ? 'OK' :
                                         log.status === 'warning' ? 'Alerta' :
                                         log.status === 'error' ? 'Error' : 'Info'}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            
            {/* Operational Efficiency */}
            <div className="xl:col-span-2 flex flex-col gap-6">
                
                {/* Document Validation Queue */}
                <div className="bg-white dark:bg-[#252d3d] p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-white/5 flex-1">
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                        <Icon name="fact_check" className="text-primary" /> Validación Pendiente
                    </h3>
                    <div className="space-y-4">
                        {[
                            { user: 'Ana López', doc: 'INE / Identificación', time: 'Hace 20 min' },
                            { user: 'Carlos Ruiz', doc: 'Comprobante Domicilio', time: 'Hace 1 hora' },
                        ].map((task, i) => (
                            <div key={i} className="flex flex-col gap-3 p-3 bg-gray-50 dark:bg-black/20 rounded-xl border border-gray-100 dark:border-white/5">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="font-bold text-sm">{task.user}</p>
                                        <p className="text-xs text-gray-500">{task.doc}</p>
                                    </div>
                                    <span className="text-[10px] text-gray-400 bg-white dark:bg-white/5 px-2 py-0.5 rounded">{task.time}</span>
                                </div>
                                <div className="flex gap-2">
                                    <button className="flex-1 py-1.5 bg-green-500 hover:bg-green-600 text-white text-xs font-bold rounded-lg transition-colors">
                                        Aprobar
                                    </button>
                                    <button className="flex-1 py-1.5 bg-red-100 text-red-600 hover:bg-red-200 text-xs font-bold rounded-lg transition-colors">
                                        Rechazar
                                    </button>
                                </div>
                            </div>
                        ))}
                        {/* Empty state filler */}
                        <div className="text-center py-4 text-xs text-gray-400 italic">
                            No hay más documentos pendientes.
                        </div>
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

             {/* Marketing Column (without AI Pricing) */}
             <div className="space-y-6">
                 {/* Lead Source & Conversion */}
                <div className="bg-white dark:bg-[#252d3d] p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-white/5">
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                        <Icon name="pie_chart" className="text-purple-500" /> Conversión
                    </h3>
                    
                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between text-xs mb-1">
                                <span className="text-gray-500">Español (Local)</span>
                                <span className="font-bold">4.2% Conv.</span>
                            </div>
                            <div className="w-full bg-gray-100 dark:bg-black/20 rounded-full h-2">
                                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between text-xs mb-1">
                                <span className="text-gray-500">Inglés (Expats)</span>
                                <span className="font-bold text-green-500">8.5% Conv.</span>
                            </div>
                            <div className="w-full bg-gray-100 dark:bg-black/20 rounded-full h-2">
                                <div className="bg-green-500 h-2 rounded-full" style={{ width: '35%' }}></div>
                            </div>
                        </div>
                    </div>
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
            <button 
                onClick={() => setActiveTab('finances')}
                className={`flex items-center gap-3 p-3 rounded-xl w-full justify-center lg:justify-start transition-colors ${activeTab === 'finances' ? 'bg-primary text-white font-bold' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
            >
                <Icon name="analytics" /> <span className="hidden lg:block">Finanzas</span>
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
                     activeTab === 'map' ? 'God Mode: Inventario' :
                     'Finanzas'}
                </h1>
                <p className="text-gray-500">
                     {activeTab === 'overview' ? 'Vista general de operaciones.' : 
                     activeTab === 'map' ? 'Visualización física de la planta.' :
                     'Salud financiera y cobros.'}
                </p>
            </div>
            <div className="flex items-center gap-3 bg-white dark:bg-[#252d3d] px-4 py-2 rounded-full shadow-sm border border-gray-100 dark:border-white/5">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-xs font-bold">Sistema Operativo</span>
            </div>
        </header>

        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'map' && renderMapSection()}
        {activeTab === 'finances' && renderFinances()}

      </main>
    </div>
  );
};