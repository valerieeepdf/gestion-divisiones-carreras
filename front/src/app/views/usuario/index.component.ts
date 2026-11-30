import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { UsuarioGeneralComponent } from '../../usuario-general/usuario-general.component';

// Vista del usuario general: consulta la informacion publica (HU10)
@Component({
  selector: 'app-usuario-index',
  imports: [RouterLink, UsuarioGeneralComponent],
  templateUrl: './index.html'
})
export class UsuarioIndexComponent {}
