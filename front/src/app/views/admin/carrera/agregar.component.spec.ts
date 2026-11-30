import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { CarreraAgregarComponent } from './agregar.component';

describe('CarreraAgregarComponent', () => {
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarreraAgregarComponent],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });

  it('HU05: ofrece las divisiones registradas para asociar la carrera', async () => {
    const fixture = TestBed.createComponent(CarreraAgregarComponent);
    fixture.detectChanges();
    http.expectOne('http://localhost:8080/api/divisiones').flush([
      { id: 2, nombre: 'División de Ingeniería y Sistemas Digitales', descripcion: null, estado: 'APROBADO' }
    ]);
    await fixture.whenStable();

    const opciones = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('#division option'))
      .map((o) => o.textContent?.trim());
    expect(opciones).toContain('División de Ingeniería y Sistemas Digitales (APROBADO)');
  });

  it('HU05: indica que primero se debe crear una division si no hay', async () => {
    const fixture = TestBed.createComponent(CarreraAgregarComponent);
    fixture.detectChanges();
    http.expectOne('http://localhost:8080/api/divisiones').flush([]);
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('No hay divisiones registradas');
  });
});
