import { Injectable } from '@angular/core';
import Dexie, { Table } from 'dexie';
import { Product } from '../models/product.model';

/** Cache produk di IndexedDB (memakai Dexie.js seperti di slide kelas) */
@Injectable({ providedIn: 'root' })
export class IndexedDbService extends Dexie {
  products: Table<Product, number>;

  constructor() {
    super('SimobileDB');
    this.version(1).stores({ products: 'id, category' });   // 'id' = primary key, 'category' = index
    this.products = this.table('products');
  }

  getProducts(): Promise<Product[]> {
    return this.products.toArray();
  }

  getProduct(id: number): Promise<Product | undefined> {
    return this.products.get(id);
  }

  /**
   * Ganti isi cache dengan data terbaru dari server: simpan data baru dulu, lalu hapus produk yang sudah tidak ada di server.
   * Sengaja tanpa this.transaction(): transaksi Dexie dengan async/await bermasalah di Angular + zone.js
   * (error "Transaction committed too early").
   */
  async replaceProducts(list: Product[]): Promise<void> {
    await this.products.bulkPut(list);
    const aktif = new Set(list.map(p => p.id));
    const lama = (await this.products.toCollection().primaryKeys()).filter(id => !aktif.has(id));
    await this.products.bulkDelete(lama);
  }

  async saveProduct(product: Product): Promise<void> {
    await this.products.put(product);   // put = tambah baru atau timpa jika id sudah ada
  }

  async removeProduct(id: number): Promise<void> {
    await this.products.delete(id);
  }
}
