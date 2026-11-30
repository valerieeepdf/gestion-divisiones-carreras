import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { DivisionService } from './division.service';

describe('DivisionService', () => {
  let service: DivisionService;
  let http: HttpTestingController;
  const url = 'http://localhost:8080/api/divisiones';

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(DivisionService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('HU01: registra una division con POST', () => {
    service.crear({ nombre: 'División de Tecnologías', descripcion: null }).subscribe();
    const req = http.expectOne(url);
    expect(req.request.method).toBe('POST');
    expect(req.request.body.nombre).toBe('División de Tecnologías');
    req.flush({});
  });

  it('HU02: consulta las divisiones con GET', () => {
    service.listar().subscribe((divisiones) => expect(divisiones.length).toBe(1));
    const req = http.expectOne(url);
    expect(req.request.method).toBe('GET');
    req.flush([{ id: 1, nombre: 'A', descripcion: null, estado: 'PENDIENTE' }]);
  });

  it('HU03: actualiza una division con PUT', () => {
    service.actualizar(2, { nombre: 'Nueva', descripcion: 'Desc' }).subscribe();
    const req = http.expectOne(`${url}/2`);
    expect(req.request.method).toBe('PUT');
    req.flush({});
  });

  it('HU04: elimina una division con DELETE', () => {
    service.eliminar(3).subscribe();
    const req = http.expectOne(`${url}/3`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null, { status: 204, statusText: 'No Content' });
  });

  it('HU10: consulta la informacion publica', () => {
    service.inicio().subscribe();
    const req = http.expectOne(`${url}/inicio`);
    expect(req.request.method).toBe('GET');
    req.flush([]);
  });
});
