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
npm install
npm start
```

- API: http://localhost:8080/api
- Consola H2: http://localhost:8080/h2-console (JDBC URL `jdbc:h2:mem:practicadb`, usuario `sa`)
- Frontend: http://localhost:4200

## Flujo de trabajo

- `main`: rama principal protegida (no permite push directo ni borrarla; todo entra por pull request).
- `feature/HU0X-descripcion`: una rama por historia de usuario, creada desde `main`.
- Cada historia se integra a `main` con un pull request que incluye un comentario de revisión.
