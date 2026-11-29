package com.practica.uno.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.practica.uno.dto.CarreraRequest;
import com.practica.uno.dto.CarreraResponse;
import com.practica.uno.entity.Carrera;
import com.practica.uno.entity.Division;
import com.practica.uno.exception.RecursoNoEncontradoException;
import com.practica.uno.repository.CarreraRepository;
import com.practica.uno.repository.DivisionRepository;

@Service
public class CarreraService {

    private final CarreraRepository carreraRepository;
    private final DivisionRepository divisionRepository;

    public CarreraService(CarreraRepository carreraRepository, DivisionRepository divisionRepository) {
        this.carreraRepository = carreraRepository;
        this.divisionRepository = divisionRepository;
    }

    // HU05: registrar una carrera asociada a una division existente
    @Transactional
    public CarreraResponse crear(CarreraRequest request) {
        Carrera carrera = new Carrera();
        carrera.setNombre(request.getNombre().trim());
        carrera.setDescripcion(request.getDescripcion());
        carrera.setVisible(request.getVisible() == null || request.getVisible());
        carrera.setDivision(buscarDivision(request.getDivisionId()));
        return toResponse(carreraRepository.save(carrera));
    }

    private Division buscarDivision(Long divisionId) {
        return divisionRepository.findById(divisionId)
                .orElseThrow(() -> new RecursoNoEncontradoException("No existe la division con id " + divisionId));
    }

    private CarreraResponse toResponse(Carrera carrera) {
        CarreraResponse response = new CarreraResponse();
        response.setId(carrera.getId());
        response.setNombre(carrera.getNombre());
        response.setDescripcion(carrera.getDescripcion());
        response.setVisible(carrera.isVisible());
        response.setDivisionId(carrera.getDivision().getId());
        response.setDivisionNombre(carrera.getDivision().getNombre());
        return response;
    }
}
