import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { AlertController } from '@ionic/angular';
import { UiService } from './ui.service';

export type PhotoSource = 'camera' | 'gallery';

@Injectable({ providedIn: 'root' })
export class CameraService {
  constructor(private alertCtrl: AlertController, private ui: UiService) {}

  /** Mengembalikan foto dalam format DataUrl (base64), atau null jika dibatalkan atau gagal. Tidak pernah melempar error. */
  async getPhoto(source: PhotoSource): Promise<string | null> {
    if (!(await this.hasPermission(source))) return null;
    try {
      const photo = await Camera.getPhoto({
        quality: 70,
        resultType: CameraResultType.DataUrl,
        source: source === 'camera' ? CameraSource.Camera : CameraSource.Photos,
      });
      return photo.dataUrl ? await this.shrink(photo.dataUrl) : null;
    } catch (err) {
      await this.handleError(err, source);
      return null;
    }
  }

  /** Cek izin dulu. Jika belum pernah ditanya, minta izin. Jika ditolak, tampilkan alert. */
  private async hasPermission(source: PhotoSource): Promise<boolean> {
    const type: 'camera' | 'photos' = source === 'camera' ? 'camera' : 'photos';
    try {
      let status = await Camera.checkPermissions();
      if (status[type] === 'prompt' || status[type] === 'prompt-with-rationale') {
        status = await Camera.requestPermissions({ permissions: [type] });
      }
      if (status[type] === 'denied') {
        await this.showPermissionAlert(source);
        return false;
      }
    } catch {
      // Di browser, requestPermissions() tidak didukung, jadi izin kamera diminta langsung lewat browser
      if (source === 'camera') return this.requestWebCamera();
    }
    return true;
  }

  /** Versi browser: minta izin kamera, lalu langsung dimatikan lagi. Kamera sebenarnya dibuka oleh getPhoto(). */
  private async requestWebCamera(): Promise<boolean> {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      stream.getTracks().forEach(track => track.stop());
    } catch (err) {
      const name = err instanceof DOMException ? err.name : '';
      if (name === 'NotAllowedError' || name === 'SecurityError') {
        await this.showPermissionAlert('camera');
        return false;
      }
      if (name === 'NotFoundError') {
        await this.ui.warning('Kamera tidak ditemukan di perangkat ini. Gunakan pilihan Galeri.');
        return false;
      }
    }
    return true;   // error lain: biarkan getPhoto() yang menanganinya
  }

  private async handleError(err: unknown, source: PhotoSource) {
    const message = err instanceof Error ? err.message : String(err);
    if (/cancel/i.test(message)) return;   // pengguna menutup kamera: bukan error
    if (/denied|permission|notallowed/i.test(message)) return this.showPermissionAlert(source);
    if (/notfound|not found|device/i.test(message)) {
      return this.ui.warning('Kamera tidak ditemukan di perangkat ini. Gunakan pilihan Galeri.');
    }
    await this.ui.error('Foto tidak dapat diambil. Coba lagi atau pilih dari galeri.');
  }

  private async showPermissionAlert(source: PhotoSource) {
    const alert = await this.alertCtrl.create({
      header: source === 'camera' ? 'Izin kamera ditolak' : 'Izin galeri ditolak',
      message: 'Aktifkan izin di pengaturan perangkat (di browser: ikon gembok di sebelah alamat), lalu coba lagi. ' +
        'Produk tetap bisa disimpan tanpa foto.',
      buttons: ['OK'],
    });
    await alert.present();
  }

  /** Perkecil foto (maksimal 600 px) agar ringan disimpan di json-server dan IndexedDB */
  private shrink(dataUrl: string, maxSize = 600): Promise<string> {
    return new Promise(resolve => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d')?.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.7));
      };
      img.onerror = () => resolve(dataUrl);   // gagal diperkecil: pakai foto aslinya
      img.src = dataUrl;
    });
  }
}
