import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { PLACEHOLDER_IMAGE } from '../config';
import { Product } from '../models/product.model';
import { CartService } from '../services/cart.service';
import { ProductService } from '../services/product.service';
import { UiService } from '../services/ui.service';

@Component({
  selector: 'app-produk-detail',
  templateUrl: './produk-detail.page.html',
  styleUrls: ['./produk-detail.page.scss'],
  standalone: false
})
export class ProdukDetailPage implements OnInit {
  private cdr = inject(ChangeDetectorRef);

  product?: Product;
  placeholder = PLACEHOLDER_IMAGE;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cart: CartService,
    private ui: UiService,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {
    this.route.params.subscribe(async params => {
      const rawId = params['id'];
      const id = /^\d+$/.test(rawId) ? Number(rawId) : rawId;
      this.product = await this.productService.getById(id as number);
      this.cdr.markForCheck();
    });
  }

  async ionViewWillEnter() {
    const rawId = this.route.snapshot.paramMap.get('id');
    if (rawId) {
      const id = /^\d+$/.test(rawId) ? Number(rawId) : rawId;
      this.product = await this.productService.getById(id as number);
      this.cdr.markForCheck();
    }
  }

  onImgError(event: Event) {
    const img = event.target as HTMLImageElement;
    if (img.src !== this.placeholder) {
      img.src = this.placeholder;
    }
  }

  async addToCart() {
    if (!this.product) return;
    if (this.cart.add(this.product)) {
      await this.ui.success(`${this.product.name} masuk keranjang.`);
    } else {
      await this.ui.warning('Jumlah di keranjang sudah sama dengan stok.');
    }
  }

  async confirmDelete() {
    if (!this.product) return;
    const target = this.product;

    const alert = await this.alertCtrl.create({
      header: 'Hapus Produk',
      message: `Yakin ingin menghapus "${target.name}" dari database?`,
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: 'Hapus',
          role: 'confirm',
          handler: async () => {
            const ok = await this.productService.remove(target.id);
            if (ok) {
              this.router.navigateByUrl('/produk');
            }
          }
        }
      ]
    });
    await alert.present();
  }
}