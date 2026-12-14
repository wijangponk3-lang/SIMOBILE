import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PengaturanPage } from './pengaturan.page';
import { FotoProdukPage } from './foto-produk.page';

const routes: Routes = [
  {
    path: '',
    component: PengaturanPage
  },
  {
    path: 'foto-produk',
    component: FotoProdukPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PengaturanPageRoutingModule {}