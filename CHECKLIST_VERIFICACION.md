# ✅ Lista de Verificación del Sistema

## 🎯 Checklist de Funcionalidades

### 🚀 Inicio del Sistema

- [ ] Ejecutar `iniciar-sistema.bat`
- [ ] CMS abre en puerto 5174
- [ ] Landing abre en puerto 5173
- [ ] Ambos servidores corren sin errores

### 🔐 Autenticación CMS

- [ ] Abrir http://localhost:5174
- [ ] Login con usuario: `admin`, contraseña: `123`
- [ ] Redirección exitosa al Dashboard
- [ ] Sidebar visible con todas las secciones

### 📊 Dashboard

- [ ] **Estadísticas visibles:**
  - [ ] Total de Proyectos
  - [ ] Total de Inversiones
  - [ ] Presupuesto Total
  - [ ] Mensajes Sin Leer
  
- [ ] **Sección Actividad Reciente:**
  - [ ] Muestra últimas 5 acciones
  - [ ] Formato de tiempo correcto (hace X minutos/horas)
  - [ ] Íconos según tipo (proyecto/inversión/mensaje)

- [ ] **Accesos Rápidos:**
  - [ ] Tarjeta "Proyectos" con contador
  - [ ] Tarjeta "Inversiones" con contador
  - [ ] Tarjeta "Mensajes" con contador
  - [ ] Links funcionan correctamente

- [ ] **Lista de Tareas:**
  - [ ] Muestra proyectos activos
  - [ ] Muestra inversiones abiertas
  - [ ] Muestra mensajes sin leer

### 🏗️ Gestión de Proyectos (CMS)

#### Crear Proyecto
- [ ] Clic en "Nuevo Proyecto"
- [ ] Modal se abre correctamente
- [ ] Campos del formulario:
  - [ ] Título (requerido)
  - [ ] Descripción (requerido)
  - [ ] Imagen URL (requerido)
  - [ ] Estado (selector: activo/completado/pendiente)
  - [ ] Presupuesto (número)
  - [ ] Fecha Inicio (date picker)
  - [ ] Fecha Fin (date picker)
  - [ ] Categoría (requerido)
- [ ] Botón "Guardar" funciona
- [ ] Toast verde: "Proyecto creado exitosamente"
- [ ] Proyecto aparece en la tabla
- [ ] Modal se cierra

#### Editar Proyecto
- [ ] Clic en ícono ✏️ "Editar"
- [ ] Modal se abre con datos pre-cargados
- [ ] Modificar algún campo
- [ ] Guardar cambios
- [ ] Toast verde: "Proyecto actualizado exitosamente"
- [ ] Cambios reflejados en la tabla

#### Eliminar Proyecto
- [ ] Clic en ícono 🗑️ "Eliminar"
- [ ] Aparece diálogo de confirmación
- [ ] Confirmar eliminación
- [ ] Toast verde: "Proyecto eliminado exitosamente"
- [ ] Proyecto desaparece de la tabla

#### Vista Previa en Web
- [ ] Clic en ícono 🔗 "Ver en sitio web"
- [ ] Se abre nueva pestaña
- [ ] URL correcta: `http://localhost:5173/projects/{id}`
- [ ] Muestra página de detalles del proyecto
- [ ] Datos coinciden con el CMS

#### Búsqueda y Filtros
- [ ] Campo de búsqueda funciona
- [ ] Filtrar por "Activo" muestra solo activos
- [ ] Filtrar por "Completado" muestra solo completados
- [ ] Filtrar por "Pendiente" muestra solo pendientes
- [ ] "Todos" muestra todos los proyectos

### 💰 Gestión de Inversiones (CMS)

#### Crear Inversión
- [ ] Clic en "Nueva Inversión"
- [ ] Modal se abre
- [ ] Campos del formulario:
  - [ ] Título
  - [ ] Descripción
  - [ ] Monto
  - [ ] Tasa de Retorno (%)
  - [ ] Duración
  - [ ] Nivel de Riesgo (bajo/medio/alto)
  - [ ] Estado (abierto/cerrado/pendiente)
  - [ ] Inversión Mínima
  - [ ] Imagen URL
- [ ] Guardar funciona
- [ ] Toast de confirmación
- [ ] Inversión en la tabla

#### Editar y Eliminar
- [ ] Editar funciona igual que proyectos
- [ ] Eliminar funciona con confirmación
- [ ] Toasts aparecen correctamente

#### Vista Previa
- [ ] Clic en "Ver" abre página de inversiones
- [ ] Muestra inversión en la landing

#### Filtros
- [ ] Filtrar por estado funciona
- [ ] Filtrar por nivel de riesgo funciona
- [ ] Búsqueda funciona

### 💬 Gestión de Mensajes (CMS)

#### Ver Mensajes
- [ ] Lista de mensajes visible
- [ ] Campos mostrados:
  - [ ] Nombre del contacto
  - [ ] Email
  - [ ] Teléfono
  - [ ] Mensaje
  - [ ] Estado (badge de color)
  - [ ] Fecha
- [ ] Orden cronológico correcto

#### Filtros
- [ ] "Todos" muestra todos los mensajes
- [ ] "Sin Leer" muestra solo status='unread'
- [ ] "Respondidos" muestra solo status='replied'

#### Marcar como Respondido
- [ ] Clic en "Marcar Respondido"
- [ ] Badge cambia a "Respondido" (morado)
- [ ] Toast de confirmación
- [ ] Contador de no leídos se actualiza

#### Eliminar Mensaje
- [ ] Clic en "Eliminar"
- [ ] Confirmación aparece
- [ ] Mensaje se elimina
- [ ] Toast de confirmación

#### Búsqueda
- [ ] Buscar por nombre funciona
- [ ] Buscar por email funciona
- [ ] Buscar por contenido funciona

### 🌐 Sitio Web Público (Landing)

#### Página de Inicio
- [ ] Hero section visible
- [ ] Navegación funciona
- [ ] Footer visible
- [ ] Links a otras páginas funcionan

#### Página de Proyectos (/projects)
- [ ] Lista de proyectos cargada
- [ ] Datos desde Supabase (verificar en consola)
- [ ] Imágenes se muestran
- [ ] Información correcta:
  - [ ] Título
  - [ ] Descripción
  - [ ] Categoría
  - [ ] Estado (badge de color)
  - [ ] Presupuesto (formato €X.XM)
  - [ ] Fecha de inicio
- [ ] Diseño alternado (izq-der-izq)
- [ ] Hover efectos funcionan

#### Filtros en Projects
- [ ] Botones de categoría visibles
- [ ] "Todos" muestra todos
- [ ] Filtrar por categoría funciona
- [ ] Animaciones suaves

#### Página de Detalles (/projects/:id)
- [ ] Carga correctamente desde URL
- [ ] Hero con imagen grande
- [ ] Badge de estado correcto
- [ ] Información detallada:
  - [ ] Título
  - [ ] Descripción completa
  - [ ] Presupuesto
  - [ ] Fechas (inicio y fin)
  - [ ] Categoría
- [ ] Grid de estadísticas visible
- [ ] Botón "Volver" funciona
- [ ] Formulario de contacto visible

#### Página de Inversiones (/investments)
- [ ] Lista de inversiones cargada
- [ ] Solo muestra status='open'
- [ ] Información en tarjetas:
  - [ ] Título
  - [ ] Descripción
  - [ ] ROI (retorno)
  - [ ] Duración
  - [ ] Inversión mínima
  - [ ] Nivel de riesgo (badge)
- [ ] Hover efectos funcionan

#### Página de Contacto (/contact)
- [ ] Formulario visible
- [ ] Campos:
  - [ ] Nombre (requerido)
  - [ ] Email (requerido)
  - [ ] Teléfono
  - [ ] Mensaje (requerido)
- [ ] Botón "Enviar" funciona
- [ ] Toast de confirmación aparece
- [ ] Formulario se limpia

### 🔄 Sincronización en Tiempo Real

#### Auto-refresh
- [ ] Esperar 30 segundos en landing
- [ ] Datos se actualizan automáticamente
- [ ] No hay recargas de página

#### Contador de Mensajes
- [ ] Badge en sidebar del CMS
- [ ] Badge en header (campana)
- [ ] Número correcto de mensajes sin leer
- [ ] Se actualiza automáticamente

#### Cambios CMS → Landing
- [ ] Crear proyecto en CMS
- [ ] Esperar 30s o recargar landing
- [ ] Proyecto aparece en /projects
- [ ] Editar proyecto en CMS
- [ ] Cambios visibles en landing
- [ ] Eliminar proyecto en CMS
- [ ] Desaparece de landing

### 🔗 Navegación entre Sistemas

#### CMS → Landing
- [ ] Link "Ver Sitio Web" en sidebar
- [ ] Abre landing en nueva pestaña
- [ ] Botón "Ver Sitio Web" en header
- [ ] Botón 🔗 en cada proyecto
- [ ] URL correcta en cada caso

#### Landing → CMS (indirecto)
- [ ] Formulario de contacto
- [ ] Mensaje aparece en CMS
- [ ] Estado "Sin Leer"
- [ ] Badge de notificación

### 🎨 UI/UX

#### Header CMS
- [ ] Título visible
- [ ] Indicador de conexión (Wifi)
- [ ] Verde cuando conectado
- [ ] Rojo cuando desconectado
- [ ] Botón "Ver Sitio Web"
- [ ] Notificaciones (campana con badge)
- [ ] Botón de configuración
- [ ] Avatar de usuario

#### Sidebar CMS
- [ ] Logo/título del CMS
- [ ] Menú de navegación
- [ ] Íconos correctos
- [ ] Estado activo resaltado
- [ ] Badge en "Mensajes"
- [ ] Link "Ver Sitio Web"

#### Toasts (Notificaciones)
- [ ] Aparecen en top-right
- [ ] Color verde para éxito
- [ ] Color rojo para error
- [ ] Se auto-cierran después de 5s
- [ ] Se pueden cerrar manualmente (X)
- [ ] Texto claro y descriptivo

#### Loading States
- [ ] Spinner mientras carga proyectos
- [ ] Spinner mientras carga inversiones
- [ ] Spinner en page detail
- [ ] Mensaje "No hay datos" cuando vacío

### 🔧 Rutas Alternativas

#### Español/Polaco
- [ ] `/projects` funciona
- [ ] `/projekty` funciona (misma página)
- [ ] `/projects/:id` funciona
- [ ] `/projekty/:id` funciona
- [ ] `/investments` funciona
- [ ] `/inwestycje-w-tajlandii` funciona
- [ ] `/contact` funciona
- [ ] `/kontakt` funciona

### 🐛 Manejo de Errores

#### Proyecto No Encontrado
- [ ] Ir a URL con ID inexistente
- [ ] Ejemplo: `/projects/12345678-fake-id`
- [ ] Muestra mensaje "Proyecto no encontrado"
- [ ] Link "Volver a proyectos" funciona

#### Error de Conexión
- [ ] Desconectar internet o apagar Supabase
- [ ] Verificar indicador rojo en header
- [ ] Toasts de error aparecen
- [ ] Consola muestra errores claros

### 📱 Responsive Design

#### Desktop (1920px)
- [ ] Layout de 2-3 columnas funciona
- [ ] Sidebar visible
- [ ] Espaciado correcto
- [ ] Imágenes se ven bien

#### Tablet (768px)
- [ ] Sidebar colapsado o adaptado
- [ ] Grids se ajustan
- [ ] Botones accesibles
- [ ] Texto legible

#### Mobile (375px)
- [ ] Todo apilado verticalmente
- [ ] Hamburger menu (si aplica)
- [ ] Formularios usables
- [ ] Imágenes responsive

### 🔒 Seguridad

#### Supabase RLS
- [ ] Políticas de RLS habilitadas
- [ ] SELECT público funciona
- [ ] INSERT público funciona
- [ ] UPDATE público funciona
- [ ] DELETE público funciona

#### Validación de Formularios
- [ ] Campos requeridos validados
- [ ] Email con formato correcto
- [ ] Números solo permiten dígitos
- [ ] Fechas en formato correcto

### 📊 Rendimiento

#### Tiempos de Carga
- [ ] CMS carga en < 2s
- [ ] Landing carga en < 2s
- [ ] Proyectos cargan en < 1s
- [ ] Imágenes optimizadas

#### Optimizaciones
- [ ] Auto-refresh solo cada 30s
- [ ] No re-renders innecesarios
- [ ] Lazy loading de imágenes
- [ ] Debounce en búsquedas

## ✅ Resumen Final

### Funcionalidades Core
- [ ] ✅ CMS completo con CRUD
- [ ] ✅ Landing con datos reales
- [ ] ✅ Sincronización CMS ↔ Landing
- [ ] ✅ Notificaciones en tiempo real
- [ ] ✅ Formulario de contacto funcional
- [ ] ✅ Dashboard con estadísticas
- [ ] ✅ Búsqueda y filtros
- [ ] ✅ Vista previa desde CMS

### Experiencia de Usuario
- [ ] ✅ UI moderna y profesional
- [ ] ✅ Feedback visual (toasts)
- [ ] ✅ Loading states
- [ ] ✅ Error handling
- [ ] ✅ Responsive design

### Integración
- [ ] ✅ Supabase conectado
- [ ] ✅ RLS configurado
- [ ] ✅ Auto-refresh implementado
- [ ] ✅ Navegación bidireccional

## 🎉 Sistema Listo para Producción

Si todos los checkboxes están marcados, el sistema está funcionando al 100% y listo para usar.

### Próximos Pasos Sugeridos:
1. ⬆️ **Deploy a producción** (Vercel/Netlify para frontend)
2. 🔐 **Implementar auth real** (Supabase Auth)
3. 📧 **Email notifications** (SendGrid/Resend)
4. 📊 **Analytics** (Google Analytics)
5. 🖼️ **Image upload** (Supabase Storage)

---

**Fecha de verificación**: _____________

**Verificado por**: _____________

**Resultado**: ⬜ APROBADO  ⬜ CON OBSERVACIONES  ⬜ RECHAZADO

**Notas**: 
_______________________________________________________________________
_______________________________________________________________________
_______________________________________________________________________
