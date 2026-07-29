import React, { useState } from 'react';
import {
  TrendingUp,
  CreditCard,
  Wallet,
  ShieldCheck,
  AlertTriangle,
  Plus,
  Camera,
  Sparkles,
  PieChart as PieChartIcon,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Receipt,
  Search,
  CheckCircle2,
  ChevronRight,
  Zap,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { ExpenseCategoryType } from '../types';

interface DashboardProps {
  setActiveTab: (tab: string) => void;
  onOpenAddExpense: () => void;
  onOpenAddIncome: () => void;
  onOpenReceiptScanner: () => void;
  onOpenAiCopilot: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  setActiveTab,
  onOpenAddExpense,
  onOpenAddIncome,
  onOpenReceiptScanner,
  onOpenAiCopilot,
}) => {
  const {
    currencySymbol,
    totalIncome,
    totalExpenses,
    netRemaining,
    financialHealth,
    expenses,
    incomes,
    budgets,
    savingsGoals,
    getBudgetForCategory,
  } = useFinance();

  const [searchTerm, setSearchTerm] = useState('');

  // Combine and sort recent transactions
  const allTransactions = [
    ...incomes.map((inc) => ({
      id: inc.id,
      title: inc.title,
      amount: inc.amount,
      type: 'income' as const,
      category: inc.category,
      date: inc.date,
      paymentMethod: 'Bank Transfer',
    })),
    ...expenses.map((exp) => ({
      id: exp.id,
      title: exp.title,
      amount: exp.amount,
      type: 'expense' as const,
      category: exp.category,
      date: exp.date,
      paymentMethod: exp.paymentMethod,
    })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const filteredTransactions = allTransactions.filter(
    (t) =>
      t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Spending by Category
  const categoryExpensesMap: Record<string, number> = {};
  expenses.forEach((exp) => {
    categoryExpensesMap[exp.category] = (categoryExpensesMap[exp.category] || 0) + exp.amount;
  });

  const sortedCategories = Object.entries(categoryExpensesMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <div className="space-y-6 pb-12">
      {/* Welcome & Financial Control Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl text-white relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Live Financial Intelligence
              </span>
              <span className="text-xs text-slate-400">July 2026</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
              Financial Control Centre
            </h1>
            <p className="text-slate-300 text-sm mt-1 max-w-xl">
              You saved <strong className="text-emerald-400 font-semibold">{currencySymbol}{netRemaining > 0 ? netRemaining.toLocaleString() : '0'}</strong> this month.
              Your financial health score is rated <strong className="text-white">{financialHealth.status} ({financialHealth.score}/100)</strong>.
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={onOpenAddExpense}
              className="flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-medium text-xs sm:text-sm shadow-md transition active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Record Expense</span>
            </button>

            <button
              onClick={onOpenAddIncome}
              className="flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs sm:text-sm shadow-md transition active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Record Income</span>
            </button>

            <button
              onClick={onOpenReceiptScanner}
              className="flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-medium text-xs sm:text-sm shadow-sm transition active:scale-95"
            >
              <Camera className="w-4 h-4 text-teal-400" />
              <span>Scan Receipt</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Income */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-sm hover:border-slate-700 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
              Total Monthly Income
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-extrabold text-white">
              {currencySymbol}{totalIncome.toLocaleString()}
            </div>
            <p className="text-xs text-emerald-400 mt-1 flex items-center space-x-1 font-medium">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>{incomes.length} active income sources</span>
            </p>
          </div>
        </div>

        {/* Total Expenses */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-sm hover:border-slate-700 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
              Total Expenses
            </span>
            <div className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
              <CreditCard className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-extrabold text-white">
              {currencySymbol}{totalExpenses.toLocaleString()}
            </div>
            <p className="text-xs text-rose-400 mt-1 flex items-center space-x-1 font-medium">
              <ArrowDownRight className="w-3.5 h-3.5" />
              <span>{expenses.length} logged transactions</span>
            </p>
          </div>
        </div>

        {/* Net Cash Flow / Remaining */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-sm hover:border-slate-700 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
              Net Savings / Remaining
            </span>
            <div className="w-9 h-9 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
              <Wallet className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className={`text-2xl font-extrabold ${netRemaining >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {currencySymbol}{netRemaining.toLocaleString()}
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Savings Rate: <strong className="text-slate-200">{financialHealth.savingsRate}%</strong> of income
            </p>
          </div>
        </div>

        {/* Financial Health Score */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-sm hover:border-slate-700 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
              Financial Health
            </span>
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-extrabold text-white">{financialHealth.score}</span>
              <span className="text-xs text-slate-400">/ 100</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                {financialHealth.status}
              </span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-emerald-400 to-indigo-500 h-1.5 rounded-full transition-all duration-500"
                style={{ width: `${financialHealth.score}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Top Spending Categories + Budget Health */}
        <div className="lg:col-span-2 space-y-6">
          {/* Top Spending Categories Breakdown */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-base font-bold text-white flex items-center space-x-2">
                  <PieChartIcon className="w-4 h-4 text-emerald-400" />
                  <span>Top Expense Categories</span>
                </h3>
                <p className="text-xs text-slate-400">Where your money went this month</p>
              </div>
              <button
                onClick={() => setActiveTab('expenses')}
                className="text-xs text-emerald-400 hover:text-emerald-300 font-medium flex items-center space-x-1"
              >
                <span>View All</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              {sortedCategories.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-6">No expenses logged yet.</p>
              ) : (
                sortedCategories.map(([cat, amount]) => {
                  const percentage = totalExpenses > 0 ? Math.round((amount / totalExpenses) * 100) : 0;
                  return (
                    <div key={cat} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-200 flex items-center space-x-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-400" />
                          <span>{cat}</span>
                        </span>
                        <div className="space-x-2">
                          <span className="font-bold text-white">
                            {currencySymbol}{amount.toLocaleString()}
                          </span>
                          <span className="text-slate-400 text-[11px]">({percentage}%)</span>
                        </div>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Budget Health Overview */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-base font-bold text-white flex items-center space-x-2">
                  <PieChartIcon className="w-4 h-4 text-indigo-400" />
                  <span>Budget Tracking Status</span>
                </h3>
                <p className="text-xs text-slate-400">Category allocation & spending thresholds</p>
              </div>
              <button
                onClick={() => setActiveTab('budgets')}
                className="text-xs text-indigo-400 hover:text-indigo-300 font-medium flex items-center space-x-1"
              >
                <span>Manage Budgets</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {budgets.slice(0, 4).map((b) => {
                const { spent, limit, remaining, percent } = getBudgetForCategory(b.category);
                const isOver = percent >= 100;
                const isWarning = percent >= 80 && !isOver;

                return (
                  <div
                    key={b.category}
                    className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-white">{b.category}</span>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                          isOver
                            ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                            : isWarning
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        }`}
                      >
                        {isOver ? 'Overspent!' : isWarning ? 'Near Limit' : 'On Track'}
                      </span>
                    </div>

                    <div className="flex justify-between text-xs text-slate-400">
                      <span>Spent: {currencySymbol}{spent}</span>
                      <span>Budget: {currencySymbol}{limit}</span>
                    </div>

                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          isOver ? 'bg-rose-500' : isWarning ? 'bg-amber-400' : 'bg-emerald-400'
                        }`}
                        style={{ width: `${Math.min(100, percent)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right 1 Column: AI Insights Widget + Savings Goals */}
        <div className="space-y-6">
          {/* Penny AI Companion Box */}
          <div className="bg-gradient-to-b from-indigo-950/80 to-slate-900 border border-indigo-800/50 rounded-2xl p-5 shadow-lg relative overflow-hidden">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-amber-300 shadow-md">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Penny AI Advisor</h3>
                <p className="text-[11px] text-indigo-300">Powered by Gemini 3.6 Flash</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/50 p-3 rounded-xl border border-indigo-900/40">
              💡 <strong>Smart Tip:</strong> Your housing & essential bills constitute 36% of your income. You can safely deposit <strong className="text-emerald-400">{currencySymbol}200</strong> into your Emergency Reserve fund this week!
            </p>

            <button
              onClick={onOpenAiCopilot}
              className="mt-3 w-full py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs flex items-center justify-center space-x-2 shadow-md transition"
            >
              <span>Chat & Ask Penny AI</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Savings Goals Widget */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-base font-bold text-white flex items-center space-x-2">
                  <Target className="w-4 h-4 text-emerald-400" />
                  <span>Savings Targets</span>
                </h3>
                <p className="text-xs text-slate-400">Future financial goals</p>
              </div>
              <button
                onClick={() => setActiveTab('goals')}
                className="text-xs text-emerald-400 hover:text-emerald-300 font-medium flex items-center space-x-1"
              >
                <span>View All</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {savingsGoals.slice(0, 3).map((goal) => {
                const percent = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
                return (
                  <div key={goal.id} className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-white">{goal.title}</span>
                      <span className="text-emerald-400 font-bold">{percent}%</span>
                    </div>

                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>Saved: {currencySymbol}{goal.currentAmount.toLocaleString()}</span>
                      <span>Target: {currencySymbol}{goal.targetAmount.toLocaleString()}</span>
                    </div>

                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-emerald-500 to-teal-400 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: Recent Activity Feed */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
          <div>
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <Receipt className="w-4 h-4 text-slate-400" />
              <span>Recent Transactions</span>
            </h3>
            <p className="text-xs text-slate-400">Latest income & expense records</p>
          </div>

          <div className="flex items-center space-x-2">
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-slate-700"
              />
            </div>
          </div>
        </div>

        {/* Transactions List */}
        <div className="mt-4 divide-y divide-slate-800/60">
          {filteredTransactions.length === 0 ? (
            <p className="text-xs text-slate-500 text-center py-8">No matching transactions found.</p>
          ) : (
            filteredTransactions.slice(0, 6).map((tx) => (
              <div
                key={tx.id}
                className="py-3 flex items-center justify-between hover:bg-slate-850/50 px-2 rounded-lg transition"
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold ${
                      tx.type === 'income'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                    }`}
                  >
                    {tx.type === 'income' ? <TrendingUp className="w-4 h-4" /> : <CreditCard className="w-4 h-4" />}
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-white">{tx.title}</h4>
                    <div className="flex items-center space-x-2 text-[11px] text-slate-400 mt-0.5">
                      <span>{tx.category}</span>
                      <span>•</span>
                      <span>{tx.date}</span>
                      <span>•</span>
                      <span className="text-slate-500">{tx.paymentMethod}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <span
                    className={`text-sm font-bold ${
                      tx.type === 'income' ? 'text-emerald-400' : 'text-slate-200'
                    }`}
                  >
                    {tx.type === 'income' ? '+' : '-'}{currencySymbol}{tx.amount.toLocaleString()}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
