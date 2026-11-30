import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Division } from '../../../models/division';
import { mensajeError } from '../../../services/api';
import { DivisionService } from '../../../services/division.service';

// HU02 (consultar) y HU04 (eliminar) divisiones
@Component({
  selector: 'app-division-index',
  imports: [RouterLink],
  templateUrl: './index.html',
  styleUrl: './division.css'
})
export class DivisionIndexComponent implements OnInit {
  private readonly divisionService = inject(DivisionService);

  protected readonly divisiones = signal<Division[]>([]);
  protected readonly cargando = signal(true);
  // Mensaje que manda la pantalla de agregar/editar al regresar
  protected readonly mensaje = signal<string | null>(history.state?.mensaje ?? null);
  protected readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.divisionService.listar().subscribe({
      next: (divisiones) => {
        this.divisiones.set(divisiones);
        this.cargando.set(false);
      },
      error: (err) => {
        this.error.set(mensajeError(err));
        this.cargando.set(false);
      }
    });
  }

  eliminar(division: Division): void {
    if (!confirm(`¿Eliminar la división "${division.nombre}"?`)) {
      return;
    }
    this.mensaje.set(null);
    this.error.set(null);
    this.divisionService.eliminar(division.id).subscribe({
      next: () => {
        this.mensaje.set(`Se eliminó la división "${division.nombre}".`);
        this.cargar();
      },
      // Si tiene carreras asociadas el backend responde 409 con el motivo
      error: (err) => this.error.set(mensajeError(err))
    });
  }
}
