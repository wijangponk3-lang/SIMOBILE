import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { TransaksiService } from '../services/transaksi.service';

@Component({
  selector: 'app-transaksi',
  templateUrl: './transaksi.page.html',
  styleUrls: ['./transaksi.page.scss'],
  standalone: false
})
export class TransaksiPage {
  private cdr = inject(ChangeDetectorRef);
  ionViewWillEnter() { this.cdr.markForCheck(); }
  constructor(public transaksiService: TransaksiService) {}
}
