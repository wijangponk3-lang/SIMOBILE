import { Component, NgZone, OnDestroy, OnInit } from '@angular/core';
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
export class AppComponent implements OnInit, OnDestroy {
  isMenuOpen = false;

  private handleGlobalClick = (event: Event) => {
    const target = event.target as HTMLElement | null;
    const path = event.composedPath ? event.composedPath() : [];
    const clickedMenuBtn =
      !!target?.closest?.('ion-menu-button') ||
      path.some((el: any) => el?.tagName === 'ION-MENU-BUTTON');

    if (clickedMenuBtn) {
      event.preventDefault();
      event.stopPropagation();
      this.ngZone.run(() => {
        this.isMenuOpen = !this.isMenuOpen;
      });
    }
  };

  constructor(
    private theme: ThemeService,
    private sync: SyncService,
    private alertCtrl: AlertController,
    private router: Router,
    private ngZone: NgZone
  ) {
    defineCustomElements(window);
  }

  ngOnInit() {
    window.addEventListener('click', this.handleGlobalClick, true);
  }

  ngOnDestroy() {
    window.removeEventListener('click', this.handleGlobalClick, true);
  }

  closeMenu() {
    this.isMenuOpen = false;
  }

  async logout() {
    this.closeMenu();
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