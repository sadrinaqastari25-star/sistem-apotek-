import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { InventoryItem, Order, Report, OrderStatus } from '../types';

interface AppContextType {
  inventory: InventoryItem[];
  orders: Order[];
  reports: Report[];
  addStock: (name: string, qty: number, price?: number) => void;
  createOrder: (name: string, qty: number, supplier: string) => void;
  simulateSupplierDelivery: (orderId: number) => void;
  processInvoice: (orderId: number, isGoodsGood: boolean) => void;
  triggerAutoOrder: (item: InventoryItem) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Initial Mock Data
const INITIAL_INVENTORY: InventoryItem[] = [
  { id: 101, name: "Paracetamol", stock: 50, price: 5000, lowStockThreshold: 20 },
  { id: 102, name: "Amoxicillin", stock: 10, price: 15000, lowStockThreshold: 20 }
];

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Load from local storage or use initial data
  const [inventory, setInventory] = useState<InventoryItem[]>(() => {
    const saved = localStorage.getItem('apotek_inventory');
    return saved ? JSON.parse(saved) : INITIAL_INVENTORY;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('apotek_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [reports, setReports] = useState<Report[]>(() => {
    const saved = localStorage.getItem('apotek_reports');
    return saved ? JSON.parse(saved) : [];
  });

  // Persist to local storage
  useEffect(() => {
    localStorage.setItem('apotek_inventory', JSON.stringify(inventory));
    localStorage.setItem('apotek_orders', JSON.stringify(orders));
    localStorage.setItem('apotek_reports', JSON.stringify(reports));
  }, [inventory, orders, reports]);

  // 1. Gudang Logic
  const addStock = (name: string, qty: number, price: number = 5000) => {
    setInventory(prev => {
      const existing = prev.find(i => i.name.toLowerCase() === name.toLowerCase());
      if (existing) {
        return prev.map(i => i.id === existing.id ? { ...i, stock: i.stock + qty } : i);
      }
      return [...prev, { 
        id: Date.now(), 
        name, 
        stock: qty, 
        price,
        lowStockThreshold: 20 
      }];
    });
  };

  const triggerAutoOrder = (item: InventoryItem) => {
    // Logic to prepare an order automatically (simulation only, handled via UI mainly)
    alert(`System Notice: Auto-fill order form triggered for ${item.name}`);
  };

  // 2. Admin Logic
  const createOrder = (name: string, qty: number, supplier: string) => {
    const newOrder: Order = {
      id: Math.floor(Math.random() * 9000) + 1000,
      date: new Date().toLocaleDateString('id-ID'),
      obatName: name,
      qty,
      supplier,
      status: OrderStatus.PENDING,
      estimatedPrice: Math.floor(Math.random() * 20000) + 5000
    };
    setOrders(prev => [...prev, newOrder]);
  };

  const simulateSupplierDelivery = (orderId: number) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: OrderStatus.SHIPPED } : o));
  };

  const processInvoice = (orderId: number, isGoodsGood: boolean) => {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    if (isGoodsGood) {
      // Update Order Status
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: OrderStatus.COMPLETED } : o));
      
      // Update Inventory (Receive Goods)
      setInventory(prev => {
        const existing = prev.find(i => i.name.toLowerCase() === order.obatName.toLowerCase());
        if (existing) {
           return prev.map(i => i.id === existing.id ? { ...i, stock: i.stock + order.qty } : i);
        }
        return [...prev, {
          id: Date.now(),
          name: order.obatName,
          stock: order.qty,
          price: order.estimatedPrice,
          lowStockThreshold: 20
        }];
      });

      // Create Report
      const newReport: Report = {
        id: crypto.randomUUID(),
        date: new Date().toLocaleDateString('id-ID'),
        orderId: order.id,
        obatName: order.obatName,
        qty: order.qty,
        totalCost: order.qty * order.estimatedPrice
      };
      setReports(prev => [...prev, newReport]);

    } else {
      // Cancel Order
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: OrderStatus.CANCELLED } : o));
    }
  };

  return (
    <AppContext.Provider value={{ 
      inventory, 
      orders, 
      reports, 
      addStock, 
      createOrder, 
      simulateSupplierDelivery, 
      processInvoice,
      triggerAutoOrder
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};