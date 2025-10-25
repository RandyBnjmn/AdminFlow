# ⚡ Opciones para Ejecutar AdminFlow Dashboard

## 🎯 OPCIÓN 1: Con Docker (Recomendado)

### Requisitos
- Docker Desktop instalado y ejecutándose

### Pasos
```bash
# 1. Iniciar Docker Desktop (desde el menú de Windows)

# 2. Levantar PostgreSQL
docker-compose up -d

# 3. Verificar que está corriendo
docker-compose ps

# 4. Ejecutar la aplicación
npm run start:dev
```

---

## 🎯 OPCIÓN 2: Con PostgreSQL Local

### Requisitos
- PostgreSQL instalado localmente (sin Docker)

### Pasos

#### A. Instalar PostgreSQL (si no lo tienes)
- Descargar de: https://www.postgresql.org/download/windows/
- Instalar con las opciones por defecto
- Recordar la contraseña de postgres

#### B. Crear la base de datos
```bash
# Abrir psql (desde el menú de Windows o cmd)
psql -U postgres

# En psql, ejecutar:
CREATE DATABASE adminflow_db;
\q
```

#### C. Configurar .env
Asegurarte que `.env` tenga:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=TU_CONTRASEÑA_POSTGRES
DB_DATABASE=adminflow_db
```

#### D. Ejecutar la aplicación
```bash
npm run start:dev
```

---

## 🎯 OPCIÓN 3: PostgreSQL Online (Rápido para pruebas)

### Usar un servicio en la nube (Gratis)

#### A. Supabase (Recomendado)
1. Ir a: https://supabase.com
2. Crear cuenta gratis
3. Crear nuevo proyecto
4. Copiar las credenciales de conexión
5. Actualizar `.env`:
```env
DB_HOST=db.xxxxxxxxxxxxx.supabase.co
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=tu_password_supabase
DB_DATABASE=postgres
```

#### B. ElephantSQL
1. Ir a: https://www.elephantsql.com
2. Crear cuenta gratis
3. Crear nueva instancia (Tiny Turtle - Free)
4. Copiar URL de conexión
5. Actualizar `.env` con los datos de la URL

#### C. Render
1. Ir a: https://render.com
2. Crear cuenta gratis
3. Crear nuevo PostgreSQL database
4. Copiar credenciales
5. Actualizar `.env`

---

## ✅ Verificar Conexión

Una vez configurado, ejecuta:

```bash
# Iniciar la aplicación
npm run start:dev

# Si ves este mensaje, ¡está funcionando!
# 🚀 AdminFlow API is running on: http://localhost:3000/api
```

---

## 🔧 Solución de Problemas

### Error: Docker no está corriendo
```bash
# Solución: Iniciar Docker Desktop desde el menú de Windows
# Esperar a que el icono de Docker en la barra de tareas esté verde
```

### Error: No puedes conectar a PostgreSQL local
```bash
# Verificar que PostgreSQL está corriendo
# Windows: services.msc > buscar "postgresql" > debe estar "Running"

# O reiniciar el servicio
net stop postgresql-x64-15  # o tu versión
net start postgresql-x64-15
```

### Error: Password authentication failed
```bash
# Verificar que DB_PASSWORD en .env coincide con tu password de postgres
# Si olvidaste la contraseña, puedes resetearla desde pgAdmin
```

---

## 🎬 Inicio Rápido (Recomendado)

### Si tienes Docker Desktop:
```bash
# 1. Abrir Docker Desktop
# 2. Esperar a que inicie completamente
# 3. En la terminal:
docker-compose up -d
npm run start:dev
```

### Si NO tienes Docker:
```bash
# 1. Instalar PostgreSQL: https://www.postgresql.org/download/
# 2. Crear database: psql -U postgres -c "CREATE DATABASE adminflow_db;"
# 3. Actualizar .env con tu contraseña
# 4. Ejecutar:
npm run start:dev
```

### Si quieres probar YA (sin instalar nada):
```bash
# 1. Crear cuenta en Supabase.com (2 minutos)
# 2. Copiar credenciales de conexión
# 3. Actualizar .env
# 4. Ejecutar:
npm run start:dev
```

---

## 📞 Necesitas Ayuda?

Revisa estos archivos:
- `DOCKER_GUIDE.md` - Guía completa de Docker
- `INSTALLATION_GUIDE.md` - Guía de instalación
- `QUICKSTART.md` - Inicio rápido
- `README.md` - Documentación completa

---

**Elige la opción que mejor se adapte a tu situación y ¡comienza a desarrollar!** 🚀
