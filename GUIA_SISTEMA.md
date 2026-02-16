# 🚀 Guía Completa del Sistema CMS + Landing Tailandia

## 📁 Estructura del Proyecto

```
tailandi2/
├── cms/                    # Panel de administración (Puerto 5174)
│   └── src/
│       ├── pages/
│       │   ├── Dashboard.tsx      # Panel principal con estadísticas
│       │   ├── Projects.tsx       # Gestión de proyectos
│       │   ├── Investments.tsx    # Gestión de inversiones
│       │   └── Messages.tsx       # Gestión de mensajes
│       └── components/
│           ├── Header.tsx         # Cabecera con notificaciones
│           ├── Sidebar.tsx        # Menú lateral
│           ├── Toast.tsx          # Sistema de notificaciones
│           └── ProjectModal.tsx   # Modal para crear/editar
│
└── tailandia/              # Sitio web público (Puerto 5173)
    └── src/
        ├── pages/
        │   ├── Home.tsx           # Página de inicio
        │   ├── Projects.tsx       # Lista de proyectos
        │   ├── ProjectDetail.tsx  # Detalles del proyecto
        │   ├── Investments.tsx    # Oportunidades de inversión
        │   └── Contact.tsx        # Formulario de contacto
        └── lib/
            └── supabaseClient.ts  # Cliente Supabase compartido
```

## 🔐 Acceso al Sistema

### Panel CMS (Administración)
- **URL**: http://localhost:5174
- **Usuario**: admin
- **Contraseña**: 123
- **Puerto**: 5174

### Sitio Web Público
- **URL**: http://localhost:5173
- **Puerto**: 5173

## 🗄️ Base de Datos Supabase

### Tablas

#### 1. `projects` - Proyectos
```sql
- id (uuid, primary key)
- title (text)
- description (text)
- image (text)
- status (enum: 'active', 'completed', 'pending')
- budget (numeric)
- start_date (date)
- end_date (date)
- category (text)
- created_at (timestamp)
- updated_at (timestamp)
```

#### 2. `investments` - Inversiones
```sql
- id (uuid, primary key)
- title (text)
- description (text)
- amount (numeric)
- return_rate (numeric)
- duration (text)
- risk_level (enum: 'low', 'medium', 'high')
- status (enum: 'open', 'closed', 'pending')
- min_investment (numeric)
- image (text)
- created_at (timestamp)
- updated_at (timestamp)
```

#### 3. `contact_messages` - Mensajes de Contacto
```sql
- id (uuid, primary key)
- name (text)
- email (text)
- phone (text)
- message (text)
- status (enum: 'unread', 'read', 'replied')
- created_at (timestamp)
- updated_at (timestamp)
```

## ✨ Características Principales

### 🎯 Panel CMS

#### Dashboard
- ✅ **Estadísticas en tiempo real**: Total de proyectos, inversiones, presupuesto, mensajes
- ✅ **Actividad reciente**: Últimas acciones (proyectos, inversiones, mensajes)
- ✅ **Accesos rápidos**: Enlaces directos a secciones principales
- ✅ **Lista de tareas**: Estado de proyectos activos, inversiones abiertas, mensajes sin leer

#### Gestión de Proyectos
- ✅ **CRUD completo**: Crear, leer, actualizar, eliminar proyectos
- ✅ **Vista previa**: Botón "Ver en sitio web" que abre el proyecto en la landing
- ✅ **Búsqueda**: Filtrar proyectos por título o descripción
- ✅ **Filtros**: Por estado (activo, completado, pendiente)
- ✅ **Estados con colores**: Verde (activo), Azul (completado), Amarillo (pendiente)
- ✅ **Notificaciones toast**: Confirmación de acciones (crear, editar, eliminar)

#### Gestión de Inversiones
- ✅ **CRUD completo**: Gestión total de oportunidades de inversión
- ✅ **Vista previa**: Link directo a la página de inversiones
- ✅ **Filtros**: Por estado y nivel de riesgo
- ✅ **Badges visuales**: Indicadores de estado y riesgo
- ✅ **Formato de moneda**: Visualización clara de montos

#### Gestión de Mensajes
- ✅ **Vista de mensajes**: Todos los formularios de contacto recibidos
- ✅ **Estados**: Sin leer, leído, respondido
- ✅ **Marcar como respondido**: Actualizar estado de mensajes
- ✅ **Eliminar mensajes**: Con confirmación
- ✅ **Búsqueda**: Por nombre, email o contenido
- ✅ **Badge de notificaciones**: Contador en sidebar y header

### 🌐 Sitio Web Público

#### Página de Proyectos
- ✅ **Datos reales**: Muestra proyectos desde Supabase
- ✅ **Auto-refresh**: Actualización automática cada 30 segundos
- ✅ **Diseño alternado**: Layout atractivo con imágenes grandes
- ✅ **Filtros por categoría**: Residencial, comercial, turístico, etc.
- ✅ **Link a detalles**: Cada proyecto enlaza a su página individual

#### Página de Detalles del Proyecto
- ✅ **Información completa**: Título, descripción, imágenes, presupuesto
- ✅ **Estados visuales**: Badges de estado con colores
- ✅ **Fechas formateadas**: Inicio y fin del proyecto
- ✅ **Estadísticas**: Grid con información relevante
- ✅ **Formulario de contacto**: Sección para consultas
- ✅ **Navegación**: Botón para volver a proyectos

#### Página de Inversiones
- ✅ **Oportunidades activas**: Solo inversiones con status='open'
- ✅ **Tarjetas informativas**: ROI, duración, inversión mínima
- ✅ **Niveles de riesgo**: Visual con colores (bajo, medio, alto)
- ✅ **Auto-refresh**: Datos actualizados en tiempo real

#### Formulario de Contacto
- ✅ **Validación**: Campos requeridos
- ✅ **Guardado en DB**: Se almacena en contact_messages
- ✅ **Notificación**: Toast de confirmación al enviar
- ✅ **Estado inicial**: Se marca como 'unread' automáticamente

## 🔄 Flujo de Trabajo

### 1️⃣ Crear un Nuevo Proyecto

1. Acceder al CMS: http://localhost:5174
2. Ir a "Proyectos" en el sidebar
3. Clic en "Nuevo Proyecto"
4. Llenar el formulario:
   - Título del proyecto
   - Descripción
   - URL de imagen
   - Estado (activo/completado/pendiente)
   - Presupuesto (en euros)
   - Fecha de inicio
   - Fecha de fin (opcional)
   - Categoría
5. Clic en "Guardar"
6. ✅ Aparece notificación de éxito
7. El proyecto aparece automáticamente en el sitio web

### 2️⃣ Ver Proyecto en el Sitio Web

**Opción A: Desde el CMS**
1. En la lista de proyectos del CMS
2. Clic en el ícono 🔗 "Ver en sitio web"
3. Se abre una nueva pestaña con: `http://localhost:5173/projects/{id}`

**Opción B: Desde el Sitio Web**
1. Ir a http://localhost:5173/projects
2. Navegar por los proyectos
3. Clic en "Ver Detalles" en cualquier proyecto
4. Se abre la página de detalles con toda la información

### 3️⃣ Gestionar Mensajes de Contacto

1. Usuario llena formulario en http://localhost:5173/contact
2. El mensaje se guarda en Supabase con status='unread'
3. En el CMS aparece notificación (badge rojo) en:
   - Sidebar junto a "Mensajes"
   - Header (campana de notificaciones)
4. Admin accede a "Mensajes"
5. Lee el mensaje y marca como "Respondido"
6. El badge se actualiza automáticamente

## 🚀 Comandos para Iniciar

### Iniciar CMS (Terminal 1)
```bash
cd c:\Users\Nadie\tailandi2\cms
npm run dev
```
🟢 Se abre en: http://localhost:5174

### Iniciar Landing (Terminal 2)
```bash
cd c:\Users\Nadie\tailandi2\tailandia
npm run dev
```
🟢 Se abre en: http://localhost:5173

## 🔗 Rutas Disponibles

### CMS (Puerto 5174)
- `/` - Dashboard
- `/projects` - Gestión de proyectos
- `/investments` - Gestión de inversiones
- `/messages` - Gestión de mensajes
- `/login` - Página de login

### Landing (Puerto 5173)
- `/` - Inicio
- `/projects` o `/projekty` - Lista de proyectos
- `/projects/:id` o `/projekty/:id` - Detalles de proyecto
- `/investments` o `/inwestycje-w-tajlandii` - Inversiones
- `/contact` o `/kontakt` - Contacto

## 📊 Sincronización en Tiempo Real

### Auto-refresh (cada 30 segundos)
- ✅ Contador de mensajes sin leer (Header y Sidebar CMS)
- ✅ Lista de proyectos en landing
- ✅ Lista de inversiones en landing
- ✅ Estadísticas del Dashboard

### Actualización Manual
- Crear/editar/eliminar en CMS → Cambios visibles inmediatamente
- En la landing → Esperar 30s o recargar página (F5)

## 🎨 Sistema de Notificaciones

### Tipos de Toast
- **Éxito** (Verde): Operaciones completadas exitosamente
- **Error** (Rojo): Errores o problemas
- **Info** (Azul): Información general

### Dónde aparecen
- Crear proyecto/inversión → Toast verde "Creado exitosamente"
- Editar → Toast verde "Actualizado exitosamente"
- Eliminar → Toast verde "Eliminado exitosamente"
- Error → Toast rojo con mensaje de error específico

## 🔧 Configuración de Supabase

### Variables de Entorno
Ambos proyectos comparten el mismo cliente de Supabase:

**Archivo**: `src/lib/supabaseClient.ts`
```typescript
const supabaseUrl = 'TU_SUPABASE_URL'
const supabaseKey = 'TU_SUPABASE_ANON_KEY'
```

### Políticas RLS (Row Level Security)
Ambas tablas tienen políticas públicas habilitadas:
- ✅ SELECT: Permitido para todos
- ✅ INSERT: Permitido para todos
- ✅ UPDATE: Permitido para todos
- ✅ DELETE: Permitido para todos

## 🐛 Solución de Problemas

### Problema: No se ven los cambios en la landing
**Solución**: 
- Esperar 30 segundos (auto-refresh)
- O presionar F5 para recargar

### Problema: No se puede eliminar un proyecto
**Solución**:
1. Verificar consola del navegador (F12)
2. Verificar políticas RLS en Supabase
3. Revisar que el ID del proyecto sea correcto

### Problema: Los puertos están ocupados
**Solución**:
```bash
# Windows - Matar proceso en puerto 5174
netstat -ano | findstr :5174
taskkill /PID [número_proceso] /F

# O cambiar puerto en vite.config.ts
server: { port: 5175 }
```

### Problema: Error de conexión a Supabase
**Solución**:
1. Verificar credenciales en `supabaseClient.ts`
2. Revisar que las tablas existan en Supabase
3. Verificar políticas RLS

## 📈 Mejoras Futuras Sugeridas

1. **Upload de Imágenes**
   - Implementar Supabase Storage
   - Subir imágenes directamente desde el CMS

2. **Autenticación Real**
   - Usar Supabase Auth
   - Múltiples usuarios admin

3. **Email Notifications**
   - Enviar email cuando llega un mensaje
   - Resumen diario de actividad

4. **Analytics**
   - Gráficos de rendimiento
   - Estadísticas de visitas

5. **Exportación de Datos**
   - Exportar proyectos a PDF
   - Exportar mensajes a CSV

6. **Editor Rich Text**
   - Editor wysiwyg para descripciones
   - Formato de texto mejorado

## 🎯 Estado Actual del Sistema

### ✅ Completado
- CMS funcional con CRUD completo
- Landing conectada a datos reales
- Sistema de notificaciones
- Auto-refresh
- Navegación entre sistemas
- Dashboard con estadísticas
- Búsqueda y filtros
- Vista previa desde CMS

### 🔄 En Progreso
- Ninguno (sistema completo y funcional)

### ⏳ Pendiente
- Upload de imágenes
- Autenticación avanzada
- Email notifications
- Analytics
- Exportación de datos

## 📞 Soporte

Para problemas o preguntas:
1. Revisar esta guía
2. Verificar consola del navegador (F12)
3. Revisar logs de Supabase
4. Verificar que ambos servidores estén corriendo

---

**Última actualización**: Sistema completamente funcional con navegación bidireccional entre CMS y Landing ✅
