import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Carrera } from '../../../models/carrera';
import { mensajeError } from '../../../services/api';
import { CarreraService } from '../../../services/carrera.service';

// HU06: consultar carreras con la division a la que pertenecen
@Component({
  selector: 'app-carrera-index',
  imports: [RouterLink],
  templateUrl: './index.html',
  styleUrl: './carrera.css'
})
export class CarreraIndexComponent implements OnInit {
  private readonly carreraService = inject(CarreraService);

  protected readonly carreras = signal<Carrera[]>([]);
  protected readonly cargando = signal(true);
  // Mensaje que manda la pantalla de agregar/editar al regresar
  protected readonly mensaje = signal<string | null>(history.state?.mensaje ?? null);
  protected readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.carreraService.listar().subscribe({
      next: (carreras) => {
        this.carreras.set(carreras);
        this.cargando.set(false);
      },
      error: (err) => {
        this.error.set(mensajeError(err));
        this.cargando.set(false);
      }
    });
  }
}
