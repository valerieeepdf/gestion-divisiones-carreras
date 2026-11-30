import { Component, OnInit, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';

import { Division } from '../../../models/division';
import { mensajeError } from '../../../services/api';
import { CarreraService } from '../../../services/carrera.service';
import { DivisionService } from '../../../services/division.service';

// HU07: actualizar los datos de una carrera
@Component({
  selector: 'app-carrera-edit',
  imports: [FormsModule, RouterLink],
  templateUrl: './edit.html',
  styleUrl: './carrera.css'
})
export class CarreraEditComponent implements OnInit {
  private readonly carreraService = inject(CarreraService);
  private readonly divisionService = inject(DivisionService);
  private readonly router = inject(Router);

  // Viene de la ruta /admin/carrera/editar/:id
  readonly id = input.required<string>();

  protected nombre = '';
  protected descripcion = '';
  protected divisionId: number | null = null;
  protected visible = true;

  protected readonly divisiones = signal<Division[]>([]);
  protected readonly cargando = signal(true);
  protected readonly guardando = signal(false);
  protected readonly error = signal<string | null>(null);

  ngOnInit(): void {
    forkJoin({
      carrera: this.carreraService.buscar(Number(this.id())),
      divisiones: this.divisionService.listar()
    }).subscribe({
      next: ({ carrera, divisiones }) => {
        this.nombre = carrera.nombre;
        this.descripcion = carrera.descripcion ?? '';
        this.divisionId = carrera.divisionId;
        this.visible = carrera.visible;
        this.divisiones.set(divisiones);
        this.cargando.set(false);
      },
      error: (err) => {
        this.error.set(mensajeError(err));
        this.cargando.set(false);
      }
    });
  }

  etiquetaDivision(d: Division): string {
    return `${d.nombre} (${d.estado})`;
  }

  guardar(): void {
    if (this.divisionId === null) {
      return;
    }
    this.guardando.set(true);
    this.error.set(null);
    this.carreraService
      .actualizar(Number(this.id()), {
        nombre: this.nombre,
        descripcion: this.descripcion.trim() || null,
        divisionId: this.divisionId,
        visible: this.visible
      })
      .subscribe({
        next: (carrera) =>
          this.router.navigate(['/admin/carrera'], {
            state: { mensaje: `Se actualizó la carrera "${carrera.nombre}".` }
          }),
        error: (err) => {
          this.error.set(mensajeError(err));
          this.guardando.set(false);
        }
      });
  }
}
