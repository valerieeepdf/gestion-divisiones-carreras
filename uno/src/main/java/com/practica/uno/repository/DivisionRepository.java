package com.practica.uno.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.practica.uno.entity.Division;

public interface DivisionRepository extends JpaRepository<Division, Long> {
}
