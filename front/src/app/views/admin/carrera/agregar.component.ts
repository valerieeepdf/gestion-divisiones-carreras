import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { Division } from '../../../models/division';
import { mensajeError } from '../../../services/api';
import { CarreraService } from '../../../services/carrera.service';
import { DivisionService } from '../../../services/division.service';

// HU05: registrar carrera asociada a una division
@Component({
  selector: 'app-carrera-agregar',
  imports: [FormsModule, RouterLink],
  templateUrl: './agregar.html',
  styleUrl: './carrera.css'
})
export class CarreraAgregarComponent implements OnInit {
  private readonly carreraService = inject(CarreraService);
  private readonly divisionService = inject(DivisionService);
  private readonly router = inject(Router);

  protected nombre = '';
  protected descripcion = '';
  protected divisionId: number | null = null;
  protected visible = true;

  protected readonly divisiones = signal<Division[]>([]);
  protected readonly cargado = signal(false);
  protected readonly guardando = signal(false);
  protected readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.divisionService.listar().subscribe({
      next: (divisiones) => {
        this.divisiones.set(divisiones);
        this.cargado.set(true);
      },
      error: (err) => {
        this.error.set(mensajeError(err));
        this.cargado.set(true);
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
      .crear({
        nombre: this.nombre,
        descripcion: this.descripcion.trim() || null,
        divisionId: this.divisionId,
        visible: this.visible
      })
      .subscribe({
        next: (carrera) =>
          this.router.navigate(['/admin/carrera'], {
            state: { mensaje: `Se registró la carrera "${carrera.nombre}" en la división "${carrera.divisionNombre}".` }
          }),
        error: (err) => {
          this.error.set(mensajeError(err));
          this.guardando.set(false);
        }
      });
  }
}
