import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { ProdukService } from '../services/produk.service';
import { TransaksiService } from '../services/transaksi.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: false
})
export class DashboardPage {
  private cdr = inject(ChangeDetectorRef);
  ionViewWillEnter() { this.cdr.markForCheck(); }
  constructor(public produkService: ProdukService, public transaksiService: TransaksiService) {}
}
