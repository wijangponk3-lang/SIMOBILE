import { Component } from '@angular/core';
import { defineCustomElements } from '@ionic/pwa-elements/loader';
import { SyncService } from './services/sync.service';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  standalone: false
})
export class AppComponent {
  // Kedua service dibuat sejak aplikasi mulai: tema langsung terpasang dan pemantau koneksi langsung aktif
  constructor(private theme: ThemeService, private sync: SyncService) {
    defineCustomElements(window);   // komponen kamera untuk versi web/PWA
  }
}
