package com.practica.uno.dto;

import com.fasterxml.jackson.annotation.JsonPropertyOrder;

import lombok.Data;

// Datos que se devuelven de una division
@Data
@JsonPropertyOrder({ "id", "nombre", "descripcion", "estado" })
public class DivisionResponse {

    private Long id;
    private String nombre;
    private String descripcion;
    private String estado;
}
