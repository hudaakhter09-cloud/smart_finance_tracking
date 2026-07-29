import React, { useState } from 'react';
import {
  PieChart,
  Edit3,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  X,
  Plus,
  ShieldAlert,
  Zap,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { ExpenseCategoryType } from '../types';

export const BudgetManager: React.FC = () => {
  const { budgets, updateBudgetLimit, getBudgetForCategory, currencySymbol, totalExpenses } = useFinance();

  const [editingCategory, setEditingCategory] = useState<ExpenseCategoryType | null>(null);
  const [newLimitInput, setNewLimitInput] = useState<string>('');

  const totalAllocatedBudget = budgets.reduce((sum, b) => sum + b.limit, 0);
  const overallUtilization = totalAllocatedBudget > 0 ? Math.round((totalExpenses / totalAllocatedBudget) * 100) : 0;

  const handleOpenEdit = (category: ExpenseCategoryType, currentLimit: number) => {
    setEditingCategory(category);
    setNewLimitInput(String(currentLimit));
  };

  const handleSaveBudget = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCategory) {
      updateBudgetLimit(editingCategory, parseFloat(newLimitInput) || 0);
      setEditingCategory(null);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <PieChart className="w-5 h-5 text-indigo-400" />
            <span>Monthly Budget Controls</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Set spend limits for categories and receive automatic overspending alerts.
          </p>
        </div>

        <div className="flex items-center space-x-6">
          <div className="text-right">
            <span className="text-xs text-slate-400 block">Total Budget Cap</span>
            <span className="text-2xl font-extrabold text-indigo-400">
              {currencySymbol}{totalAllocatedBudget.toLocaleString()}
            </span>
          </div>

          <div className="text-right">
            <span className="text-xs text-slate-400 block">Spent so far</span>
            <span className={`text-2xl font-extrabold ${overallUtilization > 100 ? 'text-rose-400' : 'text-white'}`}>
              {currencySymbol}{totalExpenses.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Overall Utilization Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-slate-200 uppercase tracking-wider">
            Overall Monthly Budget Utilization
          </span>
          <span className={`font-extrabold text-sm ${overallUtilization > 100 ? 'text-rose-400' : 'text-emerald-400'}`}>
            {overallUtilization}% {overallUtilization > 100 ? '(Over Budget)' : 'Used'}
          </span>
        </div>

        <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden">
          <div
            className={`h-3 rounded-full transition-all duration-500 ${
              overallUtilization > 100
                ? 'bg-rose-500'
                : overallUtilization > 80
                ? 'bg-amber-400'
                : 'bg-emerald-400'
            }`}
            style={{ width: `${Math.min(100, overallUtilization)}%` }}
          />
        </div>

        <p className="text-xs text-slate-400 flex items-center space-x-1">
          <Zap className="w-3.5 h-3.5 text-indigo-400" />
          <span>
            Remaining Total Allowance:{' '}
            <strong className="text-white">
              {currencySymbol}{Math.max(0, totalAllocatedBudget - totalExpenses).toLocaleString()}
            </strong>
          </span>
        </p>
      </div>

      {/* Category Budgets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {budgets.map((b) => {
          const { limit, spent, remaining, percent } = getBudgetForCategory(b.category);
          const isOver = percent >= 100;
          const isWarning = percent >= 80 && !isOver;

          return (
            <div
              key={b.category}
              className={`bg-slate-900 border rounded-2xl p-5 shadow-sm transition hover:border-slate-700 flex flex-col justify-between space-y-4 ${
                isOver
                  ? 'border-rose-500/50 bg-rose-950/10'
                  : isWarning
                  ? 'border-amber-500/40'
                  : 'border-slate-800'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: b.color }} />
                    <h3 className="font-bold text-white text-sm">{b.category}</h3>
                  </div>

                  <button
                    onClick={() => handleOpenEdit(b.category, limit)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                    title="Edit Limit"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Spent: <strong className="text-white">{currencySymbol}{spent}</strong></span>
                    <span>Cap: <strong className="text-slate-400">{currencySymbol}{limit}</strong></span>
                  </div>

                  <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                    <div
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        isOver ? 'bg-rose-500' : isWarning ? 'bg-amber-400' : 'bg-emerald-400'
                      }`}
                      style={{ width: `${Math.min(100, percent)}%` }}
                    />
                  </div>
                </div>

                {/* Status Indicator */}
                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-slate-400">
                    Remaining: <strong className={remaining < 0 ? 'text-rose-400' : 'text-emerald-400'}>
                      {currencySymbol}{remaining}
                    </strong>
                  </span>

                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold flex items-center space-x-1 ${
                      isOver
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        : isWarning
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    }`}
                  >
                    {isOver ? (
                      <>
                        <ShieldAlert className="w-3 h-3 text-rose-400" />
                        <span>Exceeded</span>
                      </>
                    ) : isWarning ? (
                      <>
                        <AlertTriangle className="w-3 h-3 text-amber-300" />
                        <span>Warning (80%+)</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>On Track</span>
                      </>
                    )}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Edit Budget Limit Modal */}
      {editingCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-sm w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setEditingCategory(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-white mb-1">
              Adjust {editingCategory} Budget
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Set maximum monthly spend limit for {editingCategory}.
            </p>

            <form onSubmit={handleSaveBudget} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Monthly Cap ({currencySymbol})
                </label>
                <input
                  type="number"
                  step="10"
                  required
                  value={newLimitInput}
                  onChange={(e) => setNewLimitInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 text-base font-bold"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingCategory(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-medium hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md"
                >
                  Update Limit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
