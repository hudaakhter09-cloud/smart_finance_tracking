import React, { useState } from 'react';
import {
  CreditCard,
  Plus,
  Search,
  Filter,
  Trash2,
  Edit2,
  Calendar,
  Camera,
  Repeat,
  X,
  Tag,
  Receipt,
  FileText,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { ExpenseCategoryType, ExpenseItem, PaymentMethod } from '../types';

interface ExpenseManagerProps {
  isOpenAddModal: boolean;
  onCloseAddModal: () => void;
  onOpenReceiptScanner: () => void;
}

export const ExpenseManager: React.FC<ExpenseManagerProps> = ({
  isOpenAddModal,
  onCloseAddModal,
  onOpenReceiptScanner,
}) => {
  const { expenses, addExpense, editExpense, deleteExpense, currencySymbol, totalExpenses } = useFinance();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedMethod, setSelectedMethod] = useState<string>('All');
  const [editingItem, setEditingItem] = useState<ExpenseItem | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: 'Food' as ExpenseCategoryType,
    date: new Date().toISOString().split('T')[0],
    paymentMethod: 'Debit Card' as PaymentMethod,
    isRecurring: false,
    notes: '',
  });

  const categories: ExpenseCategoryType[] = [
    'Food',
    'Bills',
    'Transport',
    'Shopping',
    'Entertainment',
    'Health',
    'Travel',
    'Education',
    'Subscriptions',
    'Miscellaneous',
  ];

  const paymentMethods: PaymentMethod[] = [
    'Credit Card',
    'Debit Card',
    'Bank Transfer',
    'Cash',
    'Digital Wallet',
  ];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.amount) return;

    if (editingItem) {
      editExpense(editingItem.id, {
        title: formData.title,
        amount: parseFloat(formData.amount) || 0,
        category: formData.category,
        date: formData.date,
        paymentMethod: formData.paymentMethod,
        isRecurring: formData.isRecurring,
        notes: formData.notes,
      });
      setEditingItem(null);
    } else {
      addExpense({
        title: formData.title,
        amount: parseFloat(formData.amount) || 0,
        category: formData.category,
        date: formData.date,
        paymentMethod: formData.paymentMethod,
        isRecurring: formData.isRecurring,
        notes: formData.notes,
      });
    }

    setFormData({
      title: '',
      amount: '',
      category: 'Food',
      date: new Date().toISOString().split('T')[0],
      paymentMethod: 'Debit Card',
      isRecurring: false,
      notes: '',
    });
    onCloseAddModal();
  };

  const handleEditClick = (item: ExpenseItem) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      amount: String(item.amount),
      category: item.category,
      date: item.date,
      paymentMethod: item.paymentMethod,
      isRecurring: !!item.isRecurring,
      notes: item.notes || '',
    });
  };

  const filteredExpenses = expenses.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      (item.notes && item.notes.toLowerCase().includes(search.toLowerCase()));
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesMethod = selectedMethod === 'All' || item.paymentMethod === selectedMethod;
    return matchesSearch && matchesCat && matchesMethod;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <CreditCard className="w-5 h-5 text-rose-400" />
            <span>Expense Management</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Categorize and monitor your spending across cards, bank transfers, and cash.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="text-right">
            <span className="text-xs text-slate-400 block">Total Expenses</span>
            <span className="text-2xl font-extrabold text-white">
              {currencySymbol}{totalExpenses.toLocaleString()}
            </span>
          </div>

          <button
            onClick={onOpenReceiptScanner}
            className="flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-teal-300 border border-teal-500/30 font-medium text-xs sm:text-sm shadow-sm transition active:scale-95"
          >
            <Camera className="w-4 h-4 text-teal-400" />
            <span className="hidden sm:inline">AI Receipt Scanner</span>
          </button>

          <button
            onClick={() => {
              setEditingItem(null);
              setFormData({
                title: '',
                amount: '',
                category: 'Food',
                date: new Date().toISOString().split('T')[0],
                paymentMethod: 'Debit Card',
                isRecurring: false,
                notes: '',
              });
              // Toggle modal
            }}
            className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-medium text-xs sm:text-sm shadow-md transition active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add Expense</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="space-y-3 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search expenses, merchants, notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-slate-700"
            />
          </div>

          <div className="flex items-center space-x-2 text-xs text-slate-400">
            <span>Payment Method:</span>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none"
            >
              <option value="All">All Methods</option>
              {paymentMethods.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pt-2 border-t border-slate-800/80 scrollbar-none">
          <span className="text-xs text-slate-400 flex items-center space-x-1 whitespace-nowrap">
            <Filter className="w-3.5 h-3.5" />
            <span>Category:</span>
          </span>
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition whitespace-nowrap ${
              selectedCategory === 'All'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                : 'text-slate-400 hover:bg-slate-800'
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition ${
                selectedCategory === cat
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                  : 'text-slate-400 hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Expense List */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="px-5 py-3.5 bg-slate-950 border-b border-slate-800 flex justify-between items-center">
          <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Expense Log
          </span>
          <span className="text-xs text-slate-400">
            Showing {filteredExpenses.length} transaction{filteredExpenses.length === 1 ? '' : 's'}
          </span>
        </div>

        <div className="divide-y divide-slate-800">
          {filteredExpenses.length === 0 ? (
            <div className="p-8 text-center text-slate-500 text-xs">
              No expense records found.
            </div>
          ) : (
            filteredExpenses.map((item) => (
              <div
                key={item.id}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-850/50 transition"
              >
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 flex-shrink-0 mt-0.5">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                      {item.isRecurring && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] bg-slate-800 text-slate-300 border border-slate-700 flex items-center space-x-1">
                          <Repeat className="w-3 h-3 text-slate-400" />
                          <span>Monthly</span>
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-slate-400 mt-1">
                      <span className="px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-rose-300 font-medium">
                        {item.category}
                      </span>
                      <span>•</span>
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3 text-slate-500" />
                        <span>{item.date}</span>
                      </span>
                      <span>•</span>
                      <span className="text-slate-400">{item.paymentMethod}</span>
                    </div>
                    {item.notes && (
                      <p className="text-xs text-slate-400 mt-1 italic">
                        "{item.notes}"
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end space-x-4">
                  <span className="text-base font-bold text-white">
                    -{currencySymbol}{item.amount.toLocaleString()}
                  </span>

                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => handleEditClick(item)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                      title="Edit Expense"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteExpense(item.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition"
                      title="Delete Expense"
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

      {/* Add / Edit Expense Modal */}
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
              {editingItem ? 'Edit Expense Record' : 'Record New Expense'}
            </h3>
            <p className="text-xs text-slate-400 mb-5">
              Enter merchant details, amount, category, and payment method.
            </p>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Title / Merchant Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Grocery Store, Netflix Subscription"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-rose-500"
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
                    placeholder="45.00"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value as ExpenseCategoryType })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-rose-500"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Payment Method
                  </label>
                  <select
                    value={formData.paymentMethod}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        paymentMethod: e.target.value as PaymentMethod,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-rose-500"
                  >
                    {paymentMethods.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-1">
                <input
                  type="checkbox"
                  id="recurringExpense"
                  checked={formData.isRecurring}
                  onChange={(e) => setFormData({ ...formData, isRecurring: e.target.checked })}
                  className="rounded border-slate-800 bg-slate-950 text-rose-500 focus:ring-rose-500"
                />
                <label htmlFor="recurringExpense" className="text-xs text-slate-300 cursor-pointer">
                  Mark as recurring monthly bill/subscription
                </label>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Notes / Item details
                </label>
                <textarea
                  rows={2}
                  placeholder="Notes or itemized details..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-rose-500"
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
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-md"
                >
                  {editingItem ? 'Save Changes' : 'Record Expense'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
