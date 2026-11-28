// The shape of one expense entry.
export interface Expense {
  id: number;
  description: string;
  amount: number;
  date: string; // stored as "YYYY-MM-DD"
  category: string;
  payment: string;
  notes: string;
}

// The categories a user can pick from, with a color for the Summary page.
export const CATEGORIES = [
  { name: 'Housing', color: '#2e6b4f' },
  { name: 'Food', color: '#e08e3c' },
  { name: 'Transportation', color: '#7b68b5' },
  { name: 'Utilities', color: '#4a7fb5' },
  { name: 'Shopping', color: '#b5577a' },
  { name: 'Entertainment', color: '#3fa39a' },
  { name: 'Other', color: '#8a8f8c' },
];

export const PAYMENT_METHODS = ['Cash', 'Debit Card', 'Credit Card'];
