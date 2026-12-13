import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { TransactionService } from '../services/transaction.service';
import { rupiah } from '../utils/format';

@Component({
  selector: 'app-profil',
  templateUrl: './profil.page.html',
  styleUrls: ['./profil.page.scss'],
  standalone: false
})
export class ProfilPage {
  private cdr = inject(ChangeDetectorRef);
  rupiah = rupiah;

  ownerName = 'Bu Marni';
  storeName = 'Toko Makmur Jaya';
  merchantId = 'ID-TMJ-202601';
  phone = '0812-3456-7890';
  role = 'Pemilik & Kasir Utama';

  totalOmzet = 0;
  totalTransaksi = 0;

  constructor(
    private transactionService: TransactionService,
    private alertCtrl: AlertController,
    private router: Router
  ) {}

  async ionViewWillEnter() {
    const list = await this.transactionService.getAll();
    this.totalTransaksi = list.length;
    this.totalOmzet = list.reduce((sum, t) => sum + t.total, 0);
    this.cdr.markForCheck();
  }

  async logout() {
    const alert = await this.alertCtrl.create({
      header: 'Keluar Akun',
      message: 'Yakin ingin keluar dari sesi kasir SIMOBILE?',
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: 'Keluar',
          role: 'confirm',
          handler: () => {
            this.router.navigateByUrl('/dashboard');
          }
        }
      ]
    });
    await alert.present();
  }
}