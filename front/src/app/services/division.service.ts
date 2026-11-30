import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { Division, DivisionRequest } from '../models/division';
import { DivisionInicio } from '../models/division-inicio';
import { API_URL } from './api';

@Injectable({ providedIn: 'root' })
export class DivisionService {
  private readonly http = inject(HttpClient);
  private readonly url = `${API_URL}/divisiones`;

  // HU02
  listar(): Observable<Division[]> {
    return this.http.get<Division[]>(this.url);
  }

  // HU02
  buscar(id: number): Observable<Division> {
    return this.http.get<Division>(`${this.url}/${id}`);
  }

  // HU01
  crear(division: DivisionRequest): Observable<Division> {
    return this.http.post<Division>(this.url, division);
  }

  // HU03
  actualizar(id: number, division: DivisionRequest): Observable<Division> {
    return this.http.put<Division>(`${this.url}/${id}`, division);
  }

  // HU04
  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  // HU10
  inicio(): Observable<DivisionInicio[]> {
    return this.http.get<DivisionInicio[]>(`${this.url}/inicio`);
  }
}
