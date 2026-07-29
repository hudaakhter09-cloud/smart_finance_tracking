import React, { useState } from 'react';
import {
  Settings as SettingsIcon,
  Moon,
  Sun,
  DollarSign,
  Mail,
  User,
  ShieldCheck,
  LogOut,
  CheckCircle2,
  Sparkles,
  Check,
  Lock,
  Globe,
  BellRing,
  Search,
  ArrowLeft,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { ALL_CURRENCIES } from '../data/currencies';

interface SettingsPageProps {
  onGoBack?: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ onGoBack }) => {
  const {
    user,
    setUser,
    themeMode,
    toggleTheme,
    currencySymbol,
    setCurrency,
    isLoggedIn,
    login,
    logout,
    authNotice,
  } = useFinance();

  const [nameInput, setNameInput] = useState(user.name);
  const [emailInput, setEmailInput] = useState(user.email);
  const [incomeTargetInput, setIncomeTargetInput] = useState(String(user.monthlyIncomeTarget || 3000));
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currencySearch, setCurrencySearch] = useState('');

  const isDark = themeMode === 'dark';

  const filteredCurrencies = ALL_CURRENCIES.filter(
    (c) =>
      c.code.toLowerCase().includes(currencySearch.toLowerCase()) ||
      c.label.toLowerCase().includes(currencySearch.toLowerCase()) ||
      c.region.toLowerCase().includes(currencySearch.toLowerCase()) ||
      c.symbol.includes(currencySearch)
  );

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setUser((prev) => ({
      ...prev,
      name: nameInput,
      email: emailInput,
      monthlyIncomeTarget: parseFloat(incomeTargetInput) || 3000,
    }));
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleLogoutAction = async () => {
    setIsSubmitting(true);
    await logout();
    setIsSubmitting(false);
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto pb-12">
      {/* Page Header - Vibrant Purple & Teal Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-purple-900 via-indigo-900 to-purple-950 border border-teal-500/30 shadow-2xl relative overflow-hidden">
        {/* Background Aurora Borealis Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-teal-400/20 via-cyan-400/10 to-purple-500/0 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex items-center space-x-4">
          {onGoBack && (
            <button
              onClick={onGoBack}
              className="p-3 rounded-2xl bg-slate-950/80 hover:bg-slate-900 text-teal-300 border border-teal-500/40 font-bold text-xs shadow-lg transition flex items-center space-x-1.5"
              title="Go back to previous page"
            >
              <ArrowLeft className="w-5 h-5 text-teal-300" />
              <span className="hidden sm:inline">Back</span>
            </button>
          )}

          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-teal-500 to-cyan-400 text-slate-950 flex items-center justify-center font-black shadow-xl ring-2 ring-teal-400/40">
            <SettingsIcon className="w-7 h-7 text-slate-950" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                System Settings
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-teal-400/20 text-teal-300 border border-teal-400/30 uppercase tracking-widest">
                {isDark ? 'Purple & Teal Dark' : 'Teal Light'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-purple-200 mt-1">
              Customize preferences, global currencies, theme styling, and security notifications.
            </p>
          </div>
        </div>

        <div className="relative z-10 flex items-center space-x-3">
          <button
            onClick={toggleTheme}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-slate-950/80 hover:bg-slate-900 text-teal-300 border border-teal-500/30 font-bold text-xs transition shadow-md hover:scale-105 active:scale-95"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-purple-300" />}
            <span>Active: {isDark ? 'Purple Dark' : 'Teal Light'}</span>
          </button>
        </div>
      </div>

      {authNotice && (
        <div className="p-4 bg-teal-500/15 border border-teal-500/40 rounded-2xl text-xs sm:text-sm text-teal-200 flex items-center space-x-3 shadow-lg">
          <CheckCircle2 className="w-5 h-5 text-teal-400 flex-shrink-0" />
          <span>{authNotice}</span>
        </div>
      )}

      {/* Grid Layout for Settings Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Theme & Currency Controls */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Section 1: Display & Visual Theme Mode */}
          <div className={`p-6 rounded-3xl border shadow-xl transition-colors ${
            isDark ? 'bg-purple-950/60 border-purple-800/60 text-white' : 'bg-white border-purple-200 text-slate-900'
          }`}>
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2.5 rounded-xl bg-purple-900/40 text-teal-300 border border-teal-500/30">
                <Moon className="w-5 h-5" />
              </div>
              <div>
                <h3 className={`text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Theme & Visual Experience
                </h3>
                <p className={`text-xs ${isDark ? 'text-purple-200' : 'text-slate-500'}`}>
                  Select your preferred color scheme interface
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {/* Dark Theme Button */}
              <button
                type="button"
                onClick={() => {
                  if (!isDark) toggleTheme();
                }}
                className={`p-4 rounded-2xl border flex items-center space-x-3.5 transition text-left cursor-pointer ${
                  isDark
                    ? 'bg-gradient-to-br from-purple-900 via-indigo-950 to-slate-950 border-teal-400 text-white shadow-xl ring-2 ring-teal-400/30'
                    : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-purple-900 text-teal-300 flex items-center justify-center font-bold flex-shrink-0">
                  <Moon className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center space-x-1.5">
                    <span className={`font-extrabold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      Purple & Teal Dark
                    </span>
                    {isDark && <Check className="w-4 h-4 text-teal-400" />}
                  </div>
                  <span className={`text-[11px] block mt-0.5 ${isDark ? 'text-purple-300' : 'text-slate-500'}`}>
                    Deep Purple canvas with glowing Teal elements
                  </span>
                </div>
              </button>

              {/* Light Theme Button */}
              <button
                type="button"
                onClick={() => {
                  if (isDark) toggleTheme();
                }}
                className={`p-4 rounded-2xl border flex items-center space-x-3.5 transition text-left cursor-pointer ${
                  !isDark
                    ? 'bg-teal-50 border-teal-500 text-slate-900 shadow-xl ring-2 ring-teal-400/30'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-teal-500 text-white flex items-center justify-center font-bold flex-shrink-0">
                  <Sun className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center space-x-1.5">
                    <span className={`font-extrabold text-sm ${!isDark ? 'text-slate-900' : 'text-white'}`}>
                      Teal Light Mode
                    </span>
                    {!isDark && <Check className="w-4 h-4 text-teal-600" />}
                  </div>
                  <span className={`text-[11px] block mt-0.5 ${!isDark ? 'text-slate-600' : 'text-purple-300'}`}>
                    Clean light layout with Teal and Purple accents
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* Section 2: Currency Options */}
          <div className={`p-6 rounded-3xl border shadow-xl transition-colors ${
            isDark ? 'bg-purple-950/60 border-purple-800/60 text-white' : 'bg-white border-purple-200 text-slate-900'
          }`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 rounded-xl bg-purple-900/40 text-teal-300 border border-teal-500/30">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h3 className={`text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Global Currency Selection ({ALL_CURRENCIES.length} Currencies)
                  </h3>
                  <p className={`text-xs ${isDark ? 'text-purple-200' : 'text-slate-500'}`}>
                    Active Symbol: <strong className="text-teal-400 font-bold">{user.currencyCode || 'GBP'} ({currencySymbol})</strong>
                  </p>
                </div>
              </div>

              {/* Currency Search Input */}
              <div className="relative min-w-[220px]">
                <Search className={`w-4 h-4 absolute left-3 top-2.5 ${isDark ? 'text-purple-400' : 'text-slate-400'}`} />
                <input
                  type="text"
                  placeholder="Search currency or country..."
                  value={currencySearch}
                  onChange={(e) => setCurrencySearch(e.target.value)}
                  className={`w-full pl-9 pr-3 py-2 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-teal-400 ${
                    isDark
                      ? 'bg-slate-950 border border-purple-800 text-white placeholder:text-purple-400'
                      : 'bg-slate-50 border border-slate-300 text-slate-900 placeholder:text-slate-400'
                  }`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2 max-h-80 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-purple-800">
              {filteredCurrencies.map((c) => {
                const isSelected = user.currencyCode === c.code;
                return (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => setCurrency(c.code, c.symbol)}
                    className={`p-3.5 rounded-2xl border text-xs font-semibold flex flex-col justify-between transition text-left cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-r from-teal-500/20 to-emerald-500/20 border-teal-400 text-teal-300 shadow-lg ring-1 ring-teal-400/40'
                        : isDark
                        ? 'bg-slate-950/70 border-purple-900/80 text-purple-200 hover:bg-purple-900/40'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-1">
                      <span className="text-lg font-black text-teal-400">{c.symbol}</span>
                      {isSelected && <Check className="w-4 h-4 text-teal-400" />}
                    </div>
                    <div>
                      <span className={`block font-bold text-xs ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {c.code}
                      </span>
                      <span className={`text-[10px] truncate block ${isDark ? 'text-purple-300/80' : 'text-slate-500'}`}>
                        {c.region}
                      </span>
                    </div>
                  </button>
                );
              })}
              {filteredCurrencies.length === 0 && (
                <div className={`col-span-full p-4 text-center text-xs ${isDark ? 'text-purple-300' : 'text-slate-500'}`}>
                  No currencies matched "{currencySearch}"
                </div>
              )}
            </div>
          </div>

          {/* Section 3: Profile Configuration */}
          <div className={`p-6 rounded-3xl border shadow-xl transition-colors ${
            isDark ? 'bg-purple-950/60 border-purple-800/60 text-white' : 'bg-white border-purple-200 text-slate-900'
          }`}>
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2.5 rounded-xl bg-purple-900/40 text-teal-300 border border-teal-500/30">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h3 className={`text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Account Profile & Monthly Target
                </h3>
                <p className={`text-xs ${isDark ? 'text-purple-200' : 'text-slate-500'}`}>
                  Update personal info and target monthly income goal
                </p>
              </div>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-xs font-bold mb-1 ${isDark ? 'text-purple-200' : 'text-slate-700'}`}>
                    Account Holder Name
                  </label>
                  <input
                    type="text"
                    required
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className={`w-full px-4 py-2.5 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-teal-400 ${
                      isDark
                        ? 'bg-slate-950 border border-purple-800 text-white'
                        : 'bg-slate-50 border border-slate-300 text-slate-900'
                    }`}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-bold mb-1 ${isDark ? 'text-purple-200' : 'text-slate-700'}`}>
                    Gmail Address (Security Notifications)
                  </label>
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className={`w-full px-4 py-2.5 rounded-xl text-xs font-mono focus:outline-none focus:ring-2 focus:ring-teal-400 ${
                      isDark
                        ? 'bg-slate-950 border border-purple-800 text-white'
                        : 'bg-slate-50 border border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs font-bold mb-1 ${isDark ? 'text-purple-200' : 'text-slate-700'}`}>
                  Monthly Income Target ({currencySymbol})
                </label>
                <input
                  type="number"
                  step="100"
                  value={incomeTargetInput}
                  onChange={(e) => setIncomeTargetInput(e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-teal-400 ${
                    isDark
                      ? 'bg-slate-950 border border-purple-800 text-white'
                      : 'bg-slate-50 border border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              {savedSuccess && (
                <div className="p-3 bg-teal-500/20 text-teal-300 rounded-xl text-xs font-bold flex items-center space-x-2 border border-teal-500/40">
                  <Check className="w-4 h-4 text-teal-400" />
                  <span>Settings updated successfully!</span>
                </div>
              )}

              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-400 hover:from-teal-400 hover:to-emerald-300 text-slate-950 font-extrabold text-xs shadow-lg transition cursor-pointer"
              >
                Save Profile Changes
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Account Security & Logout Card */}
        <div className="space-y-6">
          <div className={`p-6 rounded-3xl border shadow-xl flex flex-col justify-between transition-colors ${
            isDark ? 'bg-purple-950/60 border-purple-800/60 text-white' : 'bg-white border-purple-200 text-slate-900'
          }`}>
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2.5 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className={`text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Account & Logout
                  </h3>
                  <p className={`text-xs ${isDark ? 'text-purple-200' : 'text-slate-500'}`}>
                    Security & Session Management
                  </p>
                </div>
              </div>

              <div className={`p-4 rounded-2xl border mb-4 space-y-2 ${
                isDark ? 'bg-slate-950 border-purple-900/80' : 'bg-slate-50 border-slate-200'
              }`}>
                <span className="text-[10px] uppercase font-bold text-purple-400 tracking-wider">Active Account</span>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-teal-400 text-slate-950 font-black flex items-center justify-center text-sm shadow">
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <p className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>{user.name}</p>
                    <p className="text-xs text-teal-400 font-mono truncate max-w-[170px]">{user.email}</p>
                  </div>
                </div>
              </div>

              <div className={`p-3.5 border rounded-2xl text-xs space-y-2 mb-6 ${
                isDark ? 'bg-purple-900/40 border-purple-700/50 text-purple-200' : 'bg-purple-50 border-purple-200 text-slate-700'
              }`}>
                <div className="flex items-center space-x-1.5 text-teal-400 font-bold">
                  <BellRing className="w-4 h-4 text-teal-400" />
                  <span>Gmail Dispatch Notification</span>
                </div>
                <p className="text-[11px] leading-relaxed">
                  When you click Logout below, an automated security notification will be logged and dispatched to <strong className="text-teal-400 font-mono">{user.email}</strong> to verify your account session closure.
                </p>
              </div>
            </div>

            <button
              onClick={handleLogoutAction}
              disabled={isSubmitting}
              className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-extrabold text-xs flex items-center justify-center space-x-2 shadow-xl transition disabled:opacity-50 cursor-pointer"
            >
              <LogOut className="w-4.5 h-4.5" />
              <span>{isSubmitting ? 'Dispatching Email & Logging out...' : 'Logout Account'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
