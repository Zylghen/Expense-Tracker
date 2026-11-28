import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CATEGORIES } from '../../models/expense';
import { ExpenseService, sumAmounts } from '../../services/expense.service';

@Component({
  selector: 'app-transactions',
  imports: [FormsModule, RouterLink, CurrencyPipe, DatePipe],
  templateUrl: './transactions.html',
})
export class Transactions {
  private readonly expenseService = inject(ExpenseService);

  readonly categories = CATEGORIES.map((c) => c.name);

  // Filter values. The table updates as soon as one of them changes.
  readonly search = signal('');
  readonly fromDate = signal('');
  readonly toDate = signal('');
  readonly category = signal('');

  // The id of the row that is asking "Delete?" (null = none).
  readonly confirmDeleteId = signal<number | null>(null);

  readonly filtered = computed(() => {
    const text = this.search().trim().toLowerCase();
    return this.expenseService.expenses().filter((e) => {
      if (text && !e.description.toLowerCase().includes(text) && !e.notes.toLowerCase().includes(text)) {
        return false;
      }
      // Dates are "YYYY-MM-DD" strings, so comparing them as text works.
      if (this.fromDate() && e.date < this.fromDate()) return false;
      if (this.toDate() && e.date > this.toDate()) return false;
      if (this.category() && e.category !== this.category()) return false;
      return true;
    });
  });

  readonly filteredTotal = computed(() => sumAmounts(this.filtered()));

  readonly hasFilters = computed(
    () => !!(this.search() || this.fromDate() || this.toDate() || this.category())
  );

  clearFilters(): void {
    this.search.set('');
    this.fromDate.set('');
    this.toDate.set('');
    this.category.set('');
  }

  deleteExpense(id: number): void {
    this.expenseService.delete(id);
    this.confirmDeleteId.set(null);
  }

  readonly confirmReset = signal(false);

  resetSampleData(): void {
    this.expenseService.resetSampleData();
    this.clearFilters();
    this.confirmReset.set(false);
  }
}
