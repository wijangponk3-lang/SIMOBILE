import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardPageModule) },
  { path: 'produk', loadChildren: () => import('./produk/produk.module').then(m => m.ProdukPageModule) },
  { path: 'produk/:id', loadChildren: () => import('./produk-detail/produk-detail.module').then(m => m.ProdukDetailPageModule) },
  { path: 'transaksi', loadChildren: () => import('./transaksi/transaksi.module').then(m => m.TransaksiPageModule) },
  { path: 'cabang', loadChildren: () => import('./cabang/cabang.module').then(m => m.CabangPageModule) },
  { path: 'profil', loadChildren: () => import('./profil/profil.module').then(m => m.ProfilPageModule) },
  { path: 'produk-form', loadChildren: () => import('./produk-form/produk-form.module').then(m => m.ProdukFormPageModule) },
  { path: 'produk-form/:id', loadChildren: () => import('./produk-form/produk-form.module').then(m => m.ProdukFormPageModule) },
  { path: 'keranjang', loadChildren: () => import('./keranjang/keranjang.module').then(m => m.KeranjangPageModule) },
  { path: 'pengaturan', loadChildren: () => import('./pengaturan/pengaturan.module').then(m => m.PengaturanPageModule) },
  { path: 'tentang', loadChildren: () => import('./tentang/tentang.module').then(m => m.TentangPageModule) },
];

@NgModule({ imports: [RouterModule.forRoot(routes)], exports: [RouterModule] })
export class AppRoutingModule {}
