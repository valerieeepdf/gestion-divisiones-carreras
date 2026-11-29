package com.practica.uno.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.practica.uno.dto.DivisionResponse;
import com.practica.uno.dto.EstadoRequest;
import com.practica.uno.service.DivisionService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/aprobaciones")
public class AprobacionController {

    private final DivisionService divisionService;

    public AprobacionController(DivisionService divisionService) {
        this.divisionService = divisionService;
    }

    // HU09: consultar los estados de aprobacion
    @GetMapping("/estados")
    public List<String> listarEstados() {
        return divisionService.listarEstados();
    }

    // HU09: aprobar o rechazar una division -> 200 OK
    @PatchMapping("/divisiones/{id:\\d+}")
    public DivisionResponse cambiarEstado(@PathVariable Long id, @Valid @RequestBody EstadoRequest request) {
        return divisionService.cambiarEstado(id, request.getEstado());
    }
}
