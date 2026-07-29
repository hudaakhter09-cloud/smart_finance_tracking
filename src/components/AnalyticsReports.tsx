import React, { useState } from 'react';
import {
  BarChart3,
  PieChart,
  Download,
  FileText,
  Calendar,
  TrendingUp,
  CreditCard,
  Printer,
  X,
  CheckCircle2,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

export const AnalyticsReports: React.FC = () => {
  const {
    currencySymbol,
    totalIncome,
    totalExpenses,
    netRemaining,
    financialHealth,
    expenses,
    incomes,
    user,
    budgets,
  } = useFinance();

  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  // Category totals
  const categoryMap: Record<string, number> = {};
  expenses.forEach((e) => {
    categoryMap[e.category] = (categoryMap[e.category] || 0) + e.amount;
  });

  const categoryEntries = Object.entries(categoryMap).sort((a, b) => b[1] - a[1]);

  // Payment method totals
  const methodMap: Record<string, number> = {};
  expenses.forEach((e) => {
    methodMap[e.paymentMethod] = (methodMap[e.paymentMethod] || 0) + e.amount;
  });

  // Export CSV
  const handleDownloadCsv = () => {
    const headers = ['Type', 'Title', 'Category', 'Amount (' + currencySymbol + ')', 'Date', 'Notes/Payment'];
    const rows: string[][] = [];

    incomes.forEach((i) => {
      rows.push(['Income', i.title, i.category, String(i.amount), i.date, i.notes || '']);
    });

    expenses.forEach((e) => {
      rows.push(['Expense', e.title, e.category, String(e.amount), e.date, e.paymentMethod]);
    });

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.map((val) => `"${val.replace(/"/g, '""')}"`).join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `financial_report_${user.name.replace(/\s+/g, '_')}_july_2026.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrintReport = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-12 print:p-0 print:space-y-4">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm print:hidden">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-indigo-400" />
            <span>Reports & Financial Analytics</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Deep insights into income streams, spending velocity, and monthly statements.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsExportModalOpen(true)}
            className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs sm:text-sm shadow-md transition active:scale-95"
          >
            <FileText className="w-4 h-4" />
            <span>Generate Statement</span>
          </button>
        </div>
      </div>

      {/* Analytics KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 print:grid-cols-2">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
            Net Cash Flow
          </span>
          <div className={`text-2xl font-extrabold mt-2 ${netRemaining >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {currencySymbol}{netRemaining.toLocaleString()}
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Income minus expenses balance
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
            Savings Rate
          </span>
          <div className="text-2xl font-extrabold text-white mt-2">
            {financialHealth.savingsRate}%
          </div>
          <p className="text-xs text-emerald-400 mt-1">
            Target benchmark: 20%+
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
            Budget Utilization Rate
          </span>
          <div className="text-2xl font-extrabold text-indigo-400 mt-2">
            {financialHealth.budgetUtilization}%
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Adherence to active caps
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
            Daily Average Spend
          </span>
          <div className="text-2xl font-extrabold text-white mt-2">
            {currencySymbol}{Math.round(totalExpenses / 30).toLocaleString()}
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Based on 30-day projection
          </p>
        </div>
      </div>

      {/* Visual Comparison Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 print:grid-cols-1">
        {/* Category Breakdown Bar Visualizer */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="pb-3 border-b border-slate-800">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <PieChart className="w-4 h-4 text-emerald-400" />
              <span>Spending Breakdown by Category</span>
            </h3>
            <p className="text-xs text-slate-400">Total expense allocation across categories</p>
          </div>

          <div className="space-y-3">
            {categoryEntries.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-6">No expenses logged.</p>
            ) : (
              categoryEntries.map(([category, amount]) => {
                const percent = totalExpenses > 0 ? Math.round((amount / totalExpenses) * 100) : 0;
                return (
                  <div key={category} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-slate-200">{category}</span>
                      <span className="font-bold text-white">
                        {currencySymbol}{amount.toLocaleString()}{' '}
                        <span className="text-slate-400 text-[11px]">({percent}%)</span>
                      </span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-indigo-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Payment Method Distribution */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="pb-3 border-b border-slate-800">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <CreditCard className="w-4 h-4 text-indigo-400" />
              <span>Payment Method Distribution</span>
            </h3>
            <p className="text-xs text-slate-400">Spending channels breakdown</p>
          </div>

          <div className="space-y-3">
            {Object.entries(methodMap).length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-6">No payment channels logged.</p>
            ) : (
              Object.entries(methodMap).map(([method, amount]) => {
                const percent = totalExpenses > 0 ? Math.round((amount / totalExpenses) * 100) : 0;
                return (
                  <div key={method} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-slate-200">{method}</span>
                      <span className="font-bold text-white">
                        {currencySymbol}{amount.toLocaleString()}{' '}
                        <span className="text-slate-400 text-[11px]">({percent}%)</span>
                      </span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-teal-400 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Export Statement Modal */}
      {isExportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 print:relative print:bg-white print:p-0">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 shadow-2xl relative text-slate-100 max-h-[90vh] overflow-y-auto print:max-w-none print:border-none print:shadow-none print:bg-white print:text-slate-900">
            <button
              onClick={() => setIsExportModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 print:hidden"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="border-b border-slate-800 pb-4 mb-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white print:text-slate-900">
                    Monthly Financial Summary Statement
                  </h3>
                  <p className="text-xs text-slate-400 print:text-slate-600">
                    Statement Period: July 2026 • Account Holder: {user.name}
                  </p>
                </div>
                <div className="text-right hidden sm:block">
                  <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg">
                    Verified Financial Record
                  </span>
                </div>
              </div>
            </div>

            {/* Statement Summary Table */}
            <div className="grid grid-cols-3 gap-3 mb-6 bg-slate-950/60 p-4 rounded-xl border border-slate-800 print:bg-slate-100 print:border-slate-300">
              <div>
                <span className="text-[11px] text-slate-400 block print:text-slate-600">Total Income</span>
                <strong className="text-lg text-emerald-400 print:text-emerald-700">
                  {currencySymbol}{totalIncome.toLocaleString()}
                </strong>
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block print:text-slate-600">Total Expenses</span>
                <strong className="text-lg text-rose-400 print:text-rose-700">
                  {currencySymbol}{totalExpenses.toLocaleString()}
                </strong>
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block print:text-slate-600">Net Surplus</span>
                <strong className="text-lg text-white print:text-slate-900">
                  {currencySymbol}{netRemaining.toLocaleString()}
                </strong>
              </div>
            </div>

            {/* Category Summary List */}
            <div className="space-y-3 mb-6">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider print:text-slate-800">
                Category Breakdown
              </h4>
              <div className="divide-y divide-slate-800 border border-slate-800 rounded-xl overflow-hidden print:border-slate-300 print:divide-slate-200">
                {categoryEntries.map(([cat, amount]) => (
                  <div key={cat} className="p-2.5 flex justify-between text-xs print:text-slate-800">
                    <span>{cat}</span>
                    <strong className="text-white print:text-slate-900">
                      {currencySymbol}{amount.toLocaleString()}
                    </strong>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions Bar */}
            <div className="flex justify-between items-center pt-4 border-t border-slate-800 print:hidden">
              <button
                onClick={handleDownloadCsv}
                className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700"
              >
                <Download className="w-4 h-4" />
                <span>Export CSV File</span>
              </button>

              <div className="flex items-center space-x-2">
                <button
                  onClick={handlePrintReport}
                  className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save PDF</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
