import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { mensajeError } from '../../../services/api';
import { DivisionService } from '../../../services/division.service';

// HU01: registrar division (queda PENDIENTE de aprobacion)
@Component({
  selector: 'app-division-agregar',
  imports: [FormsModule, RouterLink],
  templateUrl: './agregar.html',
  styleUrl: './division.css'
})
export class DivisionAgregarComponent {
  private readonly divisionService = inject(DivisionService);
  private readonly router = inject(Router);

  protected nombre = '';
  protected descripcion = '';
  protected readonly guardando = signal(false);
  protected readonly error = signal<string | null>(null);

  guardar(): void {
    this.guardando.set(true);
    this.error.set(null);
    this.divisionService
      .crear({ nombre: this.nombre, descripcion: this.descripcion.trim() || null })
      .subscribe({
        next: (division) =>
          this.router.navigate(['/admin/division'], {
            state: { mensaje: `Se registró la división "${division.nombre}" con estado ${division.estado}.` }
          }),
        error: (err) => {
          this.error.set(mensajeError(err));
          this.guardando.set(false);
        }
      });
  }
}
