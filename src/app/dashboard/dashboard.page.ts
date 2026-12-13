import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { ProductService } from '../services/product.service';
import { TransactionService } from '../services/transaction.service';
import { rupiah } from '../utils/format';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: false
})
export class DashboardPage {
  private cdr = inject(ChangeDetectorRef);
  rupiah = rupiah;
  today = new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  totalProducts = 0;
  transactionsToday = 0;
  revenueToday = 0;
  bestSeller = 'Belum ada';
  bestSellerQty = 0;

  constructor(private productService: ProductService, private transactionService: TransactionService) {}

  /** Dipanggil Ionic setiap halaman ini dibuka, jadi angka selalu terbaru */
  async ionViewWillEnter() {
    this.totalProducts = (await this.productService.getAll()).length;

    const all = await this.transactionService.getAll();
    const todayText = new Date().toDateString();
    const todays = all.filter(t => new Date(t.date).toDateString() === todayText);
    this.transactionsToday = todays.length;
    this.revenueToday = todays.reduce((sum, t) => sum + t.total, 0);

    // produk terlaris = jumlah terjual terbanyak dari semua transaksi
    const sold = new Map<string, number>();
    for (const t of all) {
      for (const item of t.items) sold.set(item.name, (sold.get(item.name) ?? 0) + item.quantity);
    }
    const top = [...sold.entries()].sort((a, b) => b[1] - a[1])[0];
    this.bestSeller = top ? top[0] : 'Belum ada';
    this.bestSellerQty = top ? top[1] : 0;

    this.cdr.markForCheck();
  }
}
