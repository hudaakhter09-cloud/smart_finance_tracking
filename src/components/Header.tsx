import React from 'react';
import {
  Wallet,
  Settings,
  ShieldCheck,
  Globe,
  Sun,
  Moon,
  LogOut,
  RefreshCw,
  ArrowLeft,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onGoBack?: () => void;
  onOpenReceiptScanner: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onGoBack,
  onOpenReceiptScanner,
}) => {
  const {
    user,
    currencySymbol,
    resetToDemoData,
    financialHealth,
    themeMode,
    toggleTheme,
    isLoggedIn,
    logout,
  } = useFinance();

  const tabTitles: Record<string, { title: string; subtitle: string }> = {
    dashboard: { title: 'Financial Dashboard', subtitle: 'Live overview of income, expenses, and budget targets' },
    income: { title: 'Income Tracker', subtitle: 'Manage recurring streams, salary, and revenue sources' },
    expenses: { title: 'Expense Manager', subtitle: 'Log payments, scan receipts, and analyze outflows' },
    budgets: { title: 'Category Budgets', subtitle: 'Set monthly limits and track spending caps' },
    goals: { title: 'Savings Goals', subtitle: 'Target savings deposits, milestones, and progress' },
    analytics: { title: 'Analytics & Financial Reports', subtitle: 'Comprehensive charts, breakdowns, and forecasts' },
    settings: { title: 'System Settings', subtitle: 'Currency, display theme, profile, and security preferences' },
  };

  const currentTab = tabTitles[activeTab] || {
    title: 'Smart Expense Tracker',
    subtitle: 'Personal Finance Control Centre',
  };

  const isDark = themeMode === 'dark';

  return (
    <header
      className={`px-4 sm:px-6 py-4 border-b transition-colors duration-200 ${
        isDark
          ? 'bg-purple-950/40 text-slate-100 border-purple-900/60'
          : 'bg-white text-slate-900 border-purple-100'
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Page Title & Subtitle with optional Back Button */}
        <div className="flex items-center space-x-3">
          {activeTab !== 'dashboard' && (
            <button
              onClick={onGoBack || (() => setActiveTab('dashboard'))}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-purple-900/60 hover:bg-purple-800 text-teal-300 border border-teal-500/40 font-bold text-xs shadow-md transition group flex-shrink-0"
              title="Return to Dashboard or Previous Page"
            >
              <ArrowLeft className="w-4 h-4 text-teal-300 group-hover:-translate-x-0.5 transition-transform" />
              <span>Back</span>
            </button>
          )}

          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              {currentTab.title}
            </h2>
            <p className="text-xs text-purple-200 mt-0.5">{currentTab.subtitle}</p>
          </div>
        </div>

        {/* Action Controls Header (NO AI button here as requested) */}
        <div className="flex items-center space-x-2.5">
          {/* Financial Health Indicator */}
          <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-950/80 border border-teal-500/30 text-xs">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                financialHealth.score >= 80 ? 'bg-teal-400 animate-pulse' : 'bg-amber-400'
              }`}
            />
            <span className="text-purple-200 font-medium">
              Health: <strong className="text-teal-300">{financialHealth.score}/100</strong>
            </span>
          </div>

          {/* Quick Settings Link Button */}
          <button
            onClick={() => setActiveTab('settings')}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-purple-900/50 hover:bg-purple-800/80 text-teal-300 border border-teal-500/30 text-xs font-bold transition shadow"
            title="Open System Settings"
          >
            <Settings className="w-4 h-4 text-teal-300" />
            <span className="hidden sm:inline">Settings</span>
          </button>

          {/* Theme Quick Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-slate-950/80 hover:bg-purple-900 text-teal-300 border border-teal-500/30 transition"
            title="Toggle Theme"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-purple-300" />}
          </button>

          {/* Reset Demo Button */}
          <button
            onClick={resetToDemoData}
            className="p-2 rounded-xl text-purple-300 hover:text-white hover:bg-purple-900/60 transition"
            title="Reset Demo Data"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
