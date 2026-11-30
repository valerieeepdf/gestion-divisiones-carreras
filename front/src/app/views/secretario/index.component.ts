import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';

import { Division } from '../../models/division';
import { mensajeError } from '../../services/api';
import { AprobacionService } from '../../services/aprobacion.service';
import { DivisionService } from '../../services/division.service';

// HU09: el secretario (responsable de aprobacion) aprueba o rechaza divisiones
@Component({
  selector: 'app-secretario-index',
  imports: [RouterLink],
  templateUrl: './index.html',
  styleUrl: './index.css'
})
export class SecretarioIndexComponent implements OnInit {
  private readonly divisionService = inject(DivisionService);
  private readonly aprobacionService = inject(AprobacionService);

  protected readonly divisiones = signal<Division[]>([]);
  protected readonly estados = signal<string[]>([]);
  protected readonly cargando = signal(true);
  protected readonly mensaje = signal<string | null>(null);
  protected readonly error = signal<string | null>(null);

  // Texto del boton para cada estado
  private readonly acciones: Record<string, string> = {
    APROBADO: 'Aprobar',
    RECHAZADO: 'Rechazar',
    PENDIENTE: 'Regresar a pendiente'
  };

  ngOnInit(): void {
    forkJoin({
      divisiones: this.divisionService.listar(),
      estados: this.aprobacionService.estados()
    }).subscribe({
      next: ({ divisiones, estados }) => {
        this.divisiones.set(divisiones);
        this.estados.set(estados);
        this.cargando.set(false);
      },
      error: (err) => {
        this.error.set(mensajeError(err));
        this.cargando.set(false);
      }
    });
  }

  // Estados a los que puede pasar la division (todos menos el actual)
  opciones(division: Division): string[] {
    return this.estados().filter((estado) => estado !== division.estado);
  }

  textoAccion(estado: string): string {
    return this.acciones[estado] ?? estado;
  }

  cambiarEstado(division: Division, estado: string): void {
    this.mensaje.set(null);
    this.error.set(null);
    this.aprobacionService.cambiarEstado(division.id, estado).subscribe({
      next: (actualizada) => {
        this.divisiones.update((lista) => lista.map((d) => (d.id === actualizada.id ? actualizada : d)));
        this.mensaje.set(`La división "${actualizada.nombre}" ahora está ${actualizada.estado}.`);
      },
      error: (err) => this.error.set(mensajeError(err))
    });
  }
}
