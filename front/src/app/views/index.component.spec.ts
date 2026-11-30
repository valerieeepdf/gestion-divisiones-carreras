import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { IndexComponent } from './index.component';

describe('IndexComponent', () => {
  it('muestra las tarjetas de Usuario, Secretario y Administrador', async () => {
    await TestBed.configureTestingModule({
      imports: [IndexComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    const fixture = TestBed.createComponent(IndexComponent);
    await fixture.whenStable();
    const titulos = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('.tarjeta h2'))
      .map((h) => h.textContent?.trim());
    expect(titulos).toEqual(['Usuario', 'Secretario', 'Administrador']);
  });
});
