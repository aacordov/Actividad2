# 📝 Todo App - Aplicación Multi-Contenedor con Docker

Aplicación completa de lista de tareas construida con **Docker Compose** que utiliza 3 contenedores que se comunican entre sí para la materia de Contenedores de la maestría DevOps de la Universidad UNIR. Realizado por Allan Cordova.

## Arquitectura

La aplicación está compuesta por 3 servicios en contenedores separados:

1. **Frontend** (React)
   - Puerto: 3000
   - Interfaz de usuario interactiva
   - Comunicación con el backend mediante API REST

2. **Backend** (Node.js + Express)
   - Puerto: 3001
   - API REST con endpoints CRUD
   - Conexión a base de datos PostgreSQL

3. **Base de Datos** (PostgreSQL)
   - Puerto: 5432
   - Almacenamiento persistente de tareas
   - Volumen Docker para persistencia de datos

## Comunicación entre Contenedores

```
Frontend (React:3000)
    ↓ HTTP Requests
Backend (Node.js:3001)
    ↓ SQL Queries
Database (PostgreSQL:5432)
```

Los contenedores se comunican a través de una red Docker personalizada llamada `todo-network`.

### Construir e iniciar los contenedores

```bash
docker-compose up --build
```

Este comando:
- Construye las imágenes de frontend y backend
- Descarga la imagen de PostgreSQL
- Crea la red `todo-network`
- Inicia los 3 contenedores
- Inicializa la base de datos con la tabla `todos`

### Acceder a la aplicación

Una vez que todos los contenedores estén corriendo, abre tu navegador en:

**http://localhost:3000**
