import { Component, OnInit, inject, signal } from '@angular/core';

import { DivisionInicio } from '../models/division-inicio';
import { mensajeError } from '../services/api';
import { DivisionService } from '../services/division.service';

// HU10: muestra las divisiones aprobadas con sus carreras visibles
@Component({
  selector: 'app-usuario-general',
  templateUrl: './usuario-general.component.html',
  styleUrl: './usuario-general.component.css'
})
export class UsuarioGeneralComponent implements OnInit {
  private readonly divisionService = inject(DivisionService);

  protected readonly divisiones = signal<DivisionInicio[]>([]);
  protected readonly cargando = signal(true);
  protected readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.divisionService.inicio().subscribe({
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
}
