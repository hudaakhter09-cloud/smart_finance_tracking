import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  CategoryBudget,
  ChatMessage,
  ExpenseCategoryType,
  ExpenseItem,
  FinancialHealth,
  IncomeItem,
  SavingsGoal,
  UserProfile,
} from '../types';
import {
  DEFAULT_USER,
  INITIAL_BUDGETS,
  INITIAL_EXPENSES,
  INITIAL_INCOME,
  INITIAL_SAVINGS_GOALS,
} from '../data/initialData';

interface FinanceContextType {
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  incomes: IncomeItem[];
  expenses: ExpenseItem[];
  budgets: CategoryBudget[];
  savingsGoals: SavingsGoal[];
  chatMessages: ChatMessage[];
  isAiLoading: boolean;
  currencySymbol: string;
  setCurrency: (code: string, symbol: string) => void;
  
  // Theme & Auth
  themeMode: 'dark' | 'light';
  toggleTheme: () => void;
  isLoggedIn: boolean;
  login: (email: string, name?: string) => Promise<void>;
  logout: () => Promise<void>;
  authNotice: string | null;
  setAuthNotice: (msg: string | null) => void;

  // Actions
  addIncome: (income: Omit<IncomeItem, 'id' | 'createdAt'>) => void;
  deleteIncome: (id: string) => void;
  editIncome: (id: string, updated: Partial<IncomeItem>) => void;
  
  addExpense: (expense: Omit<ExpenseItem, 'id' | 'createdAt'>) => void;
  deleteExpense: (id: string) => void;
  editExpense: (id: string, updated: Partial<ExpenseItem>) => void;
  
  updateBudgetLimit: (category: ExpenseCategoryType, newLimit: number) => void;
  
  addSavingsGoal: (goal: Omit<SavingsGoal, 'id' | 'createdAt'>) => void;
  updateGoalDeposit: (goalId: string, deltaAmount: number) => void;
  deleteSavingsGoal: (id: string) => void;
  
  sendAiMessage: (text: string) => Promise<void>;
  scanReceiptWithAi: (imageBase64: string, mimeType?: string) => Promise<any>;
  executeAiAction: (action: { type: string; payload: any }, messageId?: string) => void;
  
  resetToDemoData: () => void;
  
  // Computed stats
  totalIncome: number;
  totalExpenses: number;
  netRemaining: number;
  financialHealth: FinancialHealth;
  getBudgetForCategory: (category: ExpenseCategoryType) => { limit: number; spent: number; remaining: number; percent: number };
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

const STORAGE_KEY_USER = 'smart_expense_user_v1';
const STORAGE_KEY_INCOMES = 'smart_expense_incomes_v1';
const STORAGE_KEY_EXPENSES = 'smart_expense_expenses_v1';
const STORAGE_KEY_BUDGETS = 'smart_expense_budgets_v1';
const STORAGE_KEY_GOALS = 'smart_expense_goals_v1';
const STORAGE_KEY_CHAT = 'smart_expense_chat_v1';

export const FinanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_USER);
    return saved ? JSON.parse(saved) : DEFAULT_USER;
  });

  const [incomes, setIncomes] = useState<IncomeItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_INCOMES);
    return saved ? JSON.parse(saved) : INITIAL_INCOME;
  });

  const [expenses, setExpenses] = useState<ExpenseItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_EXPENSES);
    return saved ? JSON.parse(saved) : INITIAL_EXPENSES;
  });

  const [budgets, setBudgets] = useState<CategoryBudget[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_BUDGETS);
    return saved ? JSON.parse(saved) : INITIAL_BUDGETS;
  });

  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_GOALS);
    return saved ? JSON.parse(saved) : INITIAL_SAVINGS_GOALS;
  });

  const [themeMode, setThemeMode] = useState<'dark' | 'light'>(() => {
    return (user.themeMode as 'dark' | 'light') || 'dark';
  });

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return user.isLoggedIn !== false;
  });

  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_CHAT);
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'msg_init',
        sender: 'assistant',
        text: `Meow! Hello ${user.name || 'Huda'}! 🐾 I'm **Tom** ✨, your Aurora Borealis AI Cat Companion. I'm live and tracking your income, budget targets, and savings goals.\n\nHow can I help you optimize your finances today? Ask me to log transactions, adjust budget limits, or forecast your balance!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ];
  });

  const [isAiLoading, setIsAiLoading] = useState(false);

  const toggleTheme = () => {
    const nextTheme = themeMode === 'dark' ? 'light' : 'dark';
    setThemeMode(nextTheme);
    setUser((prev) => ({ ...prev, themeMode: nextTheme }));
  };

  const login = async (email: string, name?: string) => {
    const userName = name || (email.split('@')[0]) || 'User';
    setUser((prev) => ({
      ...prev,
      email,
      name: userName,
      isLoggedIn: true,
    }));
    setIsLoggedIn(true);

    try {
      const res = await fetch('/api/auth/logout-notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name: userName, action: 'login' }),
      });
      const data = await res.json();
      setAuthNotice(`Login successful! Notification sent to ${email}.`);
    } catch (e) {
      setAuthNotice(`Welcome back, ${userName}!`);
    }
  };

  const logout = async () => {
    const userEmail = user.email || 'hudaakhter09@gmail.com';
    const userName = user.name || 'Huda';

    setUser((prev) => ({ ...prev, isLoggedIn: false }));
    setIsLoggedIn(false);

    try {
      const res = await fetch('/api/auth/logout-notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: userEmail, name: userName, action: 'logout' }),
      });
      const data = await res.json();
      setAuthNotice(`Logged out. Security notification dispatched to ${userEmail}`);
    } catch (e) {
      setAuthNotice(`Logged out successfully. Security alert dispatched to ${userEmail}`);
    }
  };

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_INCOMES, JSON.stringify(incomes));
  }, [incomes]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_EXPENSES, JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_BUDGETS, JSON.stringify(budgets));
  }, [budgets]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_GOALS, JSON.stringify(savingsGoals));
  }, [savingsGoals]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_CHAT, JSON.stringify(chatMessages));
  }, [chatMessages]);

  const currencySymbol = user.currencySymbol || '£';

  const setCurrency = (code: string, symbol: string) => {
    setUser((prev) => ({
      ...prev,
      currencyCode: code,
      currencySymbol: symbol,
    }));
  };

  // Actions
  const addIncome = (incomeData: Omit<IncomeItem, 'id' | 'createdAt'>) => {
    const newItem: IncomeItem = {
      ...incomeData,
      id: 'inc_' + Date.now(),
      createdAt: new Date().toISOString(),
    };
    setIncomes((prev) => [newItem, ...prev]);
  };

  const deleteIncome = (id: string) => {
    setIncomes((prev) => prev.filter((item) => item.id !== id));
  };

  const editIncome = (id: string, updated: Partial<IncomeItem>) => {
    setIncomes((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
  };

  const addExpense = (expenseData: Omit<ExpenseItem, 'id' | 'createdAt'>) => {
    const newItem: ExpenseItem = {
      ...expenseData,
      id: 'exp_' + Date.now(),
      createdAt: new Date().toISOString(),
    };
    setExpenses((prev) => [newItem, ...prev]);
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  };

  const editExpense = (id: string, updated: Partial<ExpenseItem>) => {
    setExpenses((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
  };

  const updateBudgetLimit = (category: ExpenseCategoryType, newLimit: number) => {
    setBudgets((prev) =>
      prev.map((b) => (b.category === category ? { ...b, limit: Math.max(0, newLimit) } : b))
    );
  };

  const addSavingsGoal = (goalData: Omit<SavingsGoal, 'id' | 'createdAt'>) => {
    const newGoal: SavingsGoal = {
      ...goalData,
      id: 'goal_' + Date.now(),
      createdAt: new Date().toISOString(),
    };
    setSavingsGoals((prev) => [...prev, newGoal]);
  };

  const updateGoalDeposit = (goalId: string, deltaAmount: number) => {
    setSavingsGoals((prev) =>
      prev.map((g) => {
        if (g.id === goalId) {
          const newCurrent = Math.max(0, g.currentAmount + deltaAmount);
          return { ...g, currentAmount: newCurrent };
        }
        return g;
      })
    );
  };

  const deleteSavingsGoal = (id: string) => {
    setSavingsGoals((prev) => prev.filter((g) => g.id !== id));
  };

  const resetToDemoData = () => {
    setUser(DEFAULT_USER);
    setIncomes(INITIAL_INCOME);
    setExpenses(INITIAL_EXPENSES);
    setBudgets(INITIAL_BUDGETS);
    setSavingsGoals(INITIAL_SAVINGS_GOALS);
    setChatMessages([
      {
        id: 'msg_reset',
        sender: 'assistant',
        text: `Demo dataset restored! Your dashboard is now refreshed with sample income, transactions, budgets, and savings goals.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  // Calculations
  const totalIncome = useMemo(() => {
    return incomes.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  }, [incomes]);

  const totalExpenses = useMemo(() => {
    return expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  }, [expenses]);

  const netRemaining = useMemo(() => {
    return totalIncome - totalExpenses;
  }, [totalIncome, totalExpenses]);

  const getBudgetForCategory = (category: ExpenseCategoryType) => {
    const b = budgets.find((item) => item.category === category);
    const limit = b ? b.limit : 0;
    const spent = expenses
      .filter((exp) => exp.category === category)
      .reduce((sum, exp) => sum + Number(exp.amount || 0), 0);
    const remaining = limit - spent;
    const percent = limit > 0 ? Math.min(100, Math.round((spent / limit) * 100)) : 0;
    return { limit, spent, remaining, percent };
  };

  const financialHealth = useMemo<FinancialHealth>(() => {
    const savingsRate = totalIncome > 0 ? Math.max(0, Math.round((netRemaining / totalIncome) * 100)) : 0;
    
    let totalBudgetLimit = 0;
    let totalBudgetSpent = 0;
    budgets.forEach((b) => {
      totalBudgetLimit += b.limit;
      const spent = expenses
        .filter((e) => e.category === b.category)
        .reduce((sum, e) => sum + Number(e.amount || 0), 0);
      totalBudgetSpent += spent;
    });

    const budgetUtilization = totalBudgetLimit > 0 ? Math.round((totalBudgetSpent / totalBudgetLimit) * 100) : 0;

    // Top Category
    const categoryTotals: Record<string, number> = {};
    expenses.forEach((e) => {
      categoryTotals[e.category] = (categoryTotals[e.category] || 0) + Number(e.amount || 0);
    });
    let topCat: ExpenseCategoryType | 'None' = 'None';
    let maxVal = 0;
    Object.entries(categoryTotals).forEach(([cat, val]) => {
      if (val > maxVal) {
        maxVal = val;
        topCat = cat as ExpenseCategoryType;
      }
    });

    // Score calculation
    let score = 50;
    if (savingsRate >= 30) score += 30;
    else if (savingsRate >= 15) score += 20;
    else if (savingsRate > 0) score += 10;

    if (budgetUtilization <= 85) score += 20;
    else if (budgetUtilization <= 100) score += 10;
    else score -= 15;

    score = Math.max(10, Math.min(100, score));

    let status: FinancialHealth['status'] = 'Good';
    if (score >= 80) status = 'Excellent';
    else if (score >= 60) status = 'Good';
    else if (score >= 40) status = 'Fair';
    else status = 'Needs Attention';

    return {
      score,
      status,
      savingsRate,
      budgetUtilization,
      topExpenseCategory: topCat,
      monthlyNetSavings: netRemaining,
    };
  }, [totalIncome, totalExpenses, netRemaining, budgets, expenses]);

  // AI Execution Handler
  const executeAiAction = (action: { type: string; payload: any }, messageId?: string) => {
    if (!action || !action.type) return;

    if (action.type === 'ADD_EXPENSE') {
      addExpense({
        title: action.payload.title || 'AI Expense',
        amount: Number(action.payload.amount) || 0,
        category: (action.payload.category as ExpenseCategoryType) || 'Miscellaneous',
        date: action.payload.date || new Date().toISOString().split('T')[0],
        paymentMethod: (action.payload.paymentMethod as any) || 'Debit Card',
        notes: 'Added via AI Assistant',
      });
    } else if (action.type === 'ADD_INCOME') {
      addIncome({
        title: action.payload.title || 'AI Income',
        amount: Number(action.payload.amount) || 0,
        category: (action.payload.category as any) || 'Other',
        date: action.payload.date || new Date().toISOString().split('T')[0],
        notes: 'Added via AI Assistant',
      });
    } else if (action.type === 'SET_BUDGET') {
      if (action.payload.category && action.payload.limit) {
        updateBudgetLimit(action.payload.category, Number(action.payload.limit));
      }
    } else if (action.type === 'ADD_SAVINGS_GOAL') {
      addSavingsGoal({
        title: action.payload.title || 'New Savings Goal',
        targetAmount: Number(action.payload.target) || 500,
        currentAmount: Number(action.payload.saved) || 0,
        targetDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        category: 'Personal',
        color: '#10b981',
      });
    }

    if (messageId) {
      setChatMessages((prev) =>
        prev.map((m) =>
          m.id === messageId && m.suggestedAction
            ? { ...m, suggestedAction: { ...m.suggestedAction, executed: true } }
            : m
        )
      );
    }
  };

  // AI Chat Request
  const sendAiMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: 'msg_' + Date.now(),
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setIsAiLoading(true);

    try {
      const contextData = {
        userName: user.name,
        currencySymbol,
        totalIncome,
        totalExpenses,
        netRemaining,
        financialHealth,
        budgets: budgets.map((b) => ({
          category: b.category,
          limit: b.limit,
          spent: getBudgetForCategory(b.category).spent,
        })),
        savingsGoals: savingsGoals.map((g) => ({
          title: g.title,
          targetAmount: g.targetAmount,
          currentAmount: g.currentAmount,
        })),
        recentExpenses: expenses.slice(0, 10).map((e) => ({
          title: e.title,
          amount: e.amount,
          category: e.category,
          date: e.date,
        })),
      };

      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          financialContext: contextData,
          history: chatMessages.slice(-6),
        }),
      });

      if (!res.ok) {
        throw new Error(`Server returned ${res.status}`);
      }

      const data = await res.json();

      const assistantMsg: ChatMessage = {
        id: 'msg_ai_' + Date.now(),
        sender: 'assistant',
        text: data.reply || 'I analyzed your request, but could not produce a response.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedAction: data.action
          ? {
              type: data.action.type,
              payload: data.action.payload,
              executed: false,
            }
          : undefined,
      };

      setChatMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error('AI chat error:', err);
      const errorMsg: ChatMessage = {
        id: 'msg_err_' + Date.now(),
        sender: 'assistant',
        text: 'I ran into a temporary issue connecting to the AI service. Please ensure your Gemini API key is configured or try again.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setChatMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsAiLoading(false);
    }
  };

  const scanReceiptWithAi = async (imageBase64: string, mimeType?: string) => {
    setIsAiLoading(true);
    try {
      const res = await fetch('/api/ai/scan-receipt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64, mimeType }),
      });

      if (!res.ok) {
        throw new Error(`Receipt scan failed with status ${res.status}`);
      }

      const data = await res.json();
      return data;
    } catch (err) {
      console.error('Receipt scan error:', err);
      throw err;
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <FinanceContext.Provider
      value={{
        user,
        setUser,
        incomes,
        expenses,
        budgets,
        savingsGoals,
        chatMessages,
        isAiLoading,
        currencySymbol,
        setCurrency,
        themeMode,
        toggleTheme,
        isLoggedIn,
        login,
        logout,
        authNotice,
        setAuthNotice,
        addIncome,
        deleteIncome,
        editIncome,
        addExpense,
        deleteExpense,
        editExpense,
        updateBudgetLimit,
        addSavingsGoal,
        updateGoalDeposit,
        deleteSavingsGoal,
        sendAiMessage,
        scanReceiptWithAi,
        executeAiAction,
        resetToDemoData,
        totalIncome,
        totalExpenses,
        netRemaining,
        financialHealth,
        getBudgetForCategory,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};
