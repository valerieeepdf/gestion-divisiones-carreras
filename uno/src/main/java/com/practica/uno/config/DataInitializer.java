package com.practica.uno.config;

import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.practica.uno.entity.EstadoAprobacion;
import com.practica.uno.repository.EstadoAprobacionRepository;

// Al iniciar la aplicacion registra los estados de aprobacion si no existen
@Component
public class DataInitializer implements CommandLineRunner {

    private final EstadoAprobacionRepository estadoRepository;

    public DataInitializer(EstadoAprobacionRepository estadoRepository) {
        this.estadoRepository = estadoRepository;
    }

    @Override
    public void run(String... args) {
        List.of(EstadoAprobacion.PENDIENTE, EstadoAprobacion.APROBADO, EstadoAprobacion.RECHAZADO)
                .forEach(nombre -> {
                    if (estadoRepository.findByNombre(nombre).isEmpty()) {
                        estadoRepository.save(new EstadoAprobacion(nombre));
                    }
                });
    }
}
