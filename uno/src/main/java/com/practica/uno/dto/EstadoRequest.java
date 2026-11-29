package com.practica.uno.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

// Dato que se recibe para aprobar o rechazar una division
@Data
public class EstadoRequest {

    @NotBlank(message = "El estado es obligatorio")
    @Pattern(regexp = "PENDIENTE|APROBADO|RECHAZADO", message = "El estado debe ser PENDIENTE, APROBADO o RECHAZADO")
    private String estado;
}
