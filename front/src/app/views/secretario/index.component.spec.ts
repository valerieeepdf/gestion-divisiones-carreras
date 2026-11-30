import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { SecretarioIndexComponent } from './index.component';

describe('SecretarioIndexComponent', () => {
  const api = 'http://localhost:8080/api';
  const division = { id: 2, nombre: 'División de Ingeniería y Sistemas Digitales', descripcion: null, estado: 'PENDIENTE' };
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SecretarioIndexComponent],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });

  it('HU09: aprueba una division pendiente', async () => {
    const fixture = TestBed.createComponent(SecretarioIndexComponent);
    fixture.detectChanges();
    http.expectOne(`${api}/divisiones`).flush([division]);
    http.expectOne(`${api}/aprobaciones/estados`).flush(['PENDIENTE', 'APROBADO', 'RECHAZADO']);
    await fixture.whenStable();

    const html = fixture.nativeElement as HTMLElement;
    const botones = Array.from(html.querySelectorAll<HTMLButtonElement>('tbody button'));
    expect(botones.map((b) => b.textContent?.trim())).toEqual(['Aprobar', 'Rechazar']);

    botones[0].click();
    const req = http.expectOne(`${api}/aprobaciones/divisiones/2`);
    expect(req.request.body).toEqual({ estado: 'APROBADO' });
    req.flush({ ...division, estado: 'APROBADO' });
    await fixture.whenStable();

    expect(html.querySelector('.estado')?.textContent).toBe('APROBADO');
    expect(html.querySelector('.aviso-ok')?.textContent).toContain('APROBADO');
  });
});
