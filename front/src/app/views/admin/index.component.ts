import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

// Menu principal del administrador
@Component({
  selector: 'app-admin-index',
  imports: [RouterLink],
  templateUrl: './index.html',
  styleUrl: './index.css'
})
export class AdminIndexComponent {}
