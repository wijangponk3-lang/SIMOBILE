import { ChangeDetectorRef, Component, inject, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { PLACEHOLDER_IMAGE } from '../config';
import { Product } from '../models/product.model';
import { CartService } from '../services/cart.service';
import { ProductService } from '../services/product.service';
import { UiService } from '../services/ui.service';
import { rupiah } from '../utils/format';

@Component({
  selector: 'app-produk',
  templateUrl: './produk.page.html',
  styleUrls: ['./produk.page.scss'],
  standalone: false
})
export class ProdukPage implements OnDestroy {
  private cdr = inject(ChangeDetectorRef);
  private sub?: Subscription;
  rupiah = rupiah;
  placeholder = PLACEHOLDER_IMAGE;

  products: Product[] = [];
  categories: string[] = ['Semua'];
  keyword = '';            // terhubung ke kotak cari dengan ngModel
  category = 'Semua';

  constructor(private productService: ProductService, public cart: CartService, private ui: UiService) {}

  async ionViewWillEnter() {
    // saat sinkronisasi selesai (koneksi kembali), daftar di layar ikut diperbarui
    this.sub ??= this.productService.synced$.subscribe(list => this.setProducts(list));
    this.setProducts(await this.productService.getAll());
  }

  private setProducts(list: Product[]) {
    this.products = list;
    this.categories = ['Semua', ...new Set(list.map(p => p.category))];
    this.cdr.markForCheck();
  }

  /** Produk yang tampil: sudah disaring nama (real-time) dan kategori */
  get filtered(): Product[] {
    const key = this.keyword.trim().toLowerCase();
    return this.products.filter(p =>
      (this.category === 'Semua' || p.category === this.category) && p.name.toLowerCase().includes(key));
  }

  async addToCart(product: Product, event: Event) {
    event.stopPropagation();   // jangan ikut membuka halaman detail
    if (this.cart.add(product)) {
      await this.ui.success(`${product.name} masuk keranjang.`);
    } else {
      await this.ui.warning('Jumlah di keranjang sudah sama dengan stok.');
    }
  }

  onImgError(event: Event) {
  const img = event.target as HTMLImageElement;
  if (img.src !== this.placeholder) {
    img.src = this.placeholder;
  }
  }
  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
}
