import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Produk, ProdukService } from '../services/produk.service';
import { KeranjangService } from '../services/keranjang.service';

@Component({
  selector: 'app-produk-detail',
  templateUrl: './produk-detail.page.html',
  styleUrls: ['./produk-detail.page.scss'],
  standalone: false
})
export class ProdukDetailPage {
  private cdr = inject(ChangeDetectorRef);
  ionViewWillEnter() { this.cdr.markForCheck(); }
  produk?: Produk;
  pesan = '';
  // gambar kosong disimpan di kode, jadi tetap tampil tanpa internet
  kosong = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="180"><rect width="100%" height="100%" fill="lightgray"/></svg>';

  constructor(private route: ActivatedRoute, private produkService: ProdukService,
    private keranjang: KeranjangService) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.produk = this.produkService.getById(Number(params['id']));
    });
  }
  tambah() {
    this.pesan = this.keranjang.tambah(this.produk!) ? 'Masuk keranjang' : 'Stok tidak cukup';
  }
}
