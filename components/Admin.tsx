import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { OrderStatus } from '../types';
import { ShoppingCart, Truck, ClipboardCheck, XCircle, CheckCircle } from 'lucide-react';

interface AdminProps {
  preorderName?: string;
}

const Admin: React.FC<AdminProps> = ({ preorderName }) => {
  const { orders, createOrder, simulateSupplierDelivery, processInvoice } = useApp();
  
  // Form State
  const [orderName, setOrderName] = useState('');
  const [orderQty, setOrderQty] = useState('');
  const [supplier, setSupplier] = useState('PT. Kimia Farma');

  // Load preorder name if exists
  useEffect(() => {
    if (preorderName) {
      setOrderName(preorderName);
      setOrderQty('50'); // Default suggestion
    }
  }, [preorderName]);

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderName && orderQty) {
      createOrder(orderName, parseInt(orderQty), supplier);
      setOrderName('');
      setOrderQty('');
      alert('Surat pesanan berhasil dibuat dan dikirim ke supplier.');
    }
  };

  const handleVerify = (id: number, orderName: string, qty: number) => {
    const isGood = window.confirm(
      `Pengecekan Fisik:\n\nBarang: ${orderName}\nJumlah: ${qty}\n\nApakah kondisi barang sesuai dan baik?`
    );
    processInvoice(id, isGood);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* 2.1 Buat Pesanan */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800 flex items-center mb-4">
          <ShoppingCart className="mr-2 text-blue-600" />
          Admin: Buat Pesanan Baru
        </h2>
        <div className="bg-blue-50 text-blue-800 p-4 rounded-lg mb-6 text-sm">
           <span className="font-semibold">Alur Flowchart:</span> Pesanan Barang &rarr; Tentukan Suplier &rarr; Buat Surat Pesanan.
        </div>
        
        <form onSubmit={handleCreateOrder} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">Nama Obat</label>
            <input
              type="text"
              value={orderName}
              onChange={(e) => setOrderName(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Contoh: Paracetamol"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Jumlah</label>
            <input
              type="number"
              value={orderQty}
              onChange={(e) => setOrderQty(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="0"
              required
              min="1"
            />
          </div>
          <div>
             <label className="block text-sm font-medium text-slate-700 mb-1">Suplier</label>
            <select 
              value={supplier}
              onChange={(e) => setSupplier(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="PT. Kimia Farma">PT. Kimia Farma</option>
              <option value="PT. Kalbe Farma">PT. Kalbe Farma</option>
              <option value="PT. Tempo Scan">PT. Tempo Scan</option>
            </select>
          </div>
          <div className="md:col-span-4 mt-2">
            <button
              type="submit"
              className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors shadow-sm"
            >
              Buat & Kirim Surat Pesanan
            </button>
          </div>
        </form>
      </div>

      {/* 2.2 Daftar Transaksi */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800 flex items-center mb-4">
          <ClipboardCheck className="mr-2 text-indigo-600" />
          Status Transaksi & Penerimaan Faktur
        </h2>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
              <tr>
                <th className="p-3 font-semibold">ID</th>
                <th className="p-3 font-semibold">Item</th>
                <th className="p-3 font-semibold">Suplier</th>
                <th className="p-3 font-semibold">Status</th>
                <th className="p-3 font-semibold text-right">Tindakan Admin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.slice().reverse().map((order) => (
                <tr key={order.id} className="hover:bg-slate-50">
                  <td className="p-3 text-slate-500">#{order.id}</td>
                  <td className="p-3 font-medium">
                    {order.obatName}
                    <div className="text-xs text-slate-500">Qty: {order.qty}</div>
                  </td>
                  <td className="p-3 text-slate-600">{order.supplier}</td>
                  <td className="p-3">
                    <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium 
                      ${order.status === OrderStatus.PENDING ? 'bg-yellow-100 text-yellow-800' : 
                        order.status === OrderStatus.SHIPPED ? 'bg-blue-100 text-blue-800' :
                        order.status === OrderStatus.COMPLETED ? 'bg-green-100 text-green-800' :
                        'bg-red-100 text-red-800'}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    {order.status === OrderStatus.PENDING && (
                      <button
                        onClick={() => simulateSupplierDelivery(order.id)}
                        className="text-xs bg-slate-800 text-white px-3 py-1.5 rounded hover:bg-slate-700 transition flex items-center ml-auto"
                        title="Simulasi: Suplier kirim barang"
                      >
                        <Truck className="w-3 h-3 mr-1" />
                        Simulasi Kirim
                      </button>
                    )}
                    
                    {order.status === OrderStatus.SHIPPED && (
                      <button
                        onClick={() => handleVerify(order.id, order.obatName, order.qty)}
                        className="text-xs bg-indigo-600 text-white px-3 py-1.5 rounded hover:bg-indigo-700 transition flex items-center ml-auto"
                      >
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Terima Faktur & Cek
                      </button>
                    )}

                    {order.status === OrderStatus.COMPLETED && (
                      <span className="text-xs text-green-600 font-medium flex items-center justify-end">
                        <CheckCircle className="w-3 h-3 mr-1" /> Selesai
                      </span>
                    )}
                     {order.status === OrderStatus.CANCELLED && (
                      <span className="text-xs text-red-600 font-medium flex items-center justify-end">
                        <XCircle className="w-3 h-3 mr-1" /> Dibatalkan
                      </span>
                    )}
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-400">Belum ada pesanan aktif.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Admin;