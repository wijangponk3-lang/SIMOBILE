import { Injectable } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { LoadingController, ToastController } from '@ionic/angular';

/** Semua loading indicator dan pesan error dikumpulkan di sini, jadi tidak ditulis ulang di tiap service */
@Injectable({ providedIn: 'root' })
export class UiService {
  constructor(private loadingCtrl: LoadingController, private toastCtrl: ToastController) {}

  /** Tampilkan loading selama task berjalan. Loading selalu ditutup, baik sukses maupun error. */
  async withLoading<T>(message: string, task: () => Promise<T>): Promise<T> {
    const loading = await this.loadingCtrl.create({ message });
    await loading.present();
    try {
      return await task();
    } finally {
      await loading.dismiss();
    }
  }

  error(message: string) { return this.toast(message, 'danger'); }
  warning(message: string) { return this.toast(message, 'warning'); }
  success(message: string) { return this.toast(message, 'success'); }

  /** Ubah error menjadi kalimat yang mudah dipahami pengguna */
  describeError(err: unknown): string {
    if (!navigator.onLine) return 'Anda sedang offline.';
    if (err instanceof HttpErrorResponse) {
      if (err.status === 0) return 'Server tidak dapat dihubungi. Pastikan json-server sedang berjalan.';
      if (err.status === 404) return 'Data tidak ditemukan di server.';
      return `Server mengembalikan kesalahan (kode ${err.status}).`;
    }
    return 'Terjadi kesalahan yang tidak diketahui.';
  }

  private async toast(message: string, color: string) {
    const toast = await this.toastCtrl.create({ message, color, duration: 3500, position: 'top' });
    await toast.present();
  }
}
