# 🎯 INSTALACIÓN Y EJECUCIÓN - AdminFlow Dashboard

## 📌 PASO A PASO SIMPLE

### ⚡ Instalación Rápida (5 minutos)

```bash
# 1️⃣ Ir al directorio del proyecto
cd "C:\Users\randy\Desktop\Unicaribe\Diseño Y Construcción De Interfaces\AdminFlow"

# 2️⃣ Instalar dependencias (puede tardar 1-2 minutos)
npm install

# 3️⃣ Crear base de datos en PostgreSQL
# Opción A: Desde psql
psql -U postgres -c "CREATE DATABASE adminflow_db;"

# Opción B: Desde pgAdmin
# - Abrir pgAdmin
# - Click derecho en "Databases" > Create > Database
# - Nombre: adminflow_db
# - Save

# 4️⃣ Verificar/Editar .env (ya está creado)
# Abrir .env y cambiar DB_PASSWORD si es necesario

# 5️⃣ Ejecutar la aplicación
npm run start:dev

# ✅ La API estará en: http://localhost:3000/api
```

---

## 🧪 PRUEBA RÁPIDA (1 minuto)

### Registrar y Probar

```bash
# 1. Registrar usuario
curl -X POST http://localhost:3000/api/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"admin@test.com\",\"password\":\"123456\",\"name\":\"Admin User\"}"

# 2. Login (copiar el token de la respuesta)
curl -X POST http://localhost:3000/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"admin@test.com\",\"password\":\"123456\"}"

# 3. Ver usuarios (usar el token del paso 2)
curl http://localhost:3000/api/users ^
  -H "Authorization: Bearer TU_TOKEN_AQUI"

# 4. Ver métricas
curl http://localhost:3000/api/metrics/dashboard ^
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

---

## 🎨 USAR CON POSTMAN

1. **Importar colección**
   - Abrir Postman
   - Import > File > Seleccionar `AdminFlow.postman_collection.json`

2. **Configurar variables**
   - En la colección, ir a Variables
   - `baseUrl`: ya está configurado como `http://localhost:3000/api`
   - `token`: se llenará automáticamente después del login

3. **Usar endpoints**
   - Auth > Register (crear usuario)
   - Auth > Login (copiar el token y pegarlo en la variable `token`)
   - Usar cualquier otro endpoint

---

## 📊 VERIFICAR QUE TODO FUNCIONA

### ✅ Checklist de Verificación

- [ ] PostgreSQL está corriendo
- [ ] Base de datos `adminflow_db` existe
- [ ] `npm install` completado sin errores
- [ ] `.env` configurado con credenciales correctas
- [ ] `npm run start:dev` ejecutándose sin errores
- [ ] Ves el mensaje: "🚀 AdminFlow API is running on: http://localhost:3000/api"
- [ ] Puedes hacer POST a `/api/auth/register`
- [ ] Puedes hacer POST a `/api/auth/login`
- [ ] Recibes un token JWT válido

---

## 🔧 SOLUCIÓN DE PROBLEMAS COMUNES

### ❌ Error: "Cannot find module '@nestjs/...'"
```bash
# Solución: Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

### ❌ Error: "connect ECONNREFUSED ::1:5432"
```bash
# Solución: PostgreSQL no está corriendo
# Windows: Abrir "services.msc" y buscar "postgresql"
# Iniciar el servicio
```

### ❌ Error: "database adminflow_db does not exist"
```bash
# Solución: Crear la base de datos
psql -U postgres -c "CREATE DATABASE adminflow_db;"
```

### ❌ Error: "password authentication failed"
```bash
# Solución: Actualizar .env con la contraseña correcta
# Editar DB_PASSWORD en .env
```

---

## 🌟 COMANDOS ÚTILES

```bash
# Ver versión de Node
node --version

# Ver versión de npm
npm --version

# Ver versión de PostgreSQL
psql --version

# Limpiar cache de npm
npm cache clean --force

# Ver estructura del proyecto
tree /F

# Compilar proyecto
npm run build

# Ejecutar en modo producción
npm run start:prod

# Ver logs con más detalle
npm run start:dev -- --debug

# Formatear código
npm run format

# Ejecutar linter
npm run lint
```

---

## 📖 ESTRUCTURA DE RESPUESTAS

### Registro Exitoso
```json
{
  "user": {
    "id": "uuid-generado",
    "email": "admin@test.com",
    "name": "Admin User",
    "role": "user",
    "isActive": true,
    "createdAt": "2025-10-24T...",
    "updatedAt": "2025-10-24T..."
  },
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Dashboard Metrics
```json
{
  "totalUsers": 5,
  "totalProjects": 10,
  "totalTasks": 45,
  "completedTasks": 23,
  "taskCompletionRate": 51.11,
  "pendingTasks": 22
}
```

---

## 🎯 PRÓXIMOS PASOS

1. ✅ **Backend completado** - API REST funcional
2. 🎨 **Desarrollar Frontend** - React, Vue, Angular, etc.
3. 📱 **App móvil** - React Native, Flutter
4. 🔐 **Agregar roles y permisos** - Guards personalizados
5. 📧 **Email notifications** - Nodemailer
6. 🔄 **Real-time updates** - WebSockets
7. 📊 **Gráficos avanzados** - Chart.js
8. 🚀 **Deploy** - Heroku, AWS, Digital Ocean

---

## 📞 RECURSOS ADICIONALES

- 📄 **README.md** - Documentación completa
- 🚀 **QUICKSTART.md** - Guía de inicio rápido
- 📊 **PROJECT_SUMMARY.md** - Resumen del proyecto
- 🔌 **AdminFlow.postman_collection.json** - Colección de Postman
- 🗄️ **database/init.sql** - Script de base de datos

---

## ✨ ¡LISTO PARA USAR!

Tu API AdminFlow Dashboard está completamente configurada y lista para usar.

**Comandos esenciales:**
```bash
npm install           # Instalar dependencias (una vez)
npm run start:dev     # Ejecutar en desarrollo
```

**URL de la API:**
```
http://localhost:3000/api
```

**¡Feliz desarrollo!** 🚀

---

*Documentado el 24 de Octubre, 2025*
