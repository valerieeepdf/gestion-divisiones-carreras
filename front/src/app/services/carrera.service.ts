import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { Carrera, CarreraRequest } from '../models/carrera';
import { API_URL } from './api';

@Injectable({ providedIn: 'root' })
export class CarreraService {
  private readonly http = inject(HttpClient);
  private readonly url = `${API_URL}/carreras`;

  // HU06
  listar(): Observable<Carrera[]> {
    return this.http.get<Carrera[]>(this.url);
  }

  // HU06
  buscar(id: number): Observable<Carrera> {
    return this.http.get<Carrera>(`${this.url}/${id}`);
  }

  // HU05
  crear(carrera: CarreraRequest): Observable<Carrera> {
    return this.http.post<Carrera>(this.url, carrera);
  }

  // HU07
  actualizar(id: number, carrera: CarreraRequest): Observable<Carrera> {
    return this.http.put<Carrera>(`${this.url}/${id}`, carrera);
  }

  // HU08
  cambiarVisibilidad(id: number, visible: boolean): Observable<Carrera> {
    return this.http.patch<Carrera>(`${this.url}/${id}/visibilidad`, { visible });
  }
}
