import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CATEGORIES, PAYMENT_METHODS } from '../../models/expense';
import { ExpenseService, toDateString } from '../../services/expense.service';

/**
 * One form for both pages:
 *   /add       -> empty form, saving creates a new expense
 *   /edit/:id  -> form filled with that expense, saving updates it
 */
@Component({
  selector: 'app-expense-form',
  imports: [FormsModule, RouterLink],
  templateUrl: './expense-form.html',
})
export class ExpenseForm {
  private readonly expenseService = inject(ExpenseService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly categories = CATEGORIES.map((c) => c.name);
  readonly paymentMethods = PAYMENT_METHODS;

  editId: number | null = null;
  notFound = false;
  confirmingDelete = false;

  // The values bound to the form fields with [(ngModel)].
  formData = {
    description: '',
    amount: null as number | null,
    date: toDateString(new Date()),
    category: '',
    payment: 'Debit Card',
    notes: '',
  };

  constructor() {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.editId = Number(idParam);
      const expense = this.expenseService.getById(this.editId);
      if (expense) {
        this.formData = { ...expense };
      } else {
        this.notFound = true;
      }
    }
  }

  get isEditing(): boolean {
    return this.editId !== null;
  }

  save(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched(); // shows every error message at once
      return;
    }

    const expense = {
      description: this.formData.description.trim(),
      amount: Math.round(Number(this.formData.amount) * 100) / 100,
      date: this.formData.date,
      category: this.formData.category,
      payment: this.formData.payment,
      notes: this.formData.notes.trim(),
    };

    if (this.editId !== null) {
      this.expenseService.update({ ...expense, id: this.editId });
    } else {
      this.expenseService.add(expense);
    }
    this.router.navigate(['/transactions']);
  }

  deleteExpense(): void {
    if (this.editId !== null) {
      this.expenseService.delete(this.editId);
    }
    this.router.navigate(['/transactions']);
  }
}
