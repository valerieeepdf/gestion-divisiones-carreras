package com.practica.uno.dto;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonPropertyOrder;

import lombok.Data;

// Division aprobada con sus carreras visibles, para la pagina de inicio
@Data
@JsonPropertyOrder({ "id", "nombre", "descripcion", "estado", "carreras" })
public class DivisionInicioResponse {

    private Long id;
    private String nombre;
    private String descripcion;
    private String estado;
    private List<CarreraResponse> carreras;
}
