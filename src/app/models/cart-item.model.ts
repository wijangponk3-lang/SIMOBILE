import { TransactionItem } from './transaction.model';

/** Isi keranjang. Sama seperti item transaksi, ditambah stok untuk membatasi jumlah. Foto tidak disimpan agar localStorage tetap kecil. */
export interface CartItem extends TransactionItem {
  stock: number;
}
