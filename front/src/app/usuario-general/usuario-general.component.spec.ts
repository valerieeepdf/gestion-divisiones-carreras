import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { UsuarioGeneralComponent } from './usuario-general.component';

describe('UsuarioGeneralComponent', () => {
  const url = 'http://localhost:8080/api/divisiones/inicio';
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UsuarioGeneralComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });

  it('HU10 escenario 1: avisa cuando no hay informacion publicada', async () => {
    const fixture = TestBed.createComponent(UsuarioGeneralComponent);
    fixture.detectChanges();
    http.expectOne(url).flush([]);
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('no hay divisiones con carreras publicadas');
  });

  it('HU10 escenario 2: muestra la division aprobada con su carrera visible', async () => {
    const fixture = TestBed.createComponent(UsuarioGeneralComponent);
    fixture.detectChanges();
    http.expectOne(url).flush([
      {
        id: 2,
        nombre: 'División de Ingeniería y Sistemas Digitales',
        descripcion: null,
        estado: 'APROBADO',
        carreras: [
          {
            id: 1,
            nombre: 'Ingeniería en Inteligencia Artificial y Desarrollo de Software',
            descripcion: null,
            visible: true,
            divisionId: 2,
            divisionNombre: 'División de Ingeniería y Sistemas Digitales'
          }
        ]
      }
    ]);
    await fixture.whenStable();

    const html = fixture.nativeElement as HTMLElement;
    expect(html.querySelector('.division h2')?.textContent).toBe('División de Ingeniería y Sistemas Digitales');
    expect(html.querySelector('.carreras li')?.textContent).toContain('Inteligencia Artificial');
  });
});
