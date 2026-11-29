package com.practica.uno.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.practica.uno.dto.DivisionRequest;
import com.practica.uno.dto.DivisionResponse;
import com.practica.uno.entity.Division;
import com.practica.uno.entity.EstadoAprobacion;
import com.practica.uno.exception.RecursoNoEncontradoException;
import com.practica.uno.repository.DivisionRepository;
import com.practica.uno.repository.EstadoAprobacionRepository;

@Service
public class DivisionService {

    private final DivisionRepository divisionRepository;
    private final EstadoAprobacionRepository estadoRepository;

    public DivisionService(DivisionRepository divisionRepository, EstadoAprobacionRepository estadoRepository) {
        this.divisionRepository = divisionRepository;
        this.estadoRepository = estadoRepository;
    }

    // HU01: registrar una division; siempre inicia como PENDIENTE de aprobacion
    @Transactional
    public DivisionResponse crear(DivisionRequest request) {
        Division division = new Division();
        division.setNombre(request.getNombre().trim());
        division.setDescripcion(request.getDescripcion());
        division.setEstado(buscarEstado(EstadoAprobacion.PENDIENTE));
        return toResponse(divisionRepository.save(division));
    }

    private EstadoAprobacion buscarEstado(String nombre) {
        return estadoRepository.findByNombre(nombre)
                .orElseThrow(() -> new RecursoNoEncontradoException("No existe el estado " + nombre));
    }

    private DivisionResponse toResponse(Division division) {
        DivisionResponse response = new DivisionResponse();
        response.setId(division.getId());
        response.setNombre(division.getNombre());
        response.setDescripcion(division.getDescripcion());
        response.setEstado(division.getEstado().getNombre());
        return response;
    }
}
