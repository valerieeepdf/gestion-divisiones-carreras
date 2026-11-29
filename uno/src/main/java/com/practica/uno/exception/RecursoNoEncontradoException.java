package com.practica.uno.exception;

// Se lanza cuando no existe el registro buscado (responde 404)
public class RecursoNoEncontradoException extends RuntimeException {

    public RecursoNoEncontradoException(String mensaje) {
        super(mensaje);
    }
}
