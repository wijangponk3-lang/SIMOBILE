import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Item, KeranjangService } from '../services/keranjang.service';
import { TransaksiService } from '../services/transaksi.service';

@Component({
  selector: 'app-keranjang',
  templateUrl: './keranjang.page.html',
  styleUrls: ['./keranjang.page.scss'],
  standalone: false
})
export class KeranjangPage {
  private cdr = inject(ChangeDetectorRef);
  ionViewWillEnter() { this.cdr.markForCheck(); }
  constructor(public keranjang: KeranjangService, private transaksi: TransaksiService,
    private router: Router) {}
  hapus(item: Item) { this.keranjang.hapus(item); }
  konfirmasi() {
    this.transaksi.konfirmasi();
    this.router.navigate(['/transaksi']);
  }
}
