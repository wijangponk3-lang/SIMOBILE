import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { defineCustomElements } from '@ionic/pwa-elements/loader';
import { SyncService } from './services/sync.service';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  standalone: false
})
export class AppComponent {
  // ThemeService dan SyncService dibuat sejak aplikasi mulai: tema langsung terpasang dan pemantau koneksi aktif
  constructor(private theme: ThemeService, private sync: SyncService,
    private alertCtrl: AlertController, private router: Router) {
    defineCustomElements(window);   // komponen kamera untuk versi web/PWA
  }

  /** Logout simulasi: konfirmasi dulu, lalu kembali ke Dashboard */
  async logout() {
    const alert = await this.alertCtrl.create({
      header: 'Keluar',
      message: 'Yakin ingin keluar dari SIMOBILE?',
      buttons: [
        { text: 'Batal', role: 'cancel' },
        { text: 'Keluar', role: 'confirm', handler: () => { this.router.navigate(['/dashboard']); } },
      ],
    });
    await alert.present();
  }
}
