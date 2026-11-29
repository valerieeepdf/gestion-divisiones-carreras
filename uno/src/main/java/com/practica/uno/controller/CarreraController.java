package com.practica.uno.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.practica.uno.dto.CarreraRequest;
import com.practica.uno.dto.CarreraResponse;
import com.practica.uno.dto.VisibilidadRequest;
import com.practica.uno.service.CarreraService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/carreras")
public class CarreraController {

    private final CarreraService carreraService;

    public CarreraController(CarreraService carreraService) {
        this.carreraService = carreraService;
    }

    // HU06: consultar carreras registradas con su division
    @GetMapping
    public List<CarreraResponse> listar() {
        return carreraService.listar();
    }

    // HU06: consultar una carrera por id (404 si no existe)
    @GetMapping("/{id:\\d+}")
    public CarreraResponse buscarPorId(@PathVariable Long id) {
        return carreraService.buscarPorId(id);
    }

    // HU05: registrar carrera -> 201 Created
    @PostMapping
    public ResponseEntity<CarreraResponse> crear(@Valid @RequestBody CarreraRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(carreraService.crear(request));
    }

    // HU07: actualizar carrera -> 200 OK
    @PutMapping("/{id:\\d+}")
    public CarreraResponse actualizar(@PathVariable Long id, @Valid @RequestBody CarreraRequest request) {
        return carreraService.actualizar(id, request);
    }

    // HU08: mostrar u ocultar carrera -> 200 OK
    @PatchMapping("/{id:\\d+}/visibilidad")
    public CarreraResponse cambiarVisibilidad(@PathVariable Long id, @Valid @RequestBody VisibilidadRequest request) {
        return carreraService.cambiarVisibilidad(id, request.getVisible());
    }
}
