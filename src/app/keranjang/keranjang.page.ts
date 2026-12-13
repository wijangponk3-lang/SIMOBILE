import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CartItem } from '../models/cart-item.model';
import { NewTransaction } from '../models/transaction.model';
import { CartService } from '../services/cart.service';
import { TransactionService } from '../services/transaction.service';
import { UiService } from '../services/ui.service';
import { rupiah } from '../utils/format';

@Component({
  selector: 'app-keranjang',
  templateUrl: './keranjang.page.html',
  styleUrls: ['./keranjang.page.scss'],
  standalone: false
})
export class KeranjangPage {
  private cdr = inject(ChangeDetectorRef);
  rupiah = rupiah;

  customerName = '';
  customerPhone = '';
  isSubmitting = false;

  constructor(
    public cart: CartService,
    private transactionService: TransactionService,
    private ui: UiService,
    private router: Router
  ) {}

  ionViewWillEnter() {
    this.cart.reload();
    this.cdr.markForCheck();
  }

  async tambahQty(item: CartItem) {
    if (!this.cart.increment(item.productId)) {
      await this.ui.warning(`Stok ${item.name} hanya tersisa ${item.stock}.`);
    }
    this.cdr.markForCheck();
  }

  kurangQty(item: CartItem) {
    this.cart.decrement(item.productId);
    this.cdr.markForCheck();
  }

  hapus(productId: number) {
    this.cart.remove(productId);
    this.cdr.markForCheck();
  }

  async konfirmasi() {
    if (this.cart.items.length === 0 || this.isSubmitting) return;
    this.isSubmitting = true;

    const payload: NewTransaction = {
      date: new Date().toISOString(),
      cashier: {
        id: 1,
        name: 'Kasir Utama',
        branch: 'Toko Makmur Jaya'
      },
      customer: {
        name: this.customerName.trim() || 'Pelanggan Umum',
        phone: this.customerPhone.trim()
      },
      items: this.cart.toTransactionItems(),
      total: this.cart.total()
    };

    try {
      const saved = await this.transactionService.create(payload);
      if (saved) {
        this.cart.clear();
        this.customerName = '';
        this.customerPhone = '';
        this.cdr.markForCheck();
        await this.router.navigateByUrl('/transaksi');
      }
    } finally {
      this.isSubmitting = false;
      this.cdr.markForCheck();
    }
  }
}