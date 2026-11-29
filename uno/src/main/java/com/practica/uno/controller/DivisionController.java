package com.practica.uno.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.practica.uno.dto.DivisionRequest;
import com.practica.uno.dto.DivisionResponse;
import com.practica.uno.service.DivisionService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/divisiones")
public class DivisionController {

    private final DivisionService divisionService;

    public DivisionController(DivisionService divisionService) {
        this.divisionService = divisionService;
    }

    // HU01: registrar division -> 201 Created
    @PostMapping
    public ResponseEntity<DivisionResponse> crear(@Valid @RequestBody DivisionRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(divisionService.crear(request));
    }
}
