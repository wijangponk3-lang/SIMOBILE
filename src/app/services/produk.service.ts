import { Injectable } from '@angular/core';

export interface Produk {
  id: number; nama: string; kategori: string;
  hargaBeli: number; hargaJual: number; stok: number; gambar: string;
}

@Injectable({ providedIn: 'root' })
export class ProdukService {
  produks: Produk[] = ([
    ['Beras 5kg', 'Sembako', 62000, 70000, 12],
    ['Gula Pasir 1kg', 'Sembako', 15000, 17500, 20],
    ['Minyak Goreng 1L', 'Sembako', 16000, 18500, 0],
    ['Telur 1kg', 'Sembako', 26000, 29000, 8],
    ['Mie Instan Goreng', 'Makanan', 2700, 3500, 100],
    ['Biskuit Kelapa', 'Makanan', 8000, 10000, 15],
    ['Teh Celup', 'Minuman', 5500, 7000, 25],
    ['Kopi Sachet', 'Minuman', 1200, 2000, 60],
    ['Air Mineral 600ml', 'Minuman', 2500, 4000, 48],
    ['Sabun Mandi', 'Kebersihan', 3500, 5000, 0],
    ['Deterjen 800g', 'Kebersihan', 18000, 22000, 10],
  ] as [string, string, number, number, number][]).map(
    ([nama, kategori, hargaBeli, hargaJual, stok], i) =>
      ({ id: i + 1, nama, kategori, hargaBeli, hargaJual, stok, gambar: '' }));

  cari(kata: string) {
    return this.produks.filter(p => p.nama.toLowerCase().includes(kata.toLowerCase()));
  }
  getById(id: number) {
    return this.produks.find(p => p.id === id);
  }
}
