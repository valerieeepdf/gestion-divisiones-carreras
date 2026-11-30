// Carrera tal como la devuelve el backend, con la division a la que pertenece
export interface Carrera {
  id: number;
  nombre: string;
  descripcion: string | null;
  visible: boolean;
  divisionId: number;
  divisionNombre: string;
}

// Datos que se envian para registrar o actualizar una carrera
export interface CarreraRequest {
  nombre: string;
  descripcion: string | null;
  divisionId: number;
  visible?: boolean;
}
