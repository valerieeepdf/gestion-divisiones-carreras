import { Component, OnInit, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { mensajeError } from '../../../services/api';
import { DivisionService } from '../../../services/division.service';

// HU03: actualizar division (al guardar regresa a PENDIENTE)
@Component({
  selector: 'app-division-edit',
  imports: [FormsModule, RouterLink],
  templateUrl: './edit.html',
  styleUrl: './division.css'
})
export class DivisionEditComponent implements OnInit {
  private readonly divisionService = inject(DivisionService);
  private readonly router = inject(Router);

  // Viene de la ruta /admin/division/editar/:id
  readonly id = input.required<string>();

  protected nombre = '';
  protected descripcion = '';
  protected readonly cargando = signal(true);
  protected readonly guardando = signal(false);
  protected readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.divisionService.buscar(Number(this.id())).subscribe({
      next: (division) => {
        this.nombre = division.nombre;
        this.descripcion = division.descripcion ?? '';
        this.cargando.set(false);
      },
      error: (err) => {
        this.error.set(mensajeError(err));
        this.cargando.set(false);
      }
    });
  }

  guardar(): void {
    this.guardando.set(true);
    this.error.set(null);
    this.divisionService
      .actualizar(Number(this.id()), { nombre: this.nombre, descripcion: this.descripcion.trim() || null })
      .subscribe({
        next: (division) =>
          this.router.navigate(['/admin/division'], {
            state: { mensaje: `Se actualizó la división "${division.nombre}". Su estado ahora es ${division.estado}.` }
          }),
        error: (err) => {
          this.error.set(mensajeError(err));
          this.guardando.set(false);
        }
      });
  }
}
