import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';

import { Carrera } from '../models/carrera';
import { Division } from '../models/division';
import { mensajeError } from '../services/api';
import { CarreraService } from '../services/carrera.service';
import { DivisionService } from '../services/division.service';

// Panel del coordinador: agregar carreras (HU05) y mostrarlas u ocultarlas en el inicio (HU08)
@Component({
  selector: 'app-panel-coordinador',
  imports: [FormsModule, RouterLink],
  templateUrl: './panel-coordinador.component.html',
  styleUrl: './panel-coordinador.component.css'
})
export class PanelCoordinadorComponent implements OnInit {
  private readonly carreraService = inject(CarreraService);
  private readonly divisionService = inject(DivisionService);

  protected nuevoNombre = '';
  protected nuevaDivisionId: number | null = null;

  protected readonly carreras = signal<Carrera[]>([]);
  protected readonly divisiones = signal<Division[]>([]);
  protected readonly cargando = signal(true);
  protected readonly guardando = signal(false);
  protected readonly mensaje = signal<string | null>(null);
  protected readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    forkJoin({
      carreras: this.carreraService.listar(),
      divisiones: this.divisionService.listar()
    }).subscribe({
      next: ({ carreras, divisiones }) => {
        this.carreras.set(carreras);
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

  // HU05
  agregar(): void {
    if (this.nuevaDivisionId === null) {
      return;
    }
    this.guardando.set(true);
    this.limpiarAvisos();
    this.carreraService
      .crear({ nombre: this.nuevoNombre, descripcion: null, divisionId: this.nuevaDivisionId })
      .subscribe({
        next: (carrera) => {
          this.carreras.update((lista) => [...lista, carrera]);
          this.mensaje.set(`Se agregó la carrera "${carrera.nombre}".`);
          this.nuevoNombre = '';
          this.nuevaDivisionId = null;
          this.guardando.set(false);
        },
        error: (err) => {
          this.error.set(mensajeError(err));
          this.guardando.set(false);
        }
      });
  }

  // HU08
  cambiarVisibilidad(carrera: Carrera): void {
    this.limpiarAvisos();
    this.carreraService.cambiarVisibilidad(carrera.id, !carrera.visible).subscribe({
      next: (actualizada) => {
        this.carreras.update((lista) => lista.map((c) => (c.id === actualizada.id ? actualizada : c)));
        this.mensaje.set(
          `La carrera "${actualizada.nombre}" ahora está ${actualizada.visible ? 'visible' : 'oculta'} en la página de inicio.`
        );
      },
      error: (err) => this.error.set(mensajeError(err))
    });
  }

  private limpiarAvisos(): void {
    this.mensaje.set(null);
    this.error.set(null);
  }
}
