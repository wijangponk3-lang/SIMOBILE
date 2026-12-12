/** Satu produk di toko. Endpoint: GET/POST /products, GET/PUT/DELETE /products/:id */
export interface Product {
  id: number;
  name: string;
  category: string;
  buyPrice: number;   // harga beli (modal)
  sellPrice: number;  // harga jual
  stock: number;      // 0 = habis, tombol keranjang harus disabled
  image: string;      // foto (data URL dari kamera); '' = belum ada, tampilkan gambar default
}

/** Data produk baru untuk POST: id dibuat sendiri oleh json-server */
export type NewProduct = Omit<Product, 'id'>;
