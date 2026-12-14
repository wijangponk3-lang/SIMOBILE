import { Injectable } from '@angular/core';
import Dexie, { Table } from 'dexie';
import { Product } from '../models/product.model';

const HAS_CACHE_KEY = 'simobile_has_cache';

/** Cache produk di IndexedDB (memakai Dexie.js) */
@Injectable({ providedIn: 'root' })
export class IndexedDbService extends Dexie {
  products: Table<Product, number>;

  constructor() {
    super('SimobileDB');
    this.version(1).stores({ products: 'id, category' });
    this.products = this.table('products');
  }

  getProducts(): Promise<Product[]> {
    return this.products.toArray();
  }

  getProduct(id: number): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async replaceProducts(list: Product[]): Promise<void> {
    await this.products.bulkPut(list);
    const aktif = new Set(list.map(p => p.id));
    const lama = (await this.products.toCollection().primaryKeys()).filter(id => !aktif.has(id));
    await this.products.bulkDelete(lama);
    this.updateCacheFlag(list.length > 0);
  }

  async saveProduct(product: Product): Promise<void> {
    await this.products.put(product);
    this.updateCacheFlag(true);
  }

  async removeProduct(id: number): Promise<void> {
    await this.products.delete(id);
    const remaining = await this.products.count();
    this.updateCacheFlag(remaining > 0);
  }

  private updateCacheFlag(hasData: boolean) {
    try {
      if (hasData) {
        localStorage.setItem(HAS_CACHE_KEY, '1');
      } else {
        localStorage.removeItem(HAS_CACHE_KEY);
      }
    } catch {
      // Abaikan jika localStorage diblokir
    }
  }
}