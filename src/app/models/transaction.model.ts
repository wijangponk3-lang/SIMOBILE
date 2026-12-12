/** Nested JSON: satu transaksi berisi objek cashier, objek customer, dan array items. Endpoint: /transactions */
export interface Cashier {
  id: number;
  name: string;
  branch: string;
}

export interface Customer {
  name: string;
  phone: string;   // '' jika pelanggan umum
}

/** Salinan data produk saat dibeli, jadi riwayat tidak berubah walau harga produk naik */
export interface TransactionItem {
  productId: number;
  name: string;
  price: number;
  quantity: number;
}

export interface Transaction {
  id: number;
  date: string;               // format ISO 8601, contoh "2026-12-10T09:15:00+07:00"
  cashier: Cashier;           // objek bersarang
  customer: Customer;         // objek bersarang
  items: TransactionItem[];   // array bersarang
  total: number;              // jumlah dari price * quantity semua item
}

/** Data transaksi baru untuk POST: id dibuat sendiri oleh json-server */
export type NewTransaction = Omit<Transaction, 'id'>;
