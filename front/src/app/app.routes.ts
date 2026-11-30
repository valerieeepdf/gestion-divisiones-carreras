import { Routes } from '@angular/router';

import { IndexComponent } from './views/index.component';
import { AdminIndexComponent } from './views/admin/index.component';
import { DivisionIndexComponent } from './views/admin/division/index.component';
import { DivisionAgregarComponent } from './views/admin/division/agregar.component';
import { DivisionEditComponent } from './views/admin/division/edit.component';
import { CarreraIndexComponent } from './views/admin/carrera/index.component';
import { CarreraAgregarComponent } from './views/admin/carrera/agregar.component';
import { CarreraEditComponent } from './views/admin/carrera/edit.component';
import { PanelCoordinadorComponent } from './panel-coordinador/panel-coordinador.component';
import { SecretarioIndexComponent } from './views/secretario/index.component';
import { UsuarioIndexComponent } from './views/usuario/index.component';

export const routes: Routes = [
  { path: '', component: IndexComponent, title: 'Inicio' },

  // Usuario general
  { path: 'usuario', component: UsuarioIndexComponent, title: 'Oferta académica' },

  // Administrador
  { path: 'admin', component: AdminIndexComponent, title: 'Administrador' },
  { path: 'admin/division', component: DivisionIndexComponent, title: 'Divisiones' },
  { path: 'admin/division/agregar', component: DivisionAgregarComponent, title: 'Agregar división' },
  { path: 'admin/division/editar/:id', component: DivisionEditComponent, title: 'Editar división' },
  { path: 'admin/carrera', component: CarreraIndexComponent, title: 'Carreras' },
  { path: 'admin/carrera/agregar', component: CarreraAgregarComponent, title: 'Agregar carrera' },
  { path: 'admin/carrera/editar/:id', component: CarreraEditComponent, title: 'Editar carrera' },
  { path: 'admin/coordinador', component: PanelCoordinadorComponent, title: 'Panel de coordinador' },

  // Secretario
  { path: 'secretario', component: SecretarioIndexComponent, title: 'Secretario' },

  { path: '**', redirectTo: '' }
];
