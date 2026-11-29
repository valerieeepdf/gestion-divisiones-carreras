package com.practica.uno.exception;

// Se lanza cuando una operacion no cumple una regla del sistema (responde 409)
// Ejemplo: eliminar una division que todavia tiene carreras
public class ReglaNegocioException extends RuntimeException {

    public ReglaNegocioException(String mensaje) {
        super(mensaje);
    }
}
