// Alamat json-server. Kalau dites dari HP, ganti localhost dengan IP laptop (contoh: http://192.168.1.5:3000)
export const API_URL = 'http://localhost:3000';

// Gambar default untuk produk yang belum difoto. Disimpan sebagai kode SVG, jadi tetap tampil saat offline.
export const PLACEHOLDER_IMAGE = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">' +
  '<rect width="400" height="300" fill="#dfe8dc"/>' +
  '<path d="M120 200l50-60 40 45 30-35 40 50z" fill="#9db89a"/><circle cx="260" cy="110" r="22" fill="#9db89a"/></svg>');
