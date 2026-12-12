import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TemaService {
  gelap = false;

  constructor() {
    // awal: ikuti pengaturan gelap/terang dari HP atau laptop
    this.ubah(window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  ubah(gelap: boolean) {
    this.gelap = gelap;
    document.documentElement.classList.toggle('ion-palette-dark', gelap);
  }
}
