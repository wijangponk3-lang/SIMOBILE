import { Injectable } from '@angular/core';

const STORAGE_KEY = 'simobile_theme';   // berisi 'dark' atau 'light'

/** Mode gelap/terang yang pilihannya disimpan di localStorage */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  isDark = false;

  constructor() {
    const saved = this.read();
    // belum pernah memilih: ikuti pengaturan gelap/terang dari perangkat
    this.apply(saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  /** Dipanggil dari toggle di halaman Pengaturan */
  setDark(dark: boolean) {
    this.apply(dark);
    try {
      localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light');
    } catch {
      // localStorage tidak tersedia: tema tetap berubah, hanya tidak diingat
    }
  }

  private apply(dark: boolean) {
    this.isDark = dark;
    document.documentElement.classList.toggle('ion-palette-dark', dark);
  }

  private read(): string | null {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  }
}
