package com.practica.uno.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

// Dato que se recibe para mostrar (true) u ocultar (false) una carrera
@Data
public class VisibilidadRequest {

    @NotNull(message = "El valor de visible es obligatorio")
    private Boolean visible;
}
