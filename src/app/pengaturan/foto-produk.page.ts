import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { PLACEHOLDER_IMAGE } from '../config';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';
import { UiService } from '../services/ui.service';

@Component({
  selector: 'app-foto-produk',
  templateUrl: './foto-produk.page.html',
  styleUrls: ['./foto-produk.page.scss'],
  standalone: false
})
export class FotoProdukPage {
  private cdr = inject(ChangeDetectorRef);
  placeholder = PLACEHOLDER_IMAGE;

  products: Product[] = [];
  onlyMissing = false;
  savingId: number | string | null = null;
  brokenIds = new Set<number | string>();

  constructor(
    private productService: ProductService,
    private ui: UiService
  ) {}

  async ionViewWillEnter() {
    this.brokenIds.clear();
    this.products = await this.productService.getAll();
    this.cdr.markForCheck();
  }

  get displayedProducts(): Product[] {
    if (!this.onlyMissing) return this.products;
    return this.products.filter(p => !this.hasValidPhoto(p));
  }

  get missingCount(): number {
    return this.products.filter(p => !this.hasValidPhoto(p)).length;
  }

  get readyCount(): number {
    return this.products.length - this.missingCount;
  }

  hasValidPhoto(product: Product): boolean {
    return Boolean(product.image && product.image.trim()) && !this.brokenIds.has(product.id);
  }

  onImgError(product: Product, event: Event) {
    this.brokenIds.add(product.id);
    const img = event.target as HTMLImageElement;
    if (img.src !== this.placeholder) {
      img.src = this.placeholder;
    }
  }

  async onSelectProductPhoto(product: Product, event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    this.savingId = product.id;
    this.cdr.markForCheck();

    try {
      const dataUrl = await this.compressImage(file);
      const updated = await this.productService.update({ ...product, image: dataUrl });
      if (updated) {
        this.brokenIds.delete(product.id);
        this.products = this.products.map(p => (p.id === product.id ? updated : p));
        await this.ui.success(`Foto "${product.name}" berhasil disimpan.`);
      }
    } finally {
      this.savingId = null;
      input.value = '';
      this.cdr.markForCheck();
    }
  }

  async removeProductPhoto(product: Product) {
    if (this.savingId !== null) return;
    this.savingId = product.id;
    this.cdr.markForCheck();

    try {
      const updated = await this.productService.update({ ...product, image: '' });
      if (updated) {
        this.brokenIds.delete(product.id);
        this.products = this.products.map(p => (p.id === product.id ? updated : p));
        await this.ui.success(`Foto "${product.name}" dihapus.`);
      }
    } finally {
      this.savingId = null;
      this.cdr.markForCheck();
    }
  }

  private compressImage(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Gagal membaca file gambar'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Format gambar tidak didukung'));
        img.onload = () => {
          const maxSide = 600;
          let { width, height } = img;
          if (width > maxSide || height > maxSide) {
            if (width > height) {
              height = Math.round((height * maxSide) / width);
              width = maxSide;
            } else {
              width = Math.round((width * maxSide) / height);
              height = maxSide;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.src = reader.result as string;
      };
      reader.readAsDataURL(file);
    });
  }
}
