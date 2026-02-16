# Tailandia & CMS - Integración con Supabase

## 📋 Pasos de Configuración

### 1. Ejecutar el Schema SQL en Supabase

Ve a tu proyecto de Supabase: https://gzjnbqyjjoyhpzeykktk.supabase.co

1. Abre el **SQL Editor** en el dashboard de Supabase
2. Copia y pega el contenido del archivo `supabase-schema.sql`
3. Ejecuta el script para crear las tablas y políticas RLS

### 2. Crear Usuario Admin

Para acceder al CMS, necesitas crear un usuario en Supabase Auth:

1. Ve a **Authentication** > **Users** en tu dashboard de Supabase
2. Click en **Add User**
3. Crea un usuario con:
   - Email: `admin@tailandia.com`
   - Password: `admin123` (o la que prefieras)

### 3. Instalar Dependencias

```bash
# En el proyecto CMS
cd cms
npm install

# En el proyecto Tailandia (frontend público)
cd ../tailandia
npm install
```

### 4. Ejecutar los Proyectos

```bash
# Terminal 1 - CMS (Panel Admin)
cd cms
npm run dev
# http://localhost:5174

# Terminal 2 - Tailandia (Sitio Público)
cd tailandia
npm run dev
# http://localhost:5173
```

## 🔑 Credenciales

**Base de Datos:**
- URL: `https://gzjnbqyjjoyhpzeykktk.supabase.co`
- Anon Key: Configurada en `.env`

**Panel CMS:**
- Email: `admin@tailandia.com`
- Password: El que configuraste en Supabase Auth

## 📊 Estructura de Base de Datos

### Tablas Creadas:
- `projects` - Proyectos de construcción
- `investments` - Oportunidades de inversión
- `contact_messages` - Mensajes de contacto

### Características:
- ✅ Row Level Security (RLS) habilitado
- ✅ Público puede leer proyectos e inversiones
- ✅ Solo usuarios autenticados pueden modificar contenido
- ✅ Cualquiera puede enviar mensajes de contacto
- ✅ Solo admins pueden ver mensajes

## 🚀 Funcionalidades Implementadas

### CMS (Panel Admin)
- ✅ Autenticación con Supabase Auth
- ✅ CRUD de Proyectos (lectura y eliminación funcional)
- ✅ CRUD de Inversiones (lectura y eliminación funcional)
- ✅ Gestión de Mensajes (lectura, marcar como respondido, eliminación)
- ✅ Dashboard con estadísticas

### Sitio Público (Tailandia)
- ✅ Cliente Supabase configurado
- ⏳ Pendiente: Conectar páginas para leer datos de Supabase

## 🔄 Próximos Pasos

1. Conectar el sitio público (tailandia) para leer proyectos e inversiones desde Supabase
2. Implementar formularios de creación/edición en el CMS
3. Conectar el formulario de contacto del sitio público a Supabase
