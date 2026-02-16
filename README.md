# 🏝️ Sistema Tailandia - CMS + Landing Page

Sistema completo de gestión de contenido (CMS) y sitio web público para proyectos de inversión inmobiliaria en Tailandia.

## 🚀 Inicio Rápido

### Opción 1: Script Automático (Recomendado)
```bash
# Doble clic en el archivo:
iniciar-sistema.bat
```

### Opción 2: Manual

**Terminal 1 - CMS:**
```bash
cd cms
npm run dev
```
🔗 Abre: http://localhost:5174

**Terminal 2 - Landing:**
```bash
cd tailandia
npm run dev
```
🔗 Abre: http://localhost:5173

## 🔑 Credenciales de Acceso

**Panel CMS:**
- Usuario: `admin`
- Contraseña: `123`

## 📁 Estructura del Proyecto

```
tailandi2/
├── cms/                    # Panel de administración (Puerto 5174)
│   ├── src/
│   │   ├── pages/         # Páginas del CMS
│   │   ├── components/    # Componentes reutilizables
│   │   └── lib/          # Utilidades y cliente Supabase
│   └── vite.config.ts
│
├── tailandia/             # Sitio web público (Puerto 5173)
│   ├── src/
│   │   ├── pages/        # Páginas públicas
│   │   ├── components/   # Componentes reutilizables
│   │   └── lib/         # Utilidades y cliente Supabase
│   └── vite.config.ts
│
├── GUIA_SISTEMA.md       # Guía completa del sistema
└── iniciar-sistema.bat   # Script para iniciar ambos proyectos
```

## ✨ Características

### 🎯 Panel CMS (Admin)
- ✅ Dashboard con estadísticas en tiempo real
- ✅ Gestión completa de proyectos (CRUD)
- ✅ Gestión de inversiones
- ✅ Bandeja de mensajes de contacto
- ✅ Sistema de notificaciones (toasts)
- ✅ Búsqueda y filtros avanzados
- ✅ Vista previa en sitio web
- ✅ Auto-refresh cada 30 segundos

### 🌐 Sitio Web Público
- ✅ Página de inicio con hero section
- ✅ Listado de proyectos con datos reales
- ✅ Página de detalles de cada proyecto
- ✅ Oportunidades de inversión
- ✅ Formulario de contacto funcional
- ✅ Rutas en español y polaco
- ✅ Diseño responsive y moderno

## 🗄️ Base de Datos

**Supabase PostgreSQL** con 3 tablas principales:
- `projects` - Proyectos inmobiliarios
- `investments` - Oportunidades de inversión
- `contact_messages` - Mensajes de contacto

## 🔗 Navegación entre Sistemas

### Desde el CMS → Landing
- Botón "Ver en sitio web" 🔗 en cada proyecto
- Link "Ver Sitio Web" en el sidebar
- Se abre directamente la página del proyecto

### Desde Landing → CMS
- Formulario de contacto guarda en base de datos
- Los mensajes aparecen automáticamente en el CMS
- Badge de notificación en tiempo real

## 🛠️ Tecnologías

### Frontend
- ⚛️ React 18
- 🎨 Tailwind CSS
- 🔷 TypeScript
- 🔀 React Router DOM
- 🚀 Vite

### Backend
- 🗄️ Supabase (PostgreSQL)
- 🔒 Row Level Security (RLS)
- 🔄 Real-time subscriptions

### Librerías
- 🎯 Lucide React (iconos)
- 🔔 Sonner/Custom Toast (notificaciones)
- 📊 Zustand (estado global)

## 📖 Documentación Completa

Para una guía detallada del sistema, consulta:
- **[GUIA_SISTEMA.md](GUIA_SISTEMA.md)** - Manual completo con ejemplos y solución de problemas

## 🔄 Flujo de Trabajo Típico

1. **Admin crea un proyecto en el CMS**
   - Completa formulario con detalles
   - Guarda y recibe confirmación (toast verde)

2. **Proyecto aparece automáticamente en la landing**
   - Visible en `/projects`
   - Auto-refresh cada 30 segundos

3. **Usuario visita la landing**
   - Ve listado de proyectos
   - Clic en "Ver Detalles"
   - Navega a `/projects/{id}`

4. **Usuario llena formulario de contacto**
   - Envía consulta sobre proyecto
   - Mensaje guardado en base de datos

5. **Admin recibe notificación**
   - Badge rojo en sidebar y header
   - Ve mensaje en sección "Mensajes"
   - Marca como leído/respondido

## 📊 Estado del Proyecto

### ✅ Completado
- [x] CMS funcional con CRUD completo
- [x] Landing conectada a datos reales
- [x] Sistema de notificaciones
- [x] Auto-refresh y sincronización
- [x] Navegación bidireccional
- [x] Dashboard con estadísticas
- [x] Búsqueda y filtros
- [x] Vista previa desde CMS
- [x] Formulario de contacto funcional

### 🎯 Mejoras Futuras
- [ ] Upload de imágenes a Supabase Storage
- [ ] Autenticación multi-usuario
- [ ] Notificaciones por email
- [ ] Dashboard con gráficos
- [ ] Exportación de datos (PDF/CSV)
- [ ] Editor de texto enriquecido

## 🐛 Solución de Problemas

### Los puertos están ocupados
```bash
# Cambiar puerto en vite.config.ts
server: { port: 5175 }
```

### No se ven los cambios
- Espera 30 segundos (auto-refresh)
- O presiona F5 para recargar

### Error de conexión a Supabase
- Verifica credenciales en `src/lib/supabaseClient.ts`
- Revisa que las tablas existan en Supabase
- Verifica políticas RLS

## 📞 Soporte

Para más información, consulta:
1. [GUIA_SISTEMA.md](GUIA_SISTEMA.md) - Guía completa
2. Consola del navegador (F12) - Ver errores
3. Logs de Supabase - Dashboard de Supabase

## 📝 Licencia

Proyecto privado de inversiones inmobiliarias en Tailandia.

---

**Última actualización**: Sistema completamente funcional ✅

🏝️ **Tailandia Investments** - Gestión profesional de proyectos inmobiliarios
