import React, { useState } from 'react';
import {
  TrendingUp,
  Plus,
  Search,
  Filter,
  Trash2,
  Edit2,
  Calendar,
  Briefcase,
  DollarSign,
  Repeat,
  X,
  Check,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { IncomeCategoryType, IncomeItem } from '../types';

interface IncomeManagerProps {
  isOpenAddModal: boolean;
  onCloseAddModal: () => void;
}

export const IncomeManager: React.FC<IncomeManagerProps> = ({
  isOpenAddModal,
  onCloseAddModal,
}) => {
  const { incomes, addIncome, editIncome, deleteIncome, currencySymbol, totalIncome } = useFinance();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [editingItem, setEditingItem] = useState<IncomeItem | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: 'Salary' as IncomeCategoryType,
    date: new Date().toISOString().split('T')[0],
    isRecurring: false,
    notes: '',
  });

  const categories: IncomeCategoryType[] = [
    'Salary',
    'Freelancing',
    'Business',
    'Investments',
    'Gifts',
    'Other',
  ];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.amount) return;

    if (editingItem) {
      editIncome(editingItem.id, {
        title: formData.title,
        amount: parseFloat(formData.amount) || 0,
        category: formData.category,
        date: formData.date,
        isRecurring: formData.isRecurring,
        notes: formData.notes,
      });
      setEditingItem(null);
    } else {
      addIncome({
        title: formData.title,
        amount: parseFloat(formData.amount) || 0,
        category: formData.category,
        date: formData.date,
        isRecurring: formData.isRecurring,
        notes: formData.notes,
      });
    }

    setFormData({
      title: '',
      amount: '',
      category: 'Salary',
      date: new Date().toISOString().split('T')[0],
      isRecurring: false,
      notes: '',
    });
    onCloseAddModal();
  };

  const handleEditClick = (item: IncomeItem) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      amount: String(item.amount),
      category: item.category,
      date: item.date,
      isRecurring: !!item.isRecurring,
      notes: item.notes || '',
    });
  };

  const filteredIncomes = incomes.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      (item.notes && item.notes.toLowerCase().includes(search.toLowerCase()));
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  // Calculate highest income
  const highestIncome = incomes.reduce(
    (max, item) => (item.amount > max ? item.amount : max),
    0
  );

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner & KPI Cards */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            <span>Income Management</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Track salaries, contract earnings, dividends, and cash inflows.
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <div className="text-right">
            <span className="text-xs text-slate-400 block">Total Income Logged</span>
            <span className="text-2xl font-extrabold text-emerald-400">
              {currencySymbol}{totalIncome.toLocaleString()}
            </span>
          </div>

          <button
            onClick={() => {
              setEditingItem(null);
              setFormData({
                title: '',
                amount: '',
                category: 'Salary',
                date: new Date().toISOString().split('T')[0],
                isRecurring: false,
                notes: '',
              });
              // Toggle modal
            }}
            className="hidden sm:flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs sm:text-sm shadow-md transition active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Income</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl">
        <div className="relative w-full sm:w-72">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search income title or notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-slate-700"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto overflow-x-auto">
          <span className="text-xs text-slate-400 flex items-center space-x-1 whitespace-nowrap">
            <Filter className="w-3.5 h-3.5" />
            <span>Category:</span>
          </span>
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              selectedCategory === 'All'
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                : 'text-slate-400 hover:bg-slate-800'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition ${
                selectedCategory === cat
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'text-slate-400 hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Income Records List */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="px-5 py-3.5 bg-slate-950 border-b border-slate-800 flex justify-between items-center">
          <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Income Entry
          </span>
          <span className="text-xs text-slate-400">
            Showing {filteredIncomes.length} record{filteredIncomes.length === 1 ? '' : 's'}
          </span>
        </div>

        <div className="divide-y divide-slate-800">
          {filteredIncomes.length === 0 ? (
            <div className="p-8 text-center text-slate-500 text-xs">
              No income entries match your filters.
            </div>
          ) : (
            filteredIncomes.map((item) => (
              <div
                key={item.id}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-850/50 transition"
              >
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0 mt-0.5">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                      {item.isRecurring && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] bg-slate-800 text-indigo-300 border border-slate-700 flex items-center space-x-1">
                          <Repeat className="w-3 h-3 text-indigo-400" />
                          <span>Recurring</span>
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-slate-400 mt-1">
                      <span className="px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-slate-300">
                        {item.category}
                      </span>
                      <span>•</span>
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3 text-slate-500" />
                        <span>{item.date}</span>
                      </span>
                    </div>
                    {item.notes && (
                      <p className="text-xs text-slate-400 mt-1 font-normal italic">
                        "{item.notes}"
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end space-x-4">
                  <span className="text-base font-bold text-emerald-400">
                    +{currencySymbol}{item.amount.toLocaleString()}
                  </span>

                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => handleEditClick(item)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                      title="Edit Income"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteIncome(item.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition"
                      title="Delete Income"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Add / Edit Income Modal */}
      {(isOpenAddModal || editingItem) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => {
                setEditingItem(null);
                onCloseAddModal();
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-white mb-1">
              {editingItem ? 'Edit Income Record' : 'Record New Income'}
            </h3>
            <p className="text-xs text-slate-400 mb-5">
              Enter earnings, salary, freelancing, or gift details.
            </p>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Title / Source Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Primary Salary, UX Contract"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Amount ({currencySymbol})
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    placeholder="2500"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value as IncomeCategoryType })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Date Received
                </label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="flex items-center space-x-2 pt-1">
                <input
                  type="checkbox"
                  id="recurring"
                  checked={formData.isRecurring}
                  onChange={(e) => setFormData({ ...formData, isRecurring: e.target.checked })}
                  className="rounded border-slate-800 bg-slate-950 text-emerald-500 focus:ring-emerald-500"
                />
                <label htmlFor="recurring" className="text-xs text-slate-300 cursor-pointer">
                  Mark as recurring monthly income
                </label>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Additional context or invoice ref..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setEditingItem(null);
                    onCloseAddModal();
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-medium hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md"
                >
                  {editingItem ? 'Save Changes' : 'Record Income'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
