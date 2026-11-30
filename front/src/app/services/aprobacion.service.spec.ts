import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { AprobacionService } from './aprobacion.service';

describe('AprobacionService', () => {
  let service: AprobacionService;
  let http: HttpTestingController;
  const url = 'http://localhost:8080/api/aprobaciones';

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(AprobacionService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('HU09: consulta los estados de aprobacion', () => {
    service.estados().subscribe((estados) => expect(estados).toContain('APROBADO'));
    const req = http.expectOne(`${url}/estados`);
    expect(req.request.method).toBe('GET');
    req.flush(['PENDIENTE', 'APROBADO', 'RECHAZADO']);
  });

  it('HU09: aprueba una division con PATCH', () => {
    service.cambiarEstado(2, 'APROBADO').subscribe();
    const req = http.expectOne(`${url}/divisiones/2`);
    expect(req.request.method).toBe('PATCH');
    expect(req.request.body).toEqual({ estado: 'APROBADO' });
    req.flush({});
  });
});
