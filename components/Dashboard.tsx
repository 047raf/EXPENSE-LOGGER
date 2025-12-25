
import React from 'react';
import { ExpenseStats } from '../types';

interface DashboardProps {
  stats: ExpenseStats;
}

export const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(val);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Balance Card */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full -mr-16 -mt-16 opacity-50"></div>
        <div className="relative">
          <p className="text-slate-500 text-sm font-medium">Total Balance</p>
          <h2 className="text-3xl font-bold text-slate-900 mt-1">{formatCurrency(stats.totalBalance)}</h2>
          <div className="mt-4 flex items-center gap-2">
            <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${stats.totalBalance >= 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {stats.totalBalance >= 0 ? 'Healthy' : 'Deficit'}
            </span>
          </div>
        </div>
      </div>

      {/* Income Card */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
            </svg>
          </div>
          <p className="text-slate-500 text-sm font-medium">Total Income</p>
        </div>
        <h2 className="text-2xl font-bold text-slate-900">{formatCurrency(stats.totalIncome)}</h2>
        <div className="w-full bg-slate-100 h-1.5 rounded-full mt-4">
          <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '100%' }}></div>
        </div>
      </div>

      {/* Expenses Card */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l-5 5m0 0l-5-5m5 5V6" />
            </svg>
          </div>
          <p className="text-slate-500 text-sm font-medium">Total Expenses</p>
        </div>
        <h2 className="text-2xl font-bold text-slate-900">{formatCurrency(stats.totalExpenses)}</h2>
        <div className="w-full bg-slate-100 h-1.5 rounded-full mt-4">
          <div 
            className="bg-rose-500 h-1.5 rounded-full transition-all duration-1000" 
            style={{ width: `${stats.totalIncome > 0 ? Math.min((stats.totalExpenses / stats.totalIncome) * 100, 100) : 0}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};
