import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom, Subject } from 'rxjs';
import { API_URL } from '../config';
import { NewProduct, Product } from '../models/product.model';
import { IndexedDbService } from './indexed-db.service';
import { UiService } from './ui.service';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private url = `${API_URL}/products`;

  /** Memberi tahu halaman bahwa data baru selesai disinkronkan, supaya daftar di layar diperbarui */
  synced$ = new Subject<Product[]>();

  constructor(private http: HttpClient, private db: IndexedDbService, private ui: UiService) {}

  // ===== READ: offline-first =====

  /** Online: ambil dari API lalu simpan ke IndexedDB. Offline atau API error: ambil dari IndexedDB. */
  getAll(): Promise<Product[]> {
    return this.ui.withLoading('Memuat produk...', async () => {
      try {
        return await this.fetchFromServer();
      } catch (err) {
        const cached = await this.db.getProducts();
        const msg = this.ui.describeError(err) + (cached.length ? ' Menampilkan data produk yang tersimpan.' : '');
        await (navigator.onLine ? this.ui.error(msg) : this.ui.warning(msg));
        return cached;   // kosong jika belum pernah ada cache: halaman bisa menampilkan fallback offline
      }
    });
  }

  getById(id: number): Promise<Product | undefined> {
    return this.ui.withLoading('Memuat detail produk...', async () => {
      try {
        if (!navigator.onLine) throw new Error('offline');
        const product = await firstValueFrom(this.http.get<Product>(`${this.url}/${id}`));
        await this.db.saveProduct(product);
        return product;
      } catch (err) {
        const cached = await this.db.getProduct(id);
        if (!cached) await this.ui.error(this.ui.describeError(err));
        return cached;
      }
    });
  }

  /** Dipanggil SyncService saat koneksi kembali. Tanpa loading karena berjalan di latar belakang. Error dilempar ke pemanggil. */
  async sync(): Promise<void> {
    this.synced$.next(await this.fetchFromServer());
  }

  private async fetchFromServer(): Promise<Product[]> {
    if (!navigator.onLine) throw new Error('offline');
    const list = await firstValueFrom(this.http.get<Product[]>(this.url));
    await this.db.replaceProducts(list);
    return list;
  }

  // ===== CREATE, UPDATE, DELETE: hanya bisa saat online =====

  create(data: NewProduct): Promise<Product | null> {
    return this.write('Menyimpan produk...', 'Produk berhasil ditambahkan.', async () => {
      const saved = await firstValueFrom(this.http.post<Product>(this.url, data));
      await this.db.saveProduct(saved);
      return saved;
    });
  }

  update(product: Product): Promise<Product | null> {
    return this.write('Menyimpan perubahan...', 'Produk berhasil diubah.', async () => {
      const saved = await firstValueFrom(this.http.put<Product>(`${this.url}/${product.id}`, product));
      await this.db.saveProduct(saved);
      return saved;
    });
  }

  async remove(id: number): Promise<boolean> {
    const hasil = await this.write('Menghapus produk...', 'Produk berhasil dihapus.', async () => {
      await firstValueFrom(this.http.delete(`${this.url}/${id}`));
      await this.db.removeProduct(id);
      return true;
    });
    return hasil === true;
  }

  /** Kurangi stok setelah transaksi. Dipanggil TransactionService yang sudah menampilkan loading, jadi tidak ada loading di sini. */
  async decreaseStock(id: number, quantity: number): Promise<void> {
    const current = await firstValueFrom(this.http.get<Product>(`${this.url}/${id}`));
    const updated = await firstValueFrom(
      this.http.patch<Product>(`${this.url}/${id}`, { stock: Math.max(0, current.stock - quantity) }));
    await this.db.saveProduct(updated);
  }

  /** Pola yang sama untuk semua operasi tulis: cek online, tampilkan loading, tangkap error. Mengembalikan null jika gagal. */
  private async write<T>(loadingMsg: string, successMsg: string, task: () => Promise<T>): Promise<T | null> {
    if (!navigator.onLine) {
      await this.ui.warning('Anda sedang offline. Perubahan produk hanya bisa disimpan saat online.');
      return null;
    }
    try {
      const result = await this.ui.withLoading(loadingMsg, task);
      await this.ui.success(successMsg);
      return result;
    } catch (err) {
      await this.ui.error(this.ui.describeError(err));
      return null;
    }
  }
}
