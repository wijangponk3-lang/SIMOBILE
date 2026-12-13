import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, MenuController } from '@ionic/angular/lazy';
import { defineCustomElements } from '@ionic/pwa-elements/loader';
import { SyncService } from './services/sync.service';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  standalone: false
})
export class AppComponent {
  constructor(
    private theme: ThemeService,
    private sync: SyncService,
    private alertCtrl: AlertController,
    private menuCtrl: MenuController,
    private router: Router
  ) {
    defineCustomElements(window);
  }

  async openMenu() {
    await this.menuCtrl.open();
  }

  async goTo(path: string) {
    await this.router.navigateByUrl(path);
    await this.menuCtrl.close();
  }

  async logout() {
    await this.menuCtrl.close();
    const alert = await this.alertCtrl.create({
      header: 'Keluar',
      message: 'Yakin ingin keluar dari SIMOBILE?',
      buttons: [
        { text: 'Batal', role: 'cancel' },
        { text: 'Keluar', role: 'confirm', handler: () => { this.router.navigateByUrl('/dashboard'); } },
      ],
    });
    await alert.present();
  }
}