import { HttpErrorResponse } from '@angular/common/http';

import { mensajeError } from './api';

describe('mensajeError', () => {
  it('avisa cuando el backend no esta en ejecucion', () => {
    expect(mensajeError(new HttpErrorResponse({ status: 0 }))).toContain('No se pudo conectar');
  });

  it('muestra el mensaje de regla de negocio del backend', () => {
    const err = new HttpErrorResponse({ status: 409, error: { error: 'Tiene carreras asociadas' } });
    expect(mensajeError(err)).toBe('Tiene carreras asociadas');
  });

  it('junta los mensajes de validacion', () => {
    const err = new HttpErrorResponse({ status: 400, error: { nombre: 'El nombre es obligatorio' } });
    expect(mensajeError(err)).toBe('El nombre es obligatorio');
  });
});
