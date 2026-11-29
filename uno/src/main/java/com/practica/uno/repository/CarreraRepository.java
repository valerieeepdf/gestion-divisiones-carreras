package com.practica.uno.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.practica.uno.entity.Carrera;

public interface CarreraRepository extends JpaRepository<Carrera, Long> {

    // Sirve para no eliminar una division que tenga carreras asociadas
    boolean existsByDivisionId(Long divisionId);
}
