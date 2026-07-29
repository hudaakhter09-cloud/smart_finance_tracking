export type TransactionType = 'income' | 'expense';

export type ExpenseCategoryType = 
  | 'Food' 
  | 'Bills' 
  | 'Transport' 
  | 'Shopping' 
  | 'Entertainment' 
  | 'Health' 
  | 'Travel' 
  | 'Education' 
  | 'Subscriptions' 
  | 'Miscellaneous';

export type IncomeCategoryType = 
  | 'Salary' 
  | 'Freelancing' 
  | 'Business' 
  | 'Investments' 
  | 'Gifts' 
  | 'Other';

export type PaymentMethod = 'Credit Card' | 'Debit Card' | 'Bank Transfer' | 'Cash' | 'Digital Wallet';

export interface IncomeItem {
  id: string;
  title: string;
  amount: number;
  category: IncomeCategoryType;
  date: string; // YYYY-MM-DD
  isRecurring?: boolean;
  notes?: string;
  createdAt: string;
}

export interface ExpenseItem {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategoryType;
  date: string; // YYYY-MM-DD
  paymentMethod: PaymentMethod;
  notes?: string;
  receiptUrl?: string;
  receiptSummary?: string;
  isRecurring?: boolean;
  createdAt: string;
}

export interface CategoryBudget {
  category: ExpenseCategoryType;
  limit: number;
  color: string;
  iconName: string;
}

export interface SavingsGoal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string; // YYYY-MM-DD
  category: string;
  color: string;
  createdAt: string;
}

export type ThemeMode = 'dark' | 'light';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  currencySymbol: string; // e.g. '£', '$', '€', '₹'
  currencyCode: string; // 'GBP', 'USD', 'EUR', 'INR'
  monthlyIncomeTarget?: number;
  joinedDate: string;
  avatarUrl?: string;
  isLoggedIn?: boolean;
  themeMode?: ThemeMode;
  emailNotificationsEnabled?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedAction?: {
    type: 'ADD_EXPENSE' | 'ADD_INCOME' | 'SET_BUDGET' | 'ADD_SAVINGS_GOAL';
    payload: any;
    executed?: boolean;
  };
}

export interface FinancialHealth {
  score: number; // 0 - 100
  status: 'Excellent' | 'Good' | 'Fair' | 'Needs Attention';
  savingsRate: number; // Percentage
  budgetUtilization: number; // Percentage
  topExpenseCategory: ExpenseCategoryType | 'None';
  monthlyNetSavings: number;
}
