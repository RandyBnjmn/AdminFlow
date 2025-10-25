# 🚀 Guía de Inicio Rápido - AdminFlow Dashboard

## Pasos para ejecutar el proyecto

### 1️⃣ Instalar Dependencias

```bash
npm install
```

### 2️⃣ Configurar PostgreSQL

Asegúrate de tener PostgreSQL instalado y en ejecución, luego crea la base de datos:

```bash
# Conectar a PostgreSQL
psql -U postgres

# Crear la base de datos
CREATE DATABASE adminflow_db;

# Salir
\q
```

### 3️⃣ Configurar Variables de Entorno

El archivo `.env` ya está creado. Actualiza las credenciales de PostgreSQL si es necesario:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres  # ⚠️ Cambia esto por tu contraseña
DB_DATABASE=adminflow_db
```

### 4️⃣ Ejecutar la Aplicación

```bash
# Modo desarrollo (recomendado)
npm run start:dev
```

La API estará disponible en: **http://localhost:3000/api**

---

## ✅ Probar la API

### 1. Registrar un Usuario

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@test.com\",\"password\":\"123456\",\"name\":\"Admin User\"}"
```

### 2. Iniciar Sesión

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@test.com\",\"password\":\"123456\"}"
```

**Respuesta:**
```json
{
  "user": {
    "id": "uuid-aqui",
    "email": "admin@test.com",
    "name": "Admin User",
    "role": "user"
  },
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 3. Usar el Token en Requests

Copia el `access_token` y úsalo en los siguientes requests:

```bash
# Obtener todos los usuarios
curl http://localhost:3000/api/users \
  -H "Authorization: Bearer TU_TOKEN_AQUI"

# Ver métricas del dashboard
curl http://localhost:3000/api/metrics/dashboard \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

---

## 📋 Endpoints Disponibles

### 🔓 Públicos (Sin autenticación)
- `POST /api/auth/register` - Registrar usuario
- `POST /api/auth/login` - Iniciar sesión

### 🔐 Protegidos (Requieren JWT)

**Usuarios:**
- `GET /api/users` - Listar usuarios
- `POST /api/users` - Crear usuario
- `GET /api/users/:id` - Ver usuario
- `PATCH /api/users/:id` - Actualizar usuario
- `DELETE /api/users/:id` - Eliminar usuario

**Proyectos:**
- `GET /api/projects` - Listar proyectos
- `POST /api/projects` - Crear proyecto
- `GET /api/projects/:id` - Ver proyecto
- `PATCH /api/projects/:id` - Actualizar proyecto
- `DELETE /api/projects/:id` - Eliminar proyecto

**Tareas:**
- `GET /api/tasks` - Listar tareas
- `POST /api/tasks` - Crear tarea
- `GET /api/tasks/:id` - Ver tarea
- `GET /api/tasks/project/:projectId` - Tareas por proyecto
- `PATCH /api/tasks/:id` - Actualizar tarea
- `DELETE /api/tasks/:id` - Eliminar tarea

**Métricas:**
- `GET /api/metrics/dashboard` - Dashboard general
- `GET /api/metrics/productivity` - Productividad
- `GET /api/metrics/projects-status` - Estado de proyectos
- `GET /api/metrics/user-activity` - Actividad de usuarios
- `GET /api/metrics/system-health` - Salud del sistema

---

## 🐛 Solución de Problemas

### Error de conexión a PostgreSQL

```
Error: connect ECONNREFUSED 127.0.0.1:5432
```

**Solución:** Verifica que PostgreSQL esté ejecutándose:
```bash
# Windows
services.msc  # Buscar "postgresql"

# Linux/Mac
sudo service postgresql status
```

### Error: "relation does not exist"

**Solución:** TypeORM creará las tablas automáticamente en modo desarrollo. Solo asegúrate de que la base de datos exista.

### Error: "Module not found"

**Solución:** Reinstala las dependencias:
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## 📦 Estructura de Respuestas

### Usuario (sin password)
```json
{
  "id": "uuid",
  "email": "user@test.com",
  "name": "User Name",
  "role": "user",
  "isActive": true,
  "createdAt": "2025-10-24T...",
  "updatedAt": "2025-10-24T..."
}
```

### Proyecto
```json
{
  "id": "uuid",
  "name": "Proyecto Web",
  "description": "Descripción",
  "status": "in_progress",
  "startDate": "2025-01-01",
  "endDate": "2025-12-31",
  "progress": 45,
  "owner": { "id": "uuid", "name": "..." },
  "tasks": [...]
}
```

### Tarea
```json
{
  "id": "uuid",
  "title": "Implementar API",
  "description": "Descripción",
  "status": "in_progress",
  "priority": "high",
  "dueDate": "2025-11-01",
  "project": { "id": "uuid", "name": "..." },
  "assignedTo": { "id": "uuid", "name": "..." }
}
```

---

## 🎯 Próximos Pasos

1. ✅ Ejecutar `npm install`
2. ✅ Crear base de datos PostgreSQL
3. ✅ Configurar `.env`
4. ✅ Ejecutar `npm run start:dev`
5. ✅ Probar endpoints con Postman o curl
6. 🚀 ¡Desarrollar tu aplicación!

---

**¡Listo para desarrollar!** 🎉
