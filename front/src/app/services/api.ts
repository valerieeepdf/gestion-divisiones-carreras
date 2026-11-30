import { HttpErrorResponse } from '@angular/common/http';

// Direccion del backend (Spring Boot)
export const API_URL = 'http://localhost:8080/api';

// Convierte el error que regresa el backend en un mensaje para mostrar en pantalla
export function mensajeError(err: unknown): string {
  if (err instanceof HttpErrorResponse) {
    if (err.status === 0) {
      return 'No se pudo conectar con el servidor. Verifica que el backend este en ejecucion.';
    }
    const cuerpo = err.error;
    if (cuerpo && typeof cuerpo === 'object') {
      if (typeof cuerpo.error === 'string') {
        return cuerpo.error;
      }
      // Errores de validacion: { campo: mensaje }
      const mensajes = Object.values(cuerpo).filter((v) => typeof v === 'string');
      if (mensajes.length > 0) {
        return mensajes.join('. ');
      }
    }
    return `Ocurrio un error (${err.status}).`;
  }
  return 'Ocurrio un error inesperado.';
}
