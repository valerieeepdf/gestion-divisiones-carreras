package com.practica.uno.service;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.practica.uno.dto.DivisionRequest;
import com.practica.uno.dto.DivisionResponse;
import com.practica.uno.entity.Division;
import com.practica.uno.entity.EstadoAprobacion;
import com.practica.uno.exception.RecursoNoEncontradoException;
import com.practica.uno.exception.ReglaNegocioException;
import com.practica.uno.repository.CarreraRepository;
import com.practica.uno.repository.DivisionRepository;
import com.practica.uno.repository.EstadoAprobacionRepository;

@Service
public class DivisionService {

    private final DivisionRepository divisionRepository;
    private final EstadoAprobacionRepository estadoRepository;
    private final CarreraRepository carreraRepository;

    public DivisionService(DivisionRepository divisionRepository, EstadoAprobacionRepository estadoRepository,
            CarreraRepository carreraRepository) {
        this.divisionRepository = divisionRepository;
        this.estadoRepository = estadoRepository;
        this.carreraRepository = carreraRepository;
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

    // HU02: consultar todas las divisiones registradas
    @Transactional(readOnly = true)
    public List<DivisionResponse> listar() {
        return divisionRepository.findAll().stream().map(this::toResponse).toList();
    }

    // HU02: consultar una division por su id
    @Transactional(readOnly = true)
    public DivisionResponse buscarPorId(Long id) {
        return toResponse(buscarEntidad(id));
    }

    // HU03: actualizar una division; al modificarse regresa a PENDIENTE de aprobacion
    @Transactional
    public DivisionResponse actualizar(Long id, DivisionRequest request) {
        Division division = buscarEntidad(id);
        division.setNombre(request.getNombre().trim());
        division.setDescripcion(request.getDescripcion());
        division.setEstado(buscarEstado(EstadoAprobacion.PENDIENTE));
        return toResponse(divisionRepository.save(division));
    }

    // HU04: eliminar una division; no se permite si tiene carreras asociadas
    @Transactional
    public void eliminar(Long id) {
        Division division = buscarEntidad(id);
        if (carreraRepository.existsByDivisionId(id)) {
            throw new ReglaNegocioException("No se puede eliminar la division porque tiene carreras asociadas");
        }
        divisionRepository.delete(division);
    }

    // HU09: aprobar o rechazar una division
    @Transactional
    public DivisionResponse cambiarEstado(Long id, String estado) {
        Division division = buscarEntidad(id);
        division.setEstado(buscarEstado(estado));
        return toResponse(divisionRepository.save(division));
    }

    // HU09: consultar los estados de aprobacion disponibles
    @Transactional(readOnly = true)
    public List<String> listarEstados() {
        return estadoRepository.findAll(Sort.by("id")).stream().map(EstadoAprobacion::getNombre).toList();
    }

    private Division buscarEntidad(Long id) {
        return divisionRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("No existe la division con id " + id));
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
