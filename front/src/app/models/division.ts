// Division tal como la devuelve el backend
export interface Division {
  id: number;
  nombre: string;
  descripcion: string | null;
  estado: string;
}

// Datos que se envian para registrar o actualizar una division
export interface DivisionRequest {
  nombre: string;
  descripcion: string | null;
}
