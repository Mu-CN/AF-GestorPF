import { Component, OnInit, inject, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { FinanceService, Transaction } from './services/finance';

@Component({
  selector: 'app-root',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent implements OnInit {
  private service = inject(FinanceService);
  private fb = inject(FormBuilder);

  transactions = this.service.transactions;

  balance = computed(() => {
    return this.transactions().reduce((total, item) => {
      return item.type === 'income' ? total + item.amount : total - item.amount;
    }, 0);
  });

  form = this.fb.group({
    description: ['', Validators.required],
    amount: [0, [Validators.required, Validators.min(0.01)]],
    type: ['expense', Validators.required],
    category: ['Alimentação', Validators.required]
  });

  categories = ['Alimentação', 'Transporte', 'Lazer', 'Salário', 'Educação'];

  ngOnInit() {
    this.service.loadTransactions();
  }

  salvar() {
    if (this.form.valid) {
      const novaTransacao = this.form.getRawValue() as Transaction;
      this.service.addTransaction(novaTransacao).subscribe(() => {
        this.form.reset({ type: 'expense', category: 'Alimentação', amount: 0, description: '' });
      });
    }
  }

  deletar(id: string | undefined) {
    if (id) this.service.deleteTransaction(id).subscribe();
  }
}