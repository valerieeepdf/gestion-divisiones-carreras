import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { CarreraService } from './carrera.service';

describe('CarreraService', () => {
  let service: CarreraService;
  let http: HttpTestingController;
  const url = 'http://localhost:8080/api/carreras';

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(CarreraService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('HU05: registra una carrera con POST', () => {
    service.crear({ nombre: 'Software', descripcion: null, divisionId: 2 }).subscribe();
    const req = http.expectOne(url);
    expect(req.request.method).toBe('POST');
    expect(req.request.body.divisionId).toBe(2);
    req.flush({});
  });

  it('HU06: consulta las carreras con GET', () => {
    service.listar().subscribe();
    const req = http.expectOne(url);
    expect(req.request.method).toBe('GET');
    req.flush([]);
  });

  it('HU07: actualiza una carrera con PUT', () => {
    service.actualizar(1, { nombre: 'IA', descripcion: null, divisionId: 2 }).subscribe();
    const req = http.expectOne(`${url}/1`);
    expect(req.request.method).toBe('PUT');
    req.flush({});
  });

  it('HU08: cambia la visibilidad con PATCH', () => {
    service.cambiarVisibilidad(1, false).subscribe();
    const req = http.expectOne(`${url}/1/visibilidad`);
    expect(req.request.method).toBe('PATCH');
    expect(req.request.body).toEqual({ visible: false });
    req.flush({});
  });
});
