import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Transaction } from '../models/transaction.model';
import { TransactionService } from '../services/transaction.service';
import { rupiah } from '../utils/format';

@Component({
  selector: 'app-transaksi',
  templateUrl: './transaksi.page.html',
  styleUrls: ['./transaksi.page.scss'],
  standalone: false
})
export class TransaksiPage {
  private cdr = inject(ChangeDetectorRef);
  rupiah = rupiah;

  transactions: Transaction[] = [];
  expandedId: number | null = null;

  constructor(private transactionService: TransactionService) {}

  async ionViewWillEnter() {
    this.transactions = await this.transactionService.getAll();
    if (this.transactions.length > 0 && this.expandedId === null) {
      this.expandedId = this.transactions[0].id;
    }
    this.cdr.markForCheck();
  }

  toggleDetail(id: number) {
    this.expandedId = this.expandedId === id ? null : id;
  }
}