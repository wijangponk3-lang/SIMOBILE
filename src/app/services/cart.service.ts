import { Injectable } from '@angular/core';
import { CartItem } from '../models/cart-item.model';
import { Product } from '../models/product.model';
import { TransactionItem } from '../models/transaction.model';

const STORAGE_KEY = 'simobile_cart';

/** Keranjang belanja yang disimpan di localStorage, jadi tidak hilang saat aplikasi ditutup */
@Injectable({ providedIn: 'root' })
export class CartService {
  items: CartItem[] = this.load();

  /** Tambah 1 produk. Mengembalikan false jika jumlah di keranjang sudah sama dengan stok. */
  add(product: Product): boolean {
    const item = this.items.find(i => i.productId === product.id);
    if ((item?.quantity ?? 0) >= product.stock) return false;
    if (item) {
      item.quantity++;
    } else {
      this.items.push({ productId: product.id, name: product.name, price: product.sellPrice, stock: product.stock, quantity: 1 });
    }
    this.save();
    return true;
  }

  remove(productId: number) {
    this.items = this.items.filter(i => i.productId !== productId);
    this.save();
  }

  clear() {
    this.items = [];
    this.save();
  }

  total(): number {
    return this.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  }

  count(): number {
    return this.items.reduce((sum, i) => sum + i.quantity, 0);
  }

  /** Item untuk dikirim ke TransactionService (tanpa data stok) */
  toTransactionItems(): TransactionItem[] {
    return this.items.map(i => ({ productId: i.productId, name: i.name, price: i.price, quantity: i.quantity }));
  }

  private save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items));
    } catch {
      // penyimpanan penuh atau diblokir: keranjang tetap bekerja di memori
    }
  }

  private load(): CartItem[] {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
      return Array.isArray(data) ? data : [];
    } catch {
      return [];   // isi localStorage rusak: mulai dari keranjang kosong
    }
  }
}
