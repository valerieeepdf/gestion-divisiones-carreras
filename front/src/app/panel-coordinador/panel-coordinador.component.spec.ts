import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { PanelCoordinadorComponent } from './panel-coordinador.component';

describe('PanelCoordinadorComponent', () => {
  const api = 'http://localhost:8080/api';
  const carrera = {
    id: 1,
    nombre: 'Ingeniería en Desarrollo de Software',
    descripcion: null,
    visible: true,
    divisionId: 2,
    divisionNombre: 'División de Ingeniería y Sistemas Digitales'
  };
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PanelCoordinadorComponent],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });

  async function crearPanel() {
    const fixture = TestBed.createComponent(PanelCoordinadorComponent);
    fixture.detectChanges();
    http.expectOne(`${api}/carreras`).flush([carrera]);
    http.expectOne(`${api}/divisiones`).flush([
      { id: 2, nombre: 'División de Ingeniería y Sistemas Digitales', descripcion: null, estado: 'APROBADO' }
    ]);
    await fixture.whenStable();
    return fixture;
  }

  it('muestra las carreras con su visibilidad', async () => {
    const fixture = await crearPanel();
    const fila = (fixture.nativeElement as HTMLElement).querySelector('tbody tr');
    expect(fila?.textContent).toContain('Ingeniería en Desarrollo de Software');
    expect(fila?.querySelector('button')?.textContent?.trim()).toBe('Ocultar');
  });

  it('HU08: oculta una carrera visible', async () => {
    const fixture = await crearPanel();
    (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('tbody button')!.click();

    const req = http.expectOne(`${api}/carreras/1/visibilidad`);
    expect(req.request.method).toBe('PATCH');
    expect(req.request.body).toEqual({ visible: false });
    req.flush({ ...carrera, visible: false });
    await fixture.whenStable();

    const html = fixture.nativeElement as HTMLElement;
    expect(html.querySelector('tbody button')?.textContent?.trim()).toBe('Mostrar');
    expect(html.querySelector('.aviso-ok')?.textContent).toContain('oculta');
  });
});
