import React from 'react';
import { useApp } from '../context/AppContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { FileText, TrendingUp, DollarSign } from 'lucide-react';

const Manager: React.FC = () => {
  const { reports } = useApp();

  const totalExpenditure = reports.reduce((acc, curr) => acc + curr.totalCost, 0);
  
  // Aggregate data for chart
  const chartData = reports.map(r => ({
    name: r.obatName,
    cost: r.totalCost,
    date: r.date
  })).slice(-10); // Show last 10 transactions

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Total Transaksi</p>
            <p className="text-2xl font-bold text-slate-800">{reports.length}</p>
          </div>
          <div className="p-3 bg-blue-50 rounded-full text-blue-600">
            <FileText className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Total Pengeluaran (Pembelian)</p>
            <p className="text-2xl font-bold text-emerald-600">
              Rp {totalExpenditure.toLocaleString('id-ID')}
            </p>
          </div>
          <div className="p-3 bg-emerald-50 rounded-full text-emerald-600">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
         <h2 className="text-lg font-bold text-slate-800 flex items-center mb-6">
          <TrendingUp className="mr-2 text-indigo-600" />
          Analisis Pengeluaran Per Transaksi
        </h2>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{fontSize: 12}} stroke="#64748b" />
              <YAxis tick={{fontSize: 12}} stroke="#64748b" />
              <Tooltip 
                formatter={(value: number) => [`Rp ${value.toLocaleString('id-ID')}`, 'Biaya']}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="cost" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#3b82f6' : '#6366f1'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          {reports.length === 0 && (
             <div className="absolute inset-0 flex items-center justify-center text-slate-400 bg-white/50">
               Belum ada data laporan untuk ditampilkan.
             </div>
          )}
        </div>
      </div>

      {/* Detailed Table */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-lg font-bold text-slate-800 mb-4">Laporan Pembelian Terperinci</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
              <tr>
                <th className="p-3">Tanggal</th>
                <th className="p-3">ID Order</th>
                <th className="p-3">Nama Obat</th>
                <th className="p-3">Qty</th>
                <th className="p-3 text-right">Total Biaya</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {reports.slice().reverse().map((report) => (
                <tr key={report.id} className="hover:bg-slate-50">
                  <td className="p-3 text-slate-500">{report.date}</td>
                  <td className="p-3 text-slate-500">#{report.orderId}</td>
                  <td className="p-3 font-medium">{report.obatName}</td>
                  <td className="p-3">{report.qty}</td>
                  <td className="p-3 text-right font-medium text-slate-900">
                    Rp {report.totalCost.toLocaleString('id-ID')}
                  </td>
                </tr>
              ))}
              {reports.length === 0 && (
                <tr>
                   <td colSpan={5} className="p-8 text-center text-slate-400">Data laporan kosong.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Manager;