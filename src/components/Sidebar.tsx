import React, { useState } from 'react';
import {
  Wallet,
  LayoutDashboard,
  TrendingUp,
  CreditCard,
  PieChart,
  Target,
  BarChart3,
  Settings,
  Menu,
  X,
  Globe,
  ChevronDown,
  LogOut,
  Moon,
  Sun,
  ShieldCheck,
  Search,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { ALL_CURRENCIES } from '../data/currencies';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAuthModal: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  onOpenAuthModal,
}) => {
  const {
    user,
    currencySymbol,
    setCurrency,
    financialHealth,
    themeMode,
    toggleTheme,
    isLoggedIn,
    logout,
  } = useFinance();

  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);
  const [sidebarCurrencySearch, setSidebarCurrencySearch] = useState('');

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'income', label: 'Income', icon: TrendingUp },
    { id: 'expenses', label: 'Expenses', icon: CreditCard },
    { id: 'budgets', label: 'Budgets', icon: PieChart },
    { id: 'goals', label: 'Savings Goals', icon: Target },
    { id: 'analytics', label: 'Analytics & Reports', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const filteredSidebarCurrencies = ALL_CURRENCIES.filter(
    (c) =>
      c.code.toLowerCase().includes(sidebarCurrencySearch.toLowerCase()) ||
      c.label.toLowerCase().includes(sidebarCurrencySearch.toLowerCase()) ||
      c.symbol.includes(sidebarCurrencySearch)
  );

  const isDark = themeMode === 'dark';

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Top Header Bar with Hamburger */}
      <div className={`lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 border-b shadow-md ${
        isDark ? 'bg-purple-950 text-white border-purple-800/80' : 'bg-slate-900 text-white border-purple-900'
      }`}>
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-400 to-cyan-300 flex items-center justify-center text-slate-950 font-black shadow">
            <Wallet className="w-5 h-5 text-slate-950" />
          </div>
          <div>
            <span className="font-extrabold text-sm text-white block leading-tight">Smart Expense Tracker</span>
            <span className="text-[10px] text-teal-300 font-medium">Purple & Teal Financial Control</span>
          </div>
        </div>

        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="p-2 rounded-xl bg-purple-900/60 hover:bg-purple-800 text-teal-300 border border-teal-500/30 transition"
          aria-label="Toggle Sidebar Navigation"
        >
          {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Backdrop for Mobile Sidebar */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm"
        />
      )}

      {/* Main Sidebar Container (Responsive Drawer on Mobile, Sticky Column on Desktop) */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 flex-shrink-0 flex flex-col transition-transform duration-300 ease-in-out border-r ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${
          isDark
            ? 'bg-[#0f0c29] text-purple-100 border-purple-900/60'
            : 'bg-slate-900 text-slate-100 border-purple-950'
        }`}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-purple-900/60 flex items-center space-x-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-teal-400 via-teal-300 to-cyan-200 flex items-center justify-center text-slate-950 font-black shadow-lg ring-2 ring-teal-400/40">
            <Wallet className="w-6 h-6 text-slate-950" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-black text-base text-white tracking-tight">Smart Tracker</span>
              <span className="px-1.5 py-0.2 rounded text-[9px] font-black bg-teal-400 text-slate-950 uppercase">Pro</span>
            </div>
            <p className="text-[11px] text-teal-300 font-medium">Purple & Teal Edition</p>
          </div>
        </div>

        {/* Currency & Financial Health Bar */}
        <div className="px-4 py-3 bg-purple-950/60 border-b border-purple-900/60 flex items-center justify-between text-xs">
          {/* Health Badge */}
          <div className="flex items-center space-x-1.5">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                financialHealth.score >= 80 ? 'bg-teal-400 animate-pulse' : 'bg-amber-400'
              }`}
            />
            <span className="text-[11px] font-bold text-purple-200">
              Health <strong className="text-teal-300">{financialHealth.score}%</strong>
            </span>
          </div>

          {/* Quick Currency Selector */}
          <div className="relative">
            <button
              onClick={() => setIsCurrencyOpen(!isCurrencyOpen)}
              className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-950/80 hover:bg-purple-900/60 text-teal-300 font-bold text-[11px] border border-teal-500/30 transition shadow-sm"
              title="Change Global Currency"
            >
              <span>{currencySymbol} ({user.currencyCode || 'GBP'})</span>
              <ChevronDown className="w-3 h-3 text-teal-400" />
            </button>

            {isCurrencyOpen && (
              <div className="absolute right-0 mt-1.5 w-52 bg-slate-950 border border-teal-500/40 rounded-2xl shadow-2xl p-2 z-50 text-xs space-y-1.5">
                <div className="flex items-center justify-between pb-1 border-b border-purple-900/60 px-1">
                  <span className="text-[10px] uppercase font-bold text-teal-300">Currencies ({ALL_CURRENCIES.length})</span>
                  <button onClick={() => setIsCurrencyOpen(false)} className="text-purple-400 hover:text-white">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="relative">
                  <Search className="w-3 h-3 text-purple-400 absolute left-2.5 top-2" />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={sidebarCurrencySearch}
                    onChange={(e) => setSidebarCurrencySearch(e.target.value)}
                    className="w-full pl-7 pr-2 py-1 bg-purple-950/80 border border-purple-800 rounded-lg text-[11px] text-white placeholder:text-purple-400 focus:outline-none focus:ring-1 focus:ring-teal-400"
                  />
                </div>

                <div className="max-h-56 overflow-y-auto space-y-0.5 scrollbar-thin scrollbar-thumb-purple-800 pr-0.5">
                  {filteredSidebarCurrencies.map((c) => (
                    <button
                      key={c.code}
                      onClick={() => {
                        setCurrency(c.code, c.symbol);
                        setIsCurrencyOpen(false);
                      }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-[11px] font-medium flex items-center justify-between transition ${
                        user.currencyCode === c.code
                          ? 'bg-teal-500/20 text-teal-200 font-bold border border-teal-400/30'
                          : 'text-purple-200 hover:bg-purple-900/60 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center space-x-1.5 min-w-0">
                        <span className="font-bold text-teal-300 min-w-[20px]">{c.symbol}</span>
                        <span className="truncate">{c.code}</span>
                      </div>
                      {user.currencyCode === c.code && <span className="text-teal-400 font-bold text-xs">✓</span>}
                    </button>
                  ))}
                  {filteredSidebarCurrencies.length === 0 && (
                    <div className="p-2 text-center text-[10px] text-purple-400">
                      No currency found
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Items List */}
        <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center space-x-3 px-3.5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-150 ${
                  isActive
                    ? 'bg-gradient-to-r from-teal-500/20 via-purple-800/40 to-teal-500/10 text-teal-200 border border-teal-400/50 shadow-md ring-1 ring-teal-400/30'
                    : 'text-purple-200/80 hover:text-white hover:bg-purple-900/40 border border-transparent'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-teal-300' : 'text-purple-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer User Account & Theme Toggle */}
        <div className="p-4 border-t border-purple-900/60 bg-purple-950/80 space-y-3">
          {/* Quick Theme Toggle */}
          <div className="flex items-center justify-between px-2">
            <span className="text-[11px] font-bold text-purple-300">Display Theme</span>
            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-lg bg-slate-950 hover:bg-purple-900 text-teal-300 border border-teal-500/20 transition"
              title="Toggle Light / Dark Mode"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-purple-300" />}
            </button>
          </div>

          {/* User Profile Pill */}
          <button
            onClick={() => handleNavClick('settings')}
            className="w-full flex items-center space-x-3 p-2.5 rounded-2xl bg-slate-950/80 hover:bg-purple-900/60 border border-purple-800/80 transition text-left"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-teal-400 to-cyan-300 text-slate-950 font-black flex items-center justify-center text-xs shadow">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white truncate">{user.name}</p>
              <p className="text-[10px] text-teal-300 font-mono truncate">{user.email}</p>
            </div>
          </button>
        </div>
      </aside>
    </>
  );
};
