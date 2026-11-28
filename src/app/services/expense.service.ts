import { Injectable, signal } from '@angular/core';
import { Expense } from '../models/expense';

// The name the data is saved under in the browser's localStorage.
const STORAGE_KEY = 'expense-tracker-data';

/**
 * Keeps the list of expenses and saves it in the browser's localStorage,
 * so the data is still there after the page is refreshed.
 * Every page gets its data from this one service.
 */
@Injectable({ providedIn: 'root' })
export class ExpenseService {
  // All expenses. A signal lets every page update automatically when it changes.
  readonly expenses = signal<Expense[]>(this.load());

  getById(id: number): Expense | undefined {
    return this.expenses().find((e) => e.id === id);
  }

  add(expense: Omit<Expense, 'id'>): void {
    const ids = this.expenses().map((e) => e.id);
    const newId = ids.length > 0 ? Math.max(...ids) + 1 : 1;
    this.expenses.set(sortNewestFirst([...this.expenses(), { ...expense, id: newId }]));
    this.save();
  }

  update(expense: Expense): void {
    this.expenses.set(sortNewestFirst(this.expenses().map((e) => (e.id === expense.id ? expense : e))));
    this.save();
  }

  delete(id: number): void {
    this.expenses.set(this.expenses().filter((e) => e.id !== id));
    this.save();
  }

  // Puts the sample data back (used by the "Reset sample data" button).
  resetSampleData(): void {
    this.expenses.set(createSampleData());
    this.save();
  }

  // Saves the list as text in localStorage.
  private save(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.expenses()));
  }

  // Reads the saved list. The first time (nothing saved yet) it uses the sample data.
  private load(): Expense[] {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return sortNewestFirst(JSON.parse(saved));
    }
    return createSampleData();
  }
}

// ---------- Helper functions used by several pages ----------

// Sorts expenses so the newest date comes first.
function sortNewestFirst(list: Expense[]): Expense[] {
  return list.sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
}

// Turns a Date into "YYYY-MM-DD" using the local time zone.
export function toDateString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// "2026-11-05" -> "2026-11"
export function monthKey(date: string): string {
  return date.slice(0, 7);
}

// "2026-11" -> "November 2026"
export function monthLabel(key: string): string {
  const [year, month] = key.split('-').map(Number);
  return new Date(year, month - 1, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

// Adds up the amounts of a list of expenses.
export function sumAmounts(list: Expense[]): number {
  return Math.round(list.reduce((total, e) => total + e.amount, 0) * 100) / 100;
}

// Sample expenses so the app has something to show the first time it opens.
// Dates are counted back from today, so they always cover this month and the two before it.
function createSampleData(): Expense[] {
  const rows: [number, string, number, string, string][] = [
    // [days ago, description, amount, category, payment]
    [0, 'Coffee before class', 5.75, 'Food', 'Debit Card'],
    [1, 'Groceries', 64.3, 'Food', 'Debit Card'],
    [3, 'Bus pass', 30.0, 'Transportation', 'Debit Card'],
    [5, 'Movie tickets', 24.0, 'Entertainment', 'Credit Card'],
    [8, 'Electric bill', 72.35, 'Utilities', 'Debit Card'],
    [10, 'Textbook', 84.99, 'Shopping', 'Credit Card'],
    [12, 'Lunch with project team', 14.8, 'Food', 'Cash'],
    [15, 'Gas', 45.1, 'Transportation', 'Debit Card'],
    [20, 'Rent', 950.0, 'Housing', 'Debit Card'],
    [24, 'Streaming subscription', 15.49, 'Entertainment', 'Credit Card'],
    [28, 'Groceries', 71.2, 'Food', 'Debit Card'],
    [33, 'Internet bill', 55.0, 'Utilities', 'Debit Card'],
    [37, 'Concert tickets', 60.0, 'Entertainment', 'Credit Card'],
    [41, 'New shoes', 89.95, 'Shopping', 'Credit Card'],
    [45, 'Gas', 42.6, 'Transportation', 'Debit Card'],
    [50, 'Rent', 950.0, 'Housing', 'Debit Card'],
    [55, 'Groceries', 58.4, 'Food', 'Debit Card'],
    [60, 'Electric bill', 80.1, 'Utilities', 'Debit Card'],
    [66, 'Pizza night', 26.5, 'Food', 'Cash'],
    [72, 'Car repair', 210.0, 'Transportation', 'Credit Card'],
    [80, 'Rent', 950.0, 'Housing', 'Debit Card'],
  ];

  const today = new Date();
  return rows.map(([daysAgo, description, amount, category, payment], index) => {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - daysAgo);
    return { id: index + 1, description, amount, date: toDateString(date), category, payment, notes: '' };
  });
}
