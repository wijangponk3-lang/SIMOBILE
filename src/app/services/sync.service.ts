import { Injectable } from '@angular/core';
import { ProductService } from './product.service';
import { UiService } from './ui.service';

/** Memantau status jaringan dan menyinkronkan data otomatis saat koneksi kembali */
@Injectable({ providedIn: 'root' })
export class SyncService {
  constructor(private productService: ProductService, private ui: UiService) {
    window.addEventListener('online', () => this.onOnline());
    window.addEventListener('offline', () => {
      this.ui.warning('Koneksi terputus. Aplikasi memakai data produk yang tersimpan.');
    });
  }

  private async onOnline() {
    try {
      await this.productService.sync();
      await this.ui.success('Koneksi kembali. Data produk sudah disinkronkan dengan server.');
    } catch (err) {
      await this.ui.error('Koneksi kembali, tetapi sinkronisasi gagal. ' + this.ui.describeError(err));
    }
  }
}
