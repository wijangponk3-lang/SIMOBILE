import { Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import * as L from 'leaflet';
import { Branch } from '../models/branch.model';
import { BranchService } from '../services/branch.service';

/**
 * Perbaikan icon marker. Saat build, Angular mengubah nama dan lokasi file gambar,
 * sehingga path icon bawaan Leaflet salah dan marker tampil rusak.
 * Solusi: gambar disalin ke src/assets/leaflet/ lalu dipasang sebagai icon default semua marker.
 */
L.Marker.prototype.options.icon = L.icon({
  iconUrl: 'assets/leaflet/marker-icon.png',
  iconRetinaUrl: 'assets/leaflet/marker-icon-2x.png',
  shadowUrl: 'assets/leaflet/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const PUSAT_SURABAYA: L.LatLngExpression = [-7.2899, 112.75];

@Component({
  selector: 'app-cabang',
  templateUrl: './cabang.page.html',
  styleUrls: ['./cabang.page.scss'],
  standalone: false
})
export class CabangPage implements OnDestroy {
  @ViewChild('map', { static: true }) mapEl!: ElementRef<HTMLDivElement>;
  private map?: L.Map;

  constructor(private branchService: BranchService) {}

  /** Dipanggil Ionic setelah animasi pindah halaman selesai. Saat itu div peta sudah punya ukuran, jadi aman dibuat. */
  async ionViewDidEnter() {
    if (this.map) {
      this.map.invalidateSize();   // halaman dibuka lagi: hitung ulang ukuran peta
      return;
    }
    this.map = L.map(this.mapEl.nativeElement).setView(PUSAT_SURABAYA, 12);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(this.map);
    await this.showBranches(this.map);
  }

  /** Satu marker per cabang. Peta lalu diperbesar agar semua marker terlihat. */
  private async showBranches(map: L.Map) {
    const branches = await this.branchService.getAll();
    const markers = branches.map(b => L.marker([b.lat, b.lng]).bindPopup(this.popupContent(b)).addTo(map));
    if (markers.length) map.fitBounds(L.featureGroup(markers).getBounds().pad(0.3));
  }

  /** Isi popup dibuat dengan textContent, bukan innerHTML, agar aman dari injeksi HTML */
  private popupContent(b: Branch): HTMLElement {
    const box = document.createElement('div');
    box.className = 'branch-popup';
    const name = document.createElement('h3');
    name.textContent = b.name;
    const address = document.createElement('p');
    address.textContent = b.address;
    const hours = document.createElement('p');
    hours.className = 'hours';
    hours.textContent = `Jam operasional: ${b.openHours}`;
    box.append(name, address, hours);
    return box;
  }

  ngOnDestroy() {
    this.map?.remove();
  }
}
