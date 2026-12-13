const formatter = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });

/** Contoh: rupiah(74500) menghasilkan "Rp 74.500" */
export const rupiah = (value: number): string => formatter.format(value);
