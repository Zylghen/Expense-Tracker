import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { ExpenseForm } from './pages/expense-form/expense-form';
import { Transactions } from './pages/transactions/transactions';
import { Summary } from './pages/summary/summary';

// One route for each page of the app.
export const routes: Routes = [
  { path: '', component: Dashboard, title: 'Dashboard - Expense Tracker' },
  { path: 'add', component: ExpenseForm, title: 'Add Expense - Expense Tracker' },
  { path: 'edit/:id', component: ExpenseForm, title: 'Edit Expense - Expense Tracker' },
  { path: 'transactions', component: Transactions, title: 'All Transactions - Expense Tracker' },
  { path: 'summary', component: Summary, title: 'Summary - Expense Tracker' },
  { path: '**', redirectTo: '' },
];
