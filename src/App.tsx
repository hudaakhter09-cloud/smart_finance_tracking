import React, { useState } from 'react';
import { FinanceProvider, useFinance } from './context/FinanceContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { IncomeManager } from './components/IncomeManager';
import { ExpenseManager } from './components/ExpenseManager';
import { BudgetManager } from './components/BudgetManager';
import { SavingsGoalManager } from './components/SavingsGoalManager';
import { AnalyticsReports } from './components/AnalyticsReports';
import { SettingsPage } from './components/SettingsPage';
import { AICopilotDrawer } from './components/AICopilotDrawer';
import { ReceiptScannerModal } from './components/ReceiptScannerModal';
import { FloatingLumaAvatar } from './components/FloatingLumaAvatar';
import { AuthModal } from './components/AuthModal';

function AppContent() {
  const { themeMode } = useFinance();
  const [activeTab, setActiveTabState] = useState<string>('dashboard');
  const [tabHistory, setTabHistory] = useState<string[]>(['dashboard']);
  const [isAiCopilotOpen, setIsAiCopilotOpen] = useState(false);
  const [isReceiptScannerOpen, setIsReceiptScannerOpen] = useState(false);
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);
  const [isAddIncomeOpen, setIsAddIncomeOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const isDark = themeMode === 'dark';

  const setActiveTab = (tab: string) => {
    if (tab !== activeTab) {
      setTabHistory((prev) => [...prev, tab]);
      setActiveTabState(tab);
    }
  };

  const handleGoBack = () => {
    if (tabHistory.length > 1) {
      const newHistory = [...tabHistory];
      newHistory.pop(); // remove current tab
      const previousTab = newHistory[newHistory.length - 1] || 'dashboard';
      setTabHistory(newHistory);
      setActiveTabState(previousTab);
    } else {
      setActiveTabState('dashboard');
    }
  };

  return (
    <div
      className={`min-h-screen font-sans flex flex-col lg:flex-row transition-colors duration-200 selection:bg-teal-500/30 selection:text-teal-200 ${
        isDark
          ? 'bg-[#0f0c29] text-slate-100'
          : 'bg-slate-100 text-slate-900'
      }`}
    >
      {/* Responsive Sidebar for Finance Options & Settings */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
      />

      {/* Main Workspace Container */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        {/* Top Header (NO AI button as requested) */}
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onGoBack={handleGoBack}
          onOpenReceiptScanner={() => setIsReceiptScannerOpen(true)}
        />

        {/* Workspace Main Views */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20">
          {activeTab === 'dashboard' && (
            <Dashboard
              setActiveTab={setActiveTab}
              onOpenAddExpense={() => {
                setActiveTab('expenses');
                setIsAddExpenseOpen(true);
              }}
              onOpenAddIncome={() => {
                setActiveTab('income');
                setIsAddIncomeOpen(true);
              }}
              onOpenReceiptScanner={() => setIsReceiptScannerOpen(true)}
              onOpenAiCopilot={() => setIsAiCopilotOpen(true)}
            />
          )}

          {activeTab === 'income' && (
            <IncomeManager
              isOpenAddModal={isAddIncomeOpen}
              onCloseAddModal={() => setIsAddIncomeOpen(false)}
            />
          )}

          {activeTab === 'expenses' && (
            <ExpenseManager
              isOpenAddModal={isAddExpenseOpen}
              onCloseAddModal={() => setIsAddExpenseOpen(false)}
              onOpenReceiptScanner={() => setIsReceiptScannerOpen(true)}
            />
          )}

          {activeTab === 'budgets' && <BudgetManager />}

          {activeTab === 'goals' && <SavingsGoalManager />}

          {activeTab === 'analytics' && <AnalyticsReports />}

          {activeTab === 'settings' && <SettingsPage onGoBack={handleGoBack} />}
        </main>

        {/* Footer */}
        <footer className={`border-t py-4 mt-auto ${isDark ? 'border-purple-900/60 bg-purple-950/80 text-purple-300' : 'border-purple-200 bg-white text-slate-600'}`}>
          <div className="max-w-7xl mx-auto px-4 text-center text-xs flex flex-col sm:flex-row items-center justify-between gap-2">
            <span>Smart Expense Tracker © 2026 • Tom AI Cat Companion & Gemini 3.6</span>
            <div className="flex items-center space-x-3">
              <span className="text-teal-300 font-bold">Purple & Teal Theme</span>
              <span>•</span>
              <span>Aurora Borealis AI</span>
            </div>
          </div>
        </footer>
      </div>

      {/* Floating Tom AI Cat Character Avatar (Bottom Right with Aurora Borealis Effects) */}
      <FloatingLumaAvatar onOpenCopilot={() => setIsAiCopilotOpen(true)} />

      {/* AI Copilot Side Drawer - Tom Cat (Aurora Borealis Theme) */}
      <AICopilotDrawer
        isOpen={isAiCopilotOpen}
        onClose={() => setIsAiCopilotOpen(false)}
      />

      {/* AI Receipt Scanner Modal */}
      <ReceiptScannerModal
        isOpen={isReceiptScannerOpen}
        onClose={() => setIsReceiptScannerOpen(false)}
      />

      {/* Auth Security Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <FinanceProvider>
      <AppContent />
    </FinanceProvider>
  );
}
