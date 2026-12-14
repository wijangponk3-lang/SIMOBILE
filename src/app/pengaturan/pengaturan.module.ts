import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular/lazy';
import { PengaturanPageRoutingModule } from './pengaturan-routing.module';
import { PengaturanPage } from './pengaturan.page';
import { FotoProdukPage } from './foto-produk.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PengaturanPageRoutingModule
  ],
  declarations: [PengaturanPage, FotoProdukPage]
})
export class PengaturanPageModule {}