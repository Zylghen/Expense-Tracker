import { Component, computed, inject } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ExpenseService, monthKey, monthLabel, sumAmounts, toDateString } from '../../services/expense.service';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, CurrencyPipe, DatePipe],
  templateUrl: './dashboard.html',
})
export class Dashboard {
  private readonly expenseService = inject(ExpenseService);

  readonly thisMonth = monthKey(toDateString(new Date()));
  readonly thisMonthLabel = monthLabel(this.thisMonth);

  // Expenses with a date in the current month.
  readonly monthExpenses = computed(() =>
    this.expenseService.expenses().filter((e) => monthKey(e.date) === this.thisMonth)
  );

  readonly monthTotal = computed(() => sumAmounts(this.monthExpenses()));

  // The category with the most spending this month.
  readonly topCategory = computed(() => {
    const totals: Record<string, number> = {};
    for (const e of this.monthExpenses()) {
      totals[e.category] = (totals[e.category] ?? 0) + e.amount;
    }
    let best = { name: 'None yet', total: 0 };
    for (const name of Object.keys(totals)) {
      if (totals[name] > best.total) {
        best = { name, total: totals[name] };
      }
    }
    const percent = this.monthTotal() > 0 ? (best.total / this.monthTotal()) * 100 : 0;
    return { name: best.name, percent };
  });

  // The 5 most recent expenses (any month).
  readonly recent = computed(() => this.expenseService.expenses().slice(0, 5));
}
