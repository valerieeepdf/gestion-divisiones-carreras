import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

// Pagina de inicio: el usuario elige con que perfil entra
@Component({
  selector: 'app-index',
  imports: [RouterLink],
  templateUrl: './index.html',
  styleUrl: './index.css'
})
export class IndexComponent {}
