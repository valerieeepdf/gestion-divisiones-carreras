package com.practica.uno.dto;

import com.fasterxml.jackson.annotation.JsonPropertyOrder;

import lombok.Data;

// Datos que se devuelven de una carrera, incluida la division a la que pertenece
@Data
@JsonPropertyOrder({ "id", "nombre", "descripcion", "visible", "divisionId", "divisionNombre" })
public class CarreraResponse {

    private Long id;
    private String nombre;
    private String descripcion;
    private boolean visible;
    private Long divisionId;
    private String divisionNombre;
}
