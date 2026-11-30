import { Carrera } from './carrera';

// Division aprobada con sus carreras visibles (pagina de inicio publica)
export interface DivisionInicio {
  id: number;
  nombre: string;
  descripcion: string | null;
  estado: string;
  carreras: Carrera[];
}
