import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { ProdukService } from '../services/produk.service';

@Component({
  selector: 'app-produk',
  templateUrl: './produk.page.html',
  styleUrls: ['./produk.page.scss'],
  standalone: false
})
export class ProdukPage {
  private cdr = inject(ChangeDetectorRef);
  ionViewWillEnter() { this.cdr.markForCheck(); }
  kata = '';
  constructor(public produkService: ProdukService) {}
}
