import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CATEGORIES } from '../../models/expense';
import { ExpenseService, monthKey, monthLabel, sumAmounts, toDateString } from '../../services/expense.service';

@Component({
  selector: 'app-summary',
  imports: [FormsModule, RouterLink, CurrencyPipe],
  templateUrl: './summary.html',
})
export class Summary {
  private readonly expenseService = inject(ExpenseService);

  readonly monthLabel = monthLabel;

  // Every month that has expenses, plus the current month, newest first.
  readonly months = computed(() => {
    const keys = new Set(this.expenseService.expenses().map((e) => monthKey(e.date)));
    keys.add(monthKey(toDateString(new Date())));
    return [...keys].sort().reverse();
  });

  readonly selectedMonth = signal(monthKey(toDateString(new Date())));

  readonly monthExpenses = computed(() =>
    this.expenseService.expenses().filter((e) => monthKey(e.date) === this.selectedMonth())
  );

  readonly monthTotal = computed(() => sumAmounts(this.monthExpenses()));

  // Total for each category in the selected month, largest first.
  readonly byCategory = computed(() => {
    const total = this.monthTotal();
    return CATEGORIES.map((c) => {
      const amount = sumAmounts(this.monthExpenses().filter((e) => e.category === c.name));
      return { name: c.name, color: c.color, amount, percent: total > 0 ? (amount / total) * 100 : 0 };
    })
      .filter((row) => row.amount > 0)
      .sort((a, b) => b.amount - a.amount);
  });

}
