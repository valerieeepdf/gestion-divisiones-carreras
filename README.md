# Gestión de divisiones y carreras universitarias

Sistema web para administrar las divisiones y carreras de la universidad: registrar, consultar, actualizar y eliminar, aprobar divisiones y controlar qué carreras se muestran en la página de inicio.

| Carpeta | Qué es | Tecnología | Puerto |
|---|---|---|---|
| `uno/` | Backend (API REST) | Java 21, Spring Boot 4.1.2, Spring Data JPA, H2 | 8080 |
| `front/` | Frontend | Angular 21 | 4200 |

## Cómo ejecutar

```bash
# Backend
cd uno
.\mvnw.cmd spring-boot:run

# Frontend (en otra terminal)
cd front
npm ci
npm start
```

- API: http://localhost:8080/api
- Consola H2: http://localhost:8080/h2-console (JDBC URL `jdbc:h2:mem:practicadb`, usuario `sa`)
- Frontend: http://localhost:4200

## Pantallas del frontend

| Ruta | Perfil | Historias |
|---|---|---|
| `/` | Inicio: tarjetas Usuario, Secretario y Administrador | — |
| `/usuario` | Usuario general: divisiones aprobadas con sus carreras visibles | HU10 |
| `/secretario` | Secretario: aprobar o rechazar divisiones | HU09 |
| `/admin/division` | Administrador: registrar, consultar, editar y eliminar divisiones | HU01–HU04 |
| `/admin/carrera` | Administrador: registrar, consultar y editar carreras | HU05–HU07 |
| `/admin/coordinador` | Panel de coordinador: agregar carreras y mostrarlas u ocultarlas | HU05, HU08 |

Pruebas unitarias del frontend: `cd front` y `npx ng test --watch=false`

## Flujo de trabajo

- `main`: rama principal protegida (no permite push directo ni borrarla; todo entra por pull request).
- `feature/HU0X-descripcion`: una rama por historia de usuario, creada desde `main`.
- Cada historia se integra a `main` con un pull request que incluye un comentario de revisión.
