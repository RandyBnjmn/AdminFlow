# 🐳 Docker Guide - AdminFlow Dashboard

## 🚀 Inicio Rápido con Docker

### 1️⃣ Levantar PostgreSQL con Docker Compose

```bash
# Iniciar PostgreSQL (en segundo plano)
docker-compose up -d

# Ver los logs
docker-compose logs -f postgres

# Verificar que está corriendo
docker-compose ps
```

### 2️⃣ Ejecutar la aplicación NestJS

```bash
# Instalar dependencias (si no lo has hecho)
npm install

# Ejecutar en modo desarrollo
npm run start:dev
```

### 3️⃣ Acceder a los servicios

- **API**: http://localhost:3000/api
- **PostgreSQL**: localhost:5432
- **pgAdmin** (UI): http://localhost:5050
  - Email: `admin@adminflow.com`
  - Password: `admin`

---

## 📋 Comandos Útiles de Docker

```bash
# Iniciar servicios
docker-compose up -d

# Detener servicios
docker-compose down

# Detener y eliminar volúmenes (⚠️ borra datos)
docker-compose down -v

# Ver logs en tiempo real
docker-compose logs -f

# Ver logs solo de postgres
docker-compose logs -f postgres

# Reiniciar servicios
docker-compose restart

# Ver estado de contenedores
docker-compose ps

# Acceder al contenedor de postgres
docker-compose exec postgres psql -U postgres -d adminflow_db
```

---

## 🗄️ Conectar a PostgreSQL

### Desde tu aplicación NestJS
El archivo `.env` ya está configurado:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=adminflow_db
```

### Desde pgAdmin (Interfaz Web)

1. Abrir http://localhost:5050
2. Login con:
   - Email: `admin@adminflow.com`
   - Password: `admin`
3. Agregar servidor:
   - Name: `AdminFlow DB`
   - Host: `postgres` (nombre del servicio)
   - Port: `5432`
   - Database: `adminflow_db`
   - Username: `postgres`
   - Password: `postgres`

### Desde línea de comandos

```bash
# Conectar con psql
docker-compose exec postgres psql -U postgres -d adminflow_db

# Ejecutar comandos SQL
docker-compose exec postgres psql -U postgres -d adminflow_db -c "SELECT * FROM users;"

# Importar script SQL
docker-compose exec -T postgres psql -U postgres -d adminflow_db < database/init.sql
```

---

## 🔧 Troubleshooting

### Puerto 5432 ya en uso

```bash
# Windows: Ver qué está usando el puerto
netstat -ano | findstr :5432

# Detener PostgreSQL local si está corriendo
# O cambiar el puerto en docker-compose.yml:
# ports:
#   - "5433:5432"
# Y actualizar .env:
# DB_PORT=5433
```

### Reiniciar base de datos desde cero

```bash
# Detener y eliminar volúmenes
docker-compose down -v

# Volver a iniciar
docker-compose up -d

# Las tablas se crearán automáticamente cuando ejecutes la app
npm run start:dev
```

### Ver contenido de la base de datos

```bash
# Listar tablas
docker-compose exec postgres psql -U postgres -d adminflow_db -c "\dt"

# Ver usuarios
docker-compose exec postgres psql -U postgres -d adminflow_db -c "SELECT * FROM users;"

# Ver proyectos
docker-compose exec postgres psql -U postgres -d adminflow_db -c "SELECT * FROM projects;"
```

---

## 🎯 Flujo de Trabajo Recomendado

### Desarrollo Local

```bash
# 1. Iniciar PostgreSQL con Docker
docker-compose up -d postgres

# 2. Ejecutar la app localmente
npm run start:dev

# 3. Desarrollar...

# 4. Al terminar, detener Docker
docker-compose down
```

### Con pgAdmin

```bash
# Iniciar todo (PostgreSQL + pgAdmin)
docker-compose up -d

# Acceder a pgAdmin en http://localhost:5050
# Ejecutar la app
npm run start:dev
```

---

## 📦 Estructura de Volúmenes

Los datos se persisten en volúmenes de Docker:

```bash
# Ver volúmenes
docker volume ls | grep adminflow

# Eliminar volúmenes (⚠️ borra todos los datos)
docker volume rm adminflow_postgres_data adminflow_pgadmin_data
```

---

## 🔐 Cambiar Credenciales

Editar `docker-compose.yml`:

```yaml
environment:
  POSTGRES_USER: tu_usuario
  POSTGRES_PASSWORD: tu_password_seguro
  POSTGRES_DB: adminflow_db
```

Y actualizar `.env`:

```env
DB_USERNAME=tu_usuario
DB_PASSWORD=tu_password_seguro
```

---

## ✅ Verificar que todo funciona

```bash
# 1. PostgreSQL está corriendo
docker-compose ps

# 2. Conectar desde línea de comandos
docker-compose exec postgres psql -U postgres -d adminflow_db -c "SELECT version();"

# 3. Ejecutar la app
npm run start:dev

# 4. Probar un endpoint
curl http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@test.com\",\"password\":\"123456\",\"name\":\"Test User\"}"
```

---

## 🎉 ¡Listo!

Tu base de datos PostgreSQL está corriendo en Docker y lista para usar.

**Comandos esenciales:**
```bash
docker-compose up -d      # Iniciar
docker-compose down       # Detener
docker-compose logs -f    # Ver logs
npm run start:dev         # Ejecutar app
```

**URLs:**
- API: http://localhost:3000/api
- pgAdmin: http://localhost:5050
