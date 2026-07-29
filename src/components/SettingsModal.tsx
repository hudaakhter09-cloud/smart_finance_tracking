import React, { useState } from 'react';
import { Settings, Moon, Sun, DollarSign, Mail, X, Check, Shield, User } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const { user, setUser, themeMode, toggleTheme, currencySymbol, setCurrency } = useFinance();

  const [nameInput, setNameInput] = useState(user.name);
  const [emailInput, setEmailInput] = useState(user.email);
  const [incomeTargetInput, setIncomeTargetInput] = useState(String(user.monthlyIncomeTarget || 3000));
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const currencies = [
    { code: 'GBP', symbol: '£', label: 'GBP (£) - British Pound' },
    { code: 'USD', symbol: '$', label: 'USD ($) - US Dollar' },
    { code: 'EUR', symbol: '€', label: 'EUR (€) - Euro' },
    { code: 'INR', symbol: '₹', label: 'INR (₹) - Indian Rupee' },
    { code: 'CAD', symbol: '$', label: 'CAD ($) - Canadian Dollar' },
    { code: 'AUD', symbol: '$', label: 'AUD ($) - Australian Dollar' },
    { code: 'JPY', symbol: '¥', label: 'JPY (¥) - Japanese Yen' },
  ];

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setUser((prev) => ({
      ...prev,
      name: nameInput,
      email: emailInput,
      monthlyIncomeTarget: parseFloat(incomeTargetInput) || 3000,
    }));
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-amber-500/30 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative text-slate-100 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-2.5 mb-5 border-b border-slate-800 pb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Application Settings</h3>
            <p className="text-xs text-slate-400">Themes, Currency Preferences & Account Controls</p>
          </div>
        </div>

        {/* Theme Mode Selector */}
        <div className="space-y-4 mb-6">
          <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider">
            Display Theme Mode
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                if (themeMode !== 'dark') toggleTheme();
              }}
              className={`p-3.5 rounded-xl border flex items-center space-x-3 text-xs font-semibold transition ${
                themeMode === 'dark'
                  ? 'bg-amber-500/10 border-amber-400 text-amber-300 shadow-md'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Moon className="w-4 h-4 text-amber-400" />
              <div className="text-left">
                <span className="block font-bold">Navy & Gold Dark</span>
                <span className="text-[10px] opacity-70">Deep Navy canvas</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                if (themeMode !== 'light') toggleTheme();
              }}
              className={`p-3.5 rounded-xl border flex items-center space-x-3 text-xs font-semibold transition ${
                themeMode === 'light'
                  ? 'bg-amber-500/10 border-amber-400 text-amber-300 shadow-md'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Sun className="w-4 h-4 text-amber-400" />
              <div className="text-left">
                <span className="block font-bold">Light Mode</span>
                <span className="text-[10px] opacity-70">Soft Light Navy theme</span>
              </div>
            </button>
          </div>
        </div>

        {/* Currency Preferences */}
        <div className="space-y-3 mb-6">
          <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider">
            Primary Currency Option
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {currencies.map((c) => {
              const isSelected = user.currencyCode === c.code;
              return (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setCurrency(c.code, c.symbol)}
                  className={`p-2.5 rounded-xl border text-xs font-medium flex items-center justify-between transition ${
                    isSelected
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span>{c.label}</span>
                  {isSelected && <Check className="w-4 h-4 text-amber-400" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Account Profile Preferences */}
        <form onSubmit={handleSaveProfile} className="space-y-4 pt-2 border-t border-slate-800">
          <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider">
            Account Profile & Email
          </label>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Account Holder Name
            </label>
            <input
              type="text"
              required
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Gmail Address (For Security Notifications)
            </label>
            <input
              type="email"
              required
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Monthly Income Goal ({currencySymbol})
            </label>
            <input
              type="number"
              step="100"
              value={incomeTargetInput}
              onChange={(e) => setIncomeTargetInput(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-400"
            />
          </div>

          {savedSuccess && (
            <div className="p-2.5 bg-emerald-500/20 text-emerald-300 rounded-xl text-xs font-semibold flex items-center space-x-1.5">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>Settings and Profile updated successfully!</span>
            </div>
          )}

          <div className="flex justify-end space-x-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-medium hover:bg-slate-700"
            >
              Close
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 text-xs font-extrabold shadow-md"
            >
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
