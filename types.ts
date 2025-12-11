export enum OrderStatus {
  PENDING = 'Menunggu Pengiriman',
  SHIPPED = 'Faktur Diterima',
  COMPLETED = 'Selesai Dibeli',
  CANCELLED = 'Dibatalkan/Dikembalikan'
}

export interface InventoryItem {
  id: number;
  name: string;
  stock: number;
  price: number;
  lowStockThreshold: number;
}

export interface Order {
  id: number;
  date: string;
  obatName: string;
  qty: number;
  supplier: string;
  status: OrderStatus;
  estimatedPrice: number;
}

export interface Report {
  id: string;
  date: string;
  orderId: number;
  obatName: string;
  qty: number;
  totalCost: number;
}

export type TabView = 'gudang' | 'admin' | 'manager';