import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Package, AlertTriangle, Plus, ArrowRight } from 'lucide-react';
import { TabView } from '../types';

interface WarehouseProps {
  changeTab: (tab: TabView) => void;
  setPreorderData: (name: string) => void;
}

const Warehouse: React.FC<WarehouseProps> = ({ changeTab, setPreorderData }) => {
  const { inventory, addStock } = useApp();
  const [newItemName, setNewItemName] = useState('');
  const [newItemQty, setNewItemQty] = useState('');

  const handleAddStock = (e: React.FormEvent) => {
    e.preventDefault();
    if (newItemName && newItemQty) {
      addStock(newItemName, parseInt(newItemQty));
      setNewItemName('');
      setNewItemQty('');
      alert("Stok manual berhasil ditambahkan.");
    }
  };

  const handleOrderRequest = (itemName: string) => {
    setPreorderData(itemName);
    changeTab('admin');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800 flex items-center mb-4">
          <Package className="mr-2 text-blue-600" />
          Inventaris Apotek
        </h2>
        <p className="text-slate-500 mb-6 text-sm">
          Modul ini mensimulasikan pengecekan fisik persediaan. Jika stok rendah, sistem akan merekomendasikan pemesanan.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
              <tr>
                <th className="p-4 font-semibold">Nama Obat</th>
                <th className="p-4 font-semibold">Stok Saat Ini</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {inventory.map((item) => {
                const isLow = item.stock <= item.lowStockThreshold;
                return (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-medium text-slate-900">{item.name}</td>
                    <td className="p-4">{item.stock} unit</td>
                    <td className="p-4">
                      {isLow ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                          <AlertTriangle className="w-3 h-3 mr-1" />
                          Stok Rendah
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Aman
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      {isLow && (
                        <button
                          onClick={() => handleOrderRequest(item.name)}
                          className="inline-flex items-center text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md transition-colors shadow-sm"
                        >
                          Pesan Sekarang
                          <ArrowRight className="w-3 h-3 ml-1" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
              {inventory.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-slate-400">
                    Belum ada data inventaris.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Manual Input Section */}
      <div className="bg-slate-50 p-6 rounded-xl border border-dashed border-slate-300">
        <h3 className="text-lg font-semibold text-slate-700 mb-3 flex items-center">
          <Plus className="w-5 h-5 mr-2" />
          Input Barang Baru / Manual Restock
        </h3>
        <form onSubmit={handleAddStock} className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            placeholder="Nama Obat"
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
            className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            required
          />
          <input
            type="number"
            placeholder="Jumlah"
            value={newItemQty}
            onChange={(e) => setNewItemQty(e.target.value)}
            className="w-full sm:w-32 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            required
            min="1"
          />
          <button
            type="submit"
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-medium transition-colors shadow-sm"
          >
            Tambah Stok
          </button>
        </form>
      </div>
    </div>
  );
};

export default Warehouse;