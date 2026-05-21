
export interface CalculatorItem {
    id: string;
    label: string;
    icon: string;
    volume: number; // in cubic meters
}

export interface CalculatorCategory {
    id: string;
    label: string;
    items: CalculatorItem[];
}

export const CALCULATOR_CATEGORIES: CalculatorCategory[] = [
    {
        id: 'bedroom',
        label: 'Habitación',
        items: [
            { id: 'bed_single', label: 'Cama Individual', icon: 'bed', volume: 1.2 },
            { id: 'bed_double', label: 'Cama Matrimonial', icon: 'bed', volume: 1.8 },
            { id: 'bed_king', label: 'Cama King', icon: 'bed', volume: 2.2 },
            { id: 'nightstand', label: 'Buró', icon: 'table_restaurant', volume: 0.2 },
            { id: 'dresser', label: 'Cómoda', icon: 'dresser', volume: 0.8 },
            { id: 'wardrobe', label: 'Ropero', icon: 'door_sliding', volume: 1.5 },
        ]
    },
    {
        id: 'living_room',
        label: 'Sala y Comedor',
        items: [
            { id: 'sofa_2', label: 'Sofá 2 Plazas', icon: 'chair', volume: 1.5 },
            { id: 'sofa_3', label: 'Sofá 3 Plazas', icon: 'chair', volume: 2.2 },
            { id: 'armchair', label: 'Sillón', icon: 'chair_alt', volume: 0.8 },
            { id: 'coffee_table', label: 'Mesa de Centro', icon: 'table_bar', volume: 0.4 },
            { id: 'dining_table_4', label: 'Mesa Comedor (4)', icon: 'table_restaurant', volume: 1.0 },
            { id: 'dining_table_6', label: 'Mesa Comedor (6)', icon: 'table_restaurant', volume: 1.5 },
            { id: 'tv_stand', label: 'Mueble TV', icon: 'tv', volume: 0.6 },
        ]
    },
    {
        id: 'kitchen',
        label: 'Cocina y Lavado',
        items: [
            { id: 'fridge_small', label: 'Refri Pequeño', icon: 'kitchen', volume: 0.8 },
            { id: 'fridge_large', label: 'Refri Grande', icon: 'kitchen', volume: 1.5 },
            { id: 'stove', label: 'Estufa', icon: 'cookie', volume: 0.6 },
            { id: 'washing_machine', label: 'Lavadora', icon: 'local_laundry_service', volume: 0.6 },
            { id: 'dryer', label: 'Secadora', icon: 'local_laundry_service', volume: 0.6 },
            { id: 'microwave', label: 'Microondas', icon: 'microwave', volume: 0.1 },
        ]
    },
    {
        id: 'boxes',
        label: 'Cajas y Varios',
        items: [
            { id: 'box_small', label: 'Caja Chica', icon: 'inventory_2', volume: 0.05 },
            { id: 'box_medium', label: 'Caja Mediana', icon: 'inventory_2', volume: 0.1 },
            { id: 'box_large', label: 'Caja Grande', icon: 'inventory_2', volume: 0.2 },
            { id: 'suitcase', label: 'Maleta', icon: 'luggage', volume: 0.1 },
            { id: 'bicycle', label: 'Bicicleta', icon: 'pedal_bike', volume: 0.5 },
            { id: 'lamp', label: 'Lámpara de Pie', icon: 'light', volume: 0.2 },
        ]
    },
];
