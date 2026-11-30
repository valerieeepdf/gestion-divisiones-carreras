import { Routes } from '@angular/router';

import { IndexComponent } from './views/index.component';

export const routes: Routes = [
  { path: '', component: IndexComponent, title: 'Inicio' },
  { path: '**', redirectTo: '' }
];
