import { Injectable } from '@angular/core';
import { KeranjangService } from './keranjang.service';

export interface Transaksi {
  id: number; tanggal: Date; total: number;
  items: { nama: string; jumlah: number; harga: number }[];
}

@Injectable({ providedIn: 'root' })
export class TransaksiService {
  riwayat: Transaksi[] = [];

  constructor(private keranjang: KeranjangService) {}

  konfirmasi() {
    if (this.keranjang.items.length === 0) return;
    this.riwayat.push({
      id: this.riwayat.length + 1,
      tanggal: new Date(),
      total: this.keranjang.total(),
      items: this.keranjang.items.map(i =>
        ({ nama: i.produk.nama, jumlah: i.jumlah, harga: i.produk.hargaJual })),
    });
    this.keranjang.items.forEach(i => i.produk.stok -= i.jumlah);
    this.keranjang.kosongkan();
  }
  hariIni() {
    const hari = new Date().toDateString();
    return this.riwayat.filter(t => t.tanggal.toDateString() === hari);
  }
  terlaris(): string {
    const hitung: { [nama: string]: number } = {};
    this.hariIni().forEach(t => t.items.forEach(
      i => hitung[i.nama] = (hitung[i.nama] ?? 0) + i.jumlah));
    const urut = Object.keys(hitung).sort((a, b) => hitung[b] - hitung[a]);
    return urut[0] ?? 'Belum ada penjualan';
  }
}
