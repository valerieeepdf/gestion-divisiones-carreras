package com.practica.uno.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.practica.uno.dto.DivisionInicioResponse;
import com.practica.uno.dto.DivisionRequest;
import com.practica.uno.dto.DivisionResponse;
import com.practica.uno.service.CarreraService;
import com.practica.uno.service.DivisionService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/divisiones")
public class DivisionController {

    private final DivisionService divisionService;
    private final CarreraService carreraService;

    public DivisionController(DivisionService divisionService, CarreraService carreraService) {
        this.divisionService = divisionService;
        this.carreraService = carreraService;
    }

    // HU10: informacion publica -> divisiones aprobadas con sus carreras visibles
    @GetMapping("/inicio")
    public List<DivisionInicioResponse> consultarInicio() {
        return carreraService.consultarInicio();
    }

    // HU02: consultar divisiones registradas
    @GetMapping
    public List<DivisionResponse> listar() {
        return divisionService.listar();
    }

    // HU02: consultar una division por id (404 si no existe)
    @GetMapping("/{id:\\d+}")
    public DivisionResponse buscarPorId(@PathVariable Long id) {
        return divisionService.buscarPorId(id);
    }

    // HU01: registrar division -> 201 Created
    @PostMapping
    public ResponseEntity<DivisionResponse> crear(@Valid @RequestBody DivisionRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(divisionService.crear(request));
    }

    // HU03: actualizar division -> 200 OK (vuelve a PENDIENTE)
    @PutMapping("/{id:\\d+}")
    public DivisionResponse actualizar(@PathVariable Long id, @Valid @RequestBody DivisionRequest request) {
        return divisionService.actualizar(id, request);
    }

    // HU04: eliminar division -> 204 No Content
    @DeleteMapping("/{id:\\d+}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        divisionService.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}
