package com.practica.uno.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.practica.uno.entity.EstadoAprobacion;

public interface EstadoAprobacionRepository extends JpaRepository<EstadoAprobacion, Long> {

    Optional<EstadoAprobacion> findByNombre(String nombre);
}
