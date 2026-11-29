package com.practica.uno.service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.practica.uno.dto.CarreraRequest;
import com.practica.uno.dto.CarreraResponse;
import com.practica.uno.dto.DivisionInicioResponse;
import com.practica.uno.entity.Carrera;
import com.practica.uno.entity.Division;
import com.practica.uno.entity.EstadoAprobacion;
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

    // HU06: consultar todas las carreras registradas
    @Transactional(readOnly = true)
    public List<CarreraResponse> listar() {
        return carreraRepository.findAll().stream().map(this::toResponse).toList();
    }

    // HU06: consultar una carrera por su id
    @Transactional(readOnly = true)
    public CarreraResponse buscarPorId(Long id) {
        return toResponse(buscarEntidad(id));
    }

    // HU07: actualizar los datos de una carrera (si no se envia visible, se conserva)
    @Transactional
    public CarreraResponse actualizar(Long id, CarreraRequest request) {
        Carrera carrera = buscarEntidad(id);
        carrera.setNombre(request.getNombre().trim());
        carrera.setDescripcion(request.getDescripcion());
        carrera.setDivision(buscarDivision(request.getDivisionId()));
        if (request.getVisible() != null) {
            carrera.setVisible(request.getVisible());
        }
        return toResponse(carreraRepository.save(carrera));
    }

    // HU08: mostrar u ocultar una carrera en la pagina de inicio
    @Transactional
    public CarreraResponse cambiarVisibilidad(Long id, boolean visible) {
        Carrera carrera = buscarEntidad(id);
        carrera.setVisible(visible);
        return toResponse(carreraRepository.save(carrera));
    }

    // HU10: divisiones APROBADAS que tienen al menos una carrera visible, con solo sus carreras visibles
    @Transactional(readOnly = true)
    public List<DivisionInicioResponse> consultarInicio() {
        Map<Long, DivisionInicioResponse> divisiones = new LinkedHashMap<>();
        for (Carrera carrera : carreraRepository
                .findByVisibleTrueAndDivisionEstadoNombreOrderByDivisionIdAscIdAsc(EstadoAprobacion.APROBADO)) {
            Division division = carrera.getDivision();
            DivisionInicioResponse item = divisiones.computeIfAbsent(division.getId(), idDivision -> {
                DivisionInicioResponse nueva = new DivisionInicioResponse();
                nueva.setId(division.getId());
                nueva.setNombre(division.getNombre());
                nueva.setDescripcion(division.getDescripcion());
                nueva.setEstado(division.getEstado().getNombre());
                nueva.setCarreras(new ArrayList<>());
                return nueva;
            });
            item.getCarreras().add(toResponse(carrera));
        }
        return new ArrayList<>(divisiones.values());
    }

    private Carrera buscarEntidad(Long id) {
        return carreraRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("No existe la carrera con id " + id));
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
