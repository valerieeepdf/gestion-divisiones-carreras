package com.practica.uno.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

// Datos que se reciben para registrar o actualizar una carrera
@Data
public class CarreraRequest {

    @NotBlank(message = "El nombre es obligatorio")
    @Size(max = 150, message = "El nombre no puede tener mas de 150 caracteres")
    private String nombre;

    @Size(max = 500, message = "La descripcion no puede tener mas de 500 caracteres")
    private String descripcion;

    @NotNull(message = "La division es obligatoria")
    private Long divisionId;

    // Si no se envia, la carrera queda visible
    private Boolean visible;
}
