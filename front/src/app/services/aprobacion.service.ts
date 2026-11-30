import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { Division } from '../models/division';
import { API_URL } from './api';

@Injectable({ providedIn: 'root' })
export class AprobacionService {
  private readonly http = inject(HttpClient);
  private readonly url = `${API_URL}/aprobaciones`;

  // HU09: PENDIENTE, APROBADO, RECHAZADO
  estados(): Observable<string[]> {
    return this.http.get<string[]>(`${this.url}/estados`);
  }

  // HU09: aprobar o rechazar una division
  cambiarEstado(divisionId: number, estado: string): Observable<Division> {
    return this.http.patch<Division>(`${this.url}/divisiones/${divisionId}`, { estado });
  }
}
