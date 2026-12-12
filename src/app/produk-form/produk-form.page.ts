import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PLACEHOLDER_IMAGE } from '../config';
import { NewProduct } from '../models/product.model';
import { CameraService, PhotoSource } from '../services/camera.service';
import { ProductService } from '../services/product.service';
import { UiService } from '../services/ui.service';

@Component({
  selector: 'app-produk-form',
  templateUrl: './produk-form.page.html',
  styleUrls: ['./produk-form.page.scss'],
  standalone: false
})
export class ProdukFormPage implements OnInit {
  private fb = inject(FormBuilder);
  private cdr = inject(ChangeDetectorRef);

  editId: number | null = null;   // null = mode tambah, angka = mode edit
  image = '';                     // foto dalam DataUrl, '' = belum ada foto
  placeholder = PLACEHOLDER_IMAGE;
  categories = ['Beras & Tepung', 'Minyak & Bumbu', 'Gula & Susu', 'Minuman', 'Mi Instan'];

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    category: ['', Validators.required],
    buyPrice: [null as number | null, [Validators.required, Validators.min(1)]],
    sellPrice: [null as number | null, [Validators.required, Validators.min(1)]],
    stock: [null as number | null, [Validators.required, Validators.min(0), Validators.pattern(/^\d+$/)]],
  });

  private labels: { [field: string]: string } = {
    name: 'Nama produk', category: 'Kategori', buyPrice: 'Harga beli', sellPrice: 'Harga jual', stock: 'Stok',
  };

  constructor(private route: ActivatedRoute, private router: Router, private productService: ProductService,
    private camera: CameraService, private ui: UiService) {}

  ngOnInit() {
    // ada parameter id di URL = mode edit: isi form dengan data produk
    this.route.params.subscribe(async params => {
      if (!params['id']) return;
      this.editId = Number(params['id']);
      const product = await this.productService.getById(this.editId);
      if (product) {
        this.form.patchValue(product);
        this.image = product.image;
      } else {
        this.router.navigate(['/produk']);
      }
      this.cdr.markForCheck();
    });
  }

  async pickPhoto(source: PhotoSource) {
    const photo = await this.camera.getPhoto(source);   // null jika dibatalkan atau gagal: foto lama tetap dipakai
    if (photo) {
      this.image = photo;
      this.cdr.markForCheck();
    }
  }

  removePhoto() {
    this.image = '';
  }

  /** Pesan error untuk satu field, kosong jika field belum disentuh atau sudah benar */
  errorOf(field: string): string {
    const control = this.form.get(field);
    if (!control || !control.touched || !control.errors) return '';
    const label = this.labels[field];
    const errors = control.errors;
    if (errors['required']) return field === 'name' || field === 'category' ? `${label} wajib diisi.` : `${label} wajib diisi dengan angka.`;
    if (errors['minlength']) return `${label} minimal 3 huruf.`;
    if (errors['min']) return field === 'stock' ? 'Stok tidak boleh negatif.' : `${label} harus lebih dari 0.`;
    if (errors['pattern']) return `${label} harus berupa bilangan bulat.`;
    return '';
  }

  async save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();   // tampilkan semua pesan error, isian yang sudah benar tidak berubah
      await this.ui.warning('Periksa kembali isian yang ditandai merah.');
      return;
    }
    const v = this.form.value;   // sudah lolos validasi required, jadi aman memakai tanda !
    const data: NewProduct = {
      name: v.name!.trim(), category: v.category!,
      buyPrice: Number(v.buyPrice), sellPrice: Number(v.sellPrice), stock: Number(v.stock),
      image: this.image,
    };
    const saved = this.editId
      ? await this.productService.update({ id: this.editId, ...data })
      : await this.productService.create(data);
    if (saved) this.router.navigate(['/produk']);   // gagal: tetap di form, isian tidak hilang
  }
}
