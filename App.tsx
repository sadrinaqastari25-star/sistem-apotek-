import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Warehouse from './components/Warehouse';
import Admin from './components/Admin';
import Manager from './components/Manager';
import { TabView } from './types';
import { LayoutDashboard, ShoppingBag, BarChart3, Activity } from 'lucide-react';

const AppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabView>('gudang');
  const [preorderData, setPreorderData] = useState<string | undefined>(undefined);

  const handleTabChange = (tab: TabView) => {
    setActiveTab(tab);
  };

  const handlePreorder = (name: string) => {
    setPreorderData(name);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-white border-r border-slate-200 md:h-screen sticky top-0 z-10">
        <div className="p-6 border-b border-slate-100 flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <Activity size={20} />
          </div>
          <div>
            <h1 className="font-bold text-slate-800 leading-tight">Apotek Dinamis</h1>
            <p className="text-xs text-slate-500">Sistem Simulasi v2.0</p>
          </div>
        </div>
        
        <nav className="p-4 space-y-2">
          <button
            onClick={() => handleTabChange('gudang')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              activeTab === 'gudang' 
                ? 'bg-blue-50 text-blue-700 font-medium shadow-sm ring-1 ring-blue-200' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <LayoutDashboard size={20} />
            <span>Bagian Gudang</span>
          </button>

          <button
            onClick={() => handleTabChange('admin')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              activeTab === 'admin' 
                ? 'bg-blue-50 text-blue-700 font-medium shadow-sm ring-1 ring-blue-200' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <ShoppingBag size={20} />
            <span>Admin & Transaksi</span>
          </button>

          <button
            onClick={() => handleTabChange('manager')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              activeTab === 'manager' 
                ? 'bg-blue-50 text-blue-700 font-medium shadow-sm ring-1 ring-blue-200' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <BarChart3 size={20} />
            <span>Manajer & Laporan</span>
          </button>
        </nav>

        <div className="absolute bottom-0 w-full p-6 text-xs text-slate-400 hidden md:block">
          &copy; {new Date().getFullYear()} Simulasi Apotek
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto h-screen">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 capitalize">
              {activeTab === 'gudang' ? 'Manajemen Stok Gudang' : 
               activeTab === 'admin' ? 'Administrasi & Pemesanan' : 
               'Laporan Manajerial'}
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              {activeTab === 'gudang' && 'Pantau persediaan dan ajukan pemesanan ulang.'}
              {activeTab === 'admin' && 'Kelola surat pesanan, faktur, dan transaksi pembelian.'}
              {activeTab === 'manager' && 'Tinjau kinerja keuangan dan riwayat pembelian.'}
            </p>
          </div>
        </header>

        <div className="max-w-6xl mx-auto">
          {activeTab === 'gudang' && (
            <Warehouse changeTab={handleTabChange} setPreorderData={handlePreorder} />
          )}
          {activeTab === 'admin' && (
            <Admin preorderName={preorderData} />
          )}
          {activeTab === 'manager' && (
            <Manager />
          )}
        </div>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;