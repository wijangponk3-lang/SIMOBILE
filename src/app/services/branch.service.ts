import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { API_URL } from '../config';
import { Branch } from '../models/branch.model';
import { UiService } from './ui.service';

const CACHE_KEY = 'simobile_branches';

@Injectable({ providedIn: 'root' })
export class BranchService {
  private url = `${API_URL}/branches`;

  constructor(private http: HttpClient, private ui: UiService) {}

  /** Online: ambil dari API dan simpan salinannya di localStorage. Offline atau API error: pakai salinan terakhir. */
  async getAll(): Promise<Branch[]> {
    try {
      const list = await this.ui.withLoading('Memuat data cabang...', () =>
        firstValueFrom(this.http.get<Branch[]>(this.url)));
      this.saveCache(list);
      return list;
    } catch (err) {
      const cached = this.readCache();
      const msg = this.ui.describeError(err);
      if (cached.length) {
        await this.ui.warning(`${msg} Menampilkan data cabang yang tersimpan.`);
      } else {
        await this.ui.error(msg);
      }
      return cached;
    }
  }

  private saveCache(list: Branch[]) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(list));
    } catch {
      // localStorage tidak tersedia: data tetap tampil, hanya tidak disimpan
    }
  }

  private readCache(): Branch[] {
    try {
      const data = JSON.parse(localStorage.getItem(CACHE_KEY) ?? '[]');
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  }
}
