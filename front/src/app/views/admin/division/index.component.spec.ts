import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { DivisionIndexComponent } from './index.component';

describe('DivisionIndexComponent', () => {
  const url = 'http://localhost:8080/api/divisiones';
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DivisionIndexComponent],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => vi.restoreAllMocks());

  it('HU02: muestra las divisiones con su estado', async () => {
    const fixture = TestBed.createComponent(DivisionIndexComponent);
    fixture.detectChanges();
    http.expectOne(url).flush([
      { id: 1, nombre: 'División de Tecnologías', descripcion: null, estado: 'PENDIENTE' }
    ]);
    await fixture.whenStable();

    const fila = (fixture.nativeElement as HTMLElement).querySelector('tbody tr');
    expect(fila?.textContent).toContain('División de Tecnologías');
    expect(fila?.textContent).toContain('PENDIENTE');
  });

  it('HU04: muestra el motivo cuando no se puede eliminar (409)', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    const fixture = TestBed.createComponent(DivisionIndexComponent);
    fixture.detectChanges();
    http.expectOne(url).flush([{ id: 1, nombre: 'Ingeniería', descripcion: null, estado: 'PENDIENTE' }]);
    await fixture.whenStable();

    (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('.boton-peligro')!.click();
    http.expectOne(`${url}/1`).flush(
      { error: 'No se puede eliminar la division porque tiene carreras asociadas' },
      { status: 409, statusText: 'Conflict' }
    );
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).querySelector('.aviso-error')?.textContent)
      .toContain('tiene carreras asociadas');
  });
});
