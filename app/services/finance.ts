import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

export interface Transaction {
  _id?: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date?: string;
}

@Injectable({
  providedIn: 'root'
})
export class FinanceService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/transactions';
  
  #transactions = signal<Transaction[]>([]);
  
  
  transactions = this.#transactions.asReadonly();

  loadTransactions() {
    this.http.get<Transaction[]>(this.apiUrl).subscribe(data => {
      this.#transactions.set(data);
    });
  }

  addTransaction(item: Transaction) {
    return this.http.post<Transaction>(this.apiUrl, item).pipe(
      tap(newItem => {
        
        this.#transactions.update(listaAtual => [newItem, ...listaAtual]);
      })
    );
  }

  deleteTransaction(id: string) {
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
      
        this.#transactions.update(listaAtual => listaAtual.filter(t => t._id !== id));
      })
    );
  }
}