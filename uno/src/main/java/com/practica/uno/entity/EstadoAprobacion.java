package com.practica.uno.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

// Catalogo de estados de aprobacion de una division: PENDIENTE, APROBADO, RECHAZADO
@Entity
@Table(name = "estados_aprobacion")
@Getter
@Setter
@NoArgsConstructor
public class EstadoAprobacion {

    public static final String PENDIENTE = "PENDIENTE";
    public static final String APROBADO = "APROBADO";
    public static final String RECHAZADO = "RECHAZADO";

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 20)
    private String nombre;

    public EstadoAprobacion(String nombre) {
        this.nombre = nombre;
    }
}
