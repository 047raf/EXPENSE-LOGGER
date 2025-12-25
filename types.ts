
export type TransactionType = 'income' | 'expense';

export enum Category {
  FOOD = 'Food & Dining',
  TRANSPORT = 'Transportation',
  SHOPPING = 'Shopping',
  ENTERTAINMENT = 'Entertainment',
  BILLS = 'Bills & Utilities',
  HEALTH = 'Health & Wellness',
  EDUCATION = 'Education',
  SALARY = 'Salary',
  INVESTMENT = 'Investment',
  OTHER = 'Other'
}

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: Category;
  date: string;
  note?: string;
}

export interface ExpenseStats {
  totalBalance: number;
  totalIncome: number;
  totalExpenses: number;
  categoryData: { name: string; value: number }[];
  timelineData: { date: string; income: number; expenses: number }[];
}
