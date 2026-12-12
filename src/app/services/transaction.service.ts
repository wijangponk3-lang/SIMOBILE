import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { API_URL } from '../config';
import { NewTransaction, Transaction } from '../models/transaction.model';
import { ProductService } from './product.service';
import { UiService } from './ui.service';

/** Riwayat transaksi hanya dibuat dan dibaca (tidak diubah atau dihapus) agar catatan penjualan tetap utuh */
@Injectable({ providedIn: 'root' })
export class TransactionService {
  private url = `${API_URL}/transactions`;

  constructor(private http: HttpClient, private productService: ProductService, private ui: UiService) {}

  /** Semua transaksi, yang terbaru di atas. Mengembalikan [] jika gagal. */
  async getAll(): Promise<Transaction[]> {
    try {
      const list = await this.ui.withLoading('Memuat transaksi...', () =>
        firstValueFrom(this.http.get<Transaction[]>(this.url)));
      return list.sort((a, b) => +new Date(b.date) - +new Date(a.date));
    } catch (err) {
      await this.ui.error(this.ui.describeError(err));
      return [];
    }
  }

  async getById(id: number): Promise<Transaction | null> {
    try {
      return await this.ui.withLoading('Memuat detail transaksi...', () =>
        firstValueFrom(this.http.get<Transaction>(`${this.url}/${id}`)));
    } catch (err) {
      await this.ui.error(this.ui.describeError(err));
      return null;
    }
  }

  /** Simpan transaksi ke server, lalu kurangi stok setiap produk yang dibeli */
  async create(data: NewTransaction): Promise<Transaction | null> {
    if (!navigator.onLine) {
      await this.ui.warning('Anda sedang offline. Transaksi hanya bisa disimpan saat online.');
      return null;
    }
    try {
      const saved = await this.ui.withLoading('Menyimpan transaksi...', async () => {
        const result = await firstValueFrom(this.http.post<Transaction>(this.url, data));
        for (const item of data.items) {
          await this.productService.decreaseStock(item.productId, item.quantity);
        }
        return result;
      });
      await this.ui.success('Transaksi berhasil disimpan.');
      return saved;
    } catch (err) {
      await this.ui.error(this.ui.describeError(err));
      return null;
    }
  }
}
