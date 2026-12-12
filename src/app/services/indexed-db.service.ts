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

  /** Ganti seluruh cache dengan data terbaru dari server, jadi produk yang sudah dihapus di server ikut hilang */
  async replaceProducts(list: Product[]): Promise<void> {
    await this.transaction('rw', this.products, async () => {
      await this.products.clear();
      await this.products.bulkPut(list);
    });
  }

  async saveProduct(product: Product): Promise<void> {
    await this.products.put(product);   // put = tambah baru atau timpa jika id sudah ada
  }

  async removeProduct(id: number): Promise<void> {
    await this.products.delete(id);
  }
}
