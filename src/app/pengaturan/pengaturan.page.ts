import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { ProductService } from '../services/product.service';
import { ThemeService } from '../services/theme.service';
import { UiService } from '../services/ui.service';

@Component({
  selector: 'app-pengaturan',
  templateUrl: './pengaturan.page.html',
  styleUrls: ['./pengaturan.page.scss'],
  standalone: false
})
export class PengaturanPage {
  private cdr = inject(ChangeDetectorRef);

  totalProducts = 0;
  missingPhotos = 0;

  constructor(
    public theme: ThemeService,
    private productService: ProductService,
    private ui: UiService
  ) {}

  async ionViewWillEnter() {
    const list = await this.productService.getAll();
    this.totalProducts = list.length;
    this.missingPhotos = list.filter(p => !p.image || !p.image.trim()).length;
    this.cdr.markForCheck();
  }

  onToggleDark(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.theme.setDark(checked);
  }

  async clearCartCache() {
    localStorage.removeItem('simobile_cart');
    await this.ui.success('Cache keranjang lokal berhasil dibersihkan.');
  }
}