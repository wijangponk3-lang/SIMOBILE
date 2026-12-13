import { Component } from '@angular/core';
import { ThemeService } from '../services/theme.service';
import { UiService } from '../services/ui.service';

@Component({
  selector: 'app-pengaturan',
  templateUrl: './pengaturan.page.html',
  styleUrls: ['./pengaturan.page.scss'],
  standalone: false
})
export class PengaturanPage {
  constructor(public theme: ThemeService, private ui: UiService) {}

  onToggleDark(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.theme.setDark(checked);
  }

  async clearCartCache() {
    localStorage.removeItem('simobile_cart');
    await this.ui.success('Cache keranjang lokal berhasil dibersihkan.');
  }
}