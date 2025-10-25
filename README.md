# AdminFlow Dashboard API

Panel de administración completo para gestión de proyectos, tareas, usuarios y métricas construido con NestJS, PostgreSQL y TypeORM.

## 🚀 Características

- ✅ **Autenticación JWT** - Registro y login con tokens seguros
- 👥 **Gestión de Usuarios** - CRUD completo con roles (admin/manager/user)
- 📊 **Gestión de Proyectos** - Control de proyectos con estados y progreso
- ✔️ **Gestión de Tareas** - Tareas con prioridades y asignación a usuarios
- 📈 **Métricas y Estadísticas** - Dashboard con métricas en tiempo real
- 🔒 **Seguridad** - Passwords hasheados con bcrypt, endpoints protegidos
- ✨ **Validación** - DTOs con class-validator para validación de datos
- 🗄️ **TypeORM** - ORM robusto con relaciones y migraciones

## 🛠️ Tecnologías

- **NestJS** v10.3.0 - Framework Node.js progresivo
- **PostgreSQL** - Base de datos relacional
- **TypeORM** v0.3.19 - ORM para TypeScript
- **JWT** - Autenticación basada en tokens
- **bcrypt** - Hash de contraseñas
- **class-validator** - Validación de DTOs
- **Passport** - Estrategias de autenticación

## 📋 Prerequisitos

- Node.js (v18 o superior)
- PostgreSQL (v12 o superior)
- npm o yarn

## 🔧 Instalación

### 1. Clonar el repositorio o navegar al proyecto

```bash
cd "C:\Users\randy\Desktop\Unicaribe\Diseño Y Construcción De Interfaces\AdminFlow"
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Copia el archivo `.env.example` a `.env` y configura las variables:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=tu_contraseña
DB_DATABASE=adminflow_db

# JWT Configuration
JWT_SECRET=tu-clave-secreta-muy-segura
JWT_EXPIRATION=24h

# Application Configuration
PORT=3000
NODE_ENV=development
```

### 4. Crear la base de datos

Conecta a PostgreSQL y crea la base de datos:

```sql
CREATE DATABASE adminflow_db;
```

### 5. Ejecutar la aplicación

```bash
# Modo desarrollo
npm run start:dev

# Modo producción
npm run build
npm run start:prod
```

La API estará disponible en: `http://localhost:3000/api`

## 📚 Estructura del Proyecto

```
src/
├── auth/                    # Módulo de autenticación
│   ├── dto/                # DTOs para registro y login
│   ├── guards/             # JWT Auth Guard
│   ├── strategies/         # JWT Strategy
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   └── auth.module.ts
│
├── users/                   # Módulo de usuarios
│   ├── dto/                # DTOs para crear y actualizar
│   ├── entities/           # User Entity
│   ├── enums/              # UserRole Enum
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
│
├── projects/                # Módulo de proyectos
│   ├── dto/
│   ├── entities/           # Project Entity
│   ├── enums/              # ProjectStatus Enum
│   ├── projects.controller.ts
│   ├── projects.service.ts
│   └── projects.module.ts
│
├── tasks/                   # Módulo de tareas
│   ├── dto/
│   ├── entities/           # Task Entity
│   ├── enums/              # TaskStatus, TaskPriority Enums
│   ├── tasks.controller.ts
│   ├── tasks.service.ts
│   └── tasks.module.ts
│
├── metrics/                 # Módulo de métricas
│   ├── metrics.controller.ts
│   ├── metrics.service.ts
│   └── metrics.module.ts
│
├── config/                  # Configuraciones
│   └── database.config.ts
│
├── app.module.ts           # Módulo raíz
└── main.ts                 # Punto de entrada
```

## 🔐 Endpoints de la API

### Autenticación (Públicos)

```http
POST /api/auth/register
POST /api/auth/login
```

### Usuarios (Protegidos con JWT)

```http
GET    /api/users
POST   /api/users
GET    /api/users/:id
PATCH  /api/users/:id
DELETE /api/users/:id
```

### Proyectos (Protegidos con JWT)

```http
GET    /api/projects
POST   /api/projects
GET    /api/projects/:id
PATCH  /api/projects/:id
DELETE /api/projects/:id
```

### Tareas (Protegidos con JWT)

```http
GET    /api/tasks
POST   /api/tasks
GET    /api/tasks/:id
GET    /api/tasks/project/:projectId
PATCH  /api/tasks/:id
DELETE /api/tasks/:id
```

### Métricas (Protegidos con JWT)

```http
GET /api/metrics/dashboard           # Métricas generales del dashboard
GET /api/metrics/productivity        # Métricas de productividad
GET /api/metrics/projects-status     # Distribución de estados de proyectos
GET /api/metrics/user-activity       # Actividad de usuarios
GET /api/metrics/system-health       # Salud del sistema
```

## 📝 Ejemplos de Uso

### 1. Registro de Usuario

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@adminflow.com",
    "password": "securepass123",
    "name": "Admin User"
  }'
```

### 2. Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@adminflow.com",
    "password": "securepass123"
  }'
```

### 3. Crear Proyecto (con token)

```bash
curl -X POST http://localhost:3000/api/projects \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN_JWT" \
  -d '{
    "name": "Proyecto Web",
    "description": "Desarrollo de aplicación web",
    "status": "planning",
    "ownerId": "UUID_DEL_USUARIO",
    "progress": 0
  }'
```

### 4. Crear Tarea

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN_JWT" \
  -d '{
    "title": "Diseñar base de datos",
    "description": "Crear diagrama ER",
    "status": "todo",
    "priority": "high",
    "projectId": "UUID_DEL_PROYECTO",
    "assignedToId": "UUID_DEL_USUARIO"
  }'
```

### 5. Obtener Métricas del Dashboard

```bash
curl http://localhost:3000/api/metrics/dashboard \
  -H "Authorization: Bearer TU_TOKEN_JWT"
```

## 🗃️ Modelos de Datos

### User Entity

```typescript
{
  id: UUID
  email: string (unique)
  password: string (hashed)
  name: string
  role: 'admin' | 'manager' | 'user'
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}
```

### Project Entity

```typescript
{
  id: UUID
  name: string
  description: string
  status: 'planning' | 'in_progress' | 'completed' | 'on_hold'
  startDate: Date
  endDate: Date
  progress: number (0-100)
  ownerId: UUID
  createdAt: Date
  updatedAt: Date
}
```

### Task Entity

```typescript
{
  id: UUID
  title: string
  description: string
  status: 'todo' | 'in_progress' | 'review' | 'done'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  dueDate: Date
  projectId: UUID
  assignedToId: UUID
  createdAt: Date
  updatedAt: Date
}
```

## 🔒 Seguridad

- ✅ Passwords hasheados con bcrypt (10 rounds)
- ✅ JWT tokens con expiración configurable
- ✅ Validación de datos con class-validator
- ✅ Protección de endpoints con JwtAuthGuard
- ✅ Password excluido de respuestas JSON
- ✅ CORS habilitado
- ✅ Whitelist en ValidationPipe

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 📦 Scripts Disponibles

```bash
npm run start        # Ejecutar en modo normal
npm run start:dev    # Ejecutar en modo desarrollo (watch)
npm run start:prod   # Ejecutar en modo producción
npm run build        # Compilar el proyecto
npm run lint         # Ejecutar linter
npm run format       # Formatear código con Prettier
```

## 🌟 Características Adicionales

- **Auto-validación**: DTOs con validación automática
- **Relaciones TypeORM**: Carga eager y lazy de relaciones
- **Manejo de Errores**: Excepciones HTTP apropiadas
- **Logging**: Logs de base de datos en desarrollo
- **CORS**: Configurado para desarrollo
- **Global Prefix**: Todas las rutas con prefijo `/api`
- **Transform**: Conversión automática de tipos
- **Sincronización**: Auto-sync de schema en desarrollo

## 📖 Documentación Adicional

- [NestJS Documentation](https://docs.nestjs.com)
- [TypeORM Documentation](https://typeorm.io)
- [PostgreSQL Documentation](https://www.postgresql.org/docs)

## 👨‍💻 Desarrollo

Para contribuir al proyecto:

1. Crear una rama feature: `git checkout -b feature/nueva-funcionalidad`
2. Hacer commits: `git commit -m 'Agregar nueva funcionalidad'`
3. Push a la rama: `git push origin feature/nueva-funcionalidad`
4. Crear Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## 🆘 Soporte

Para reportar bugs o solicitar features, crear un issue en el repositorio del proyecto.

---

**AdminFlow Dashboard** - Gestión eficiente de proyectos y tareas 🚀
