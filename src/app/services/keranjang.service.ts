import { Injectable } from '@angular/core';
import { Produk } from './produk.service';

export interface Item { produk: Produk; jumlah: number; }

@Injectable({ providedIn: 'root' })
export class KeranjangService {
  items: Item[] = [];

  // false jika jumlah di keranjang sudah sama dengan stok
  tambah(produk: Produk): boolean {
    const item = this.items.find(i => i.produk.id === produk.id);
    if ((item?.jumlah ?? 0) >= produk.stok) return false;
    if (item) item.jumlah++;
    else this.items.push({ produk, jumlah: 1 });
    return true;
  }
  total() {
    return this.items.reduce((t, i) => t + i.produk.hargaJual * i.jumlah, 0);
  }
  hapus(item: Item) { this.items = this.items.filter(i => i !== item); }
  kosongkan() { this.items = []; }
}
