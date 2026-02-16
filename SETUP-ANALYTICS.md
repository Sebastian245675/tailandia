# Configuración de Analytics y Leads

## Paso 1: Crear las tablas en Supabase

1. Ve a tu proyecto en [Supabase Dashboard](https://app.supabase.com)
2. Haz clic en **SQL Editor** en el menú lateral
3. Crea una nueva consulta y copia todo el contenido del archivo `analytics-schema.sql`
4. Haz clic en **Run** para ejecutar el script

Esto creará:
- ✅ Tabla `analytics` - Para rastrear visitas de la landing
- ✅ Tabla `leads` - Para gestionar contactos y conversiones
- ✅ Índices para optimizar consultas
- ✅ Políticas RLS para acceso público (analytics) y gestión (leads)
- ✅ Vistas `daily_stats` y `lead_stats` para estadísticas agregadas

## Paso 2: Verificar las tablas

En Supabase, ve a **Table Editor** y confirma que existen las siguientes tablas:
- `projects` ✓
- `investments` ✓
- `contact_messages` ✓
- `analytics` ← NUEVA
- `leads` ← NUEVA

## Paso 3: Estructura de datos

### Tabla Analytics
```sql
- id: UUID (PK)
- page: TEXT (ruta visitada)
- visitor_id: TEXT (ID único del visitante)
- ip_address: TEXT (opcional)
- user_agent: TEXT (navegador)
- referrer: TEXT (sitio de origen)
- country: TEXT (país del visitante)
- city: TEXT (ciudad del visitante)
- created_at: TIMESTAMPTZ
```

### Tabla Leads
```sql
- id: UUID (PK)
- name: TEXT
- email: TEXT
- phone: TEXT
- message: TEXT
- source: TEXT ('contact_form', 'project_inquiry', etc.)
- project_id: UUID (FK a projects)
- investment_id: UUID (FK a investments)
- status: TEXT ('new', 'contacted', 'qualified', 'converted', 'lost')
- priority: TEXT ('low', 'medium', 'high')
- notes: TEXT
- assigned_to: TEXT
- created_at: TIMESTAMPTZ
- updated_at: TIMESTAMPTZ
- contacted_at: TIMESTAMPTZ
- converted_at: TIMESTAMPTZ
```

## Funcionalidades Implementadas

### En la Landing (Puerto 5173)
- ✅ Tracking automático de cada visita
- ✅ Visitor ID persistente en localStorage
- ✅ Registro de todas las páginas visitadas
- ✅ Formulario de contacto guarda en `leads`

### En el CMS (Puerto 5174)
- ✅ Dashboard con estadísticas de analytics
  - Visitas hoy
  - Total visitantes
  - Visitas del mes
  - Leads nuevos hoy
  - Tasa de conversión
- ✅ Página de gestión de Leads (`/leads`)
  - Tabla completa de todos los leads
  - Filtros por estado y prioridad
  - Búsqueda por nombre/email
  - Cambio de estado inline
  - Cambio de prioridad inline
  - Modal de detalles de lead
  - Estadísticas de leads (total, nuevos, contactados, convertidos)
- ✅ Badge de leads nuevos en sidebar
- ✅ Auto-refresh cada 30 segundos

## Uso

### Landing Page
Una vez que alguien visite tu landing page:
1. Se genera un `visitor_id` único
2. Se guarda en localStorage del navegador
3. Cada cambio de página se registra en `analytics`
4. Cuando completan el formulario de contacto, se guarda en `leads`

### Panel CMS
Para gestionar leads:
1. Ve a **Leads** en el menú
2. Verás todos los contactos con sus estados
3. Cambia el estado según el progreso:
   - `new` → Lead recién llegado
   - `contacted` → Ya contactaste al lead
   - `qualified` → Lead calificado, tiene potencial
   - `converted` → Lead se convirtió en cliente
   - `lost` → Lead perdido
4. Ajusta la prioridad según importancia
5. Haz clic en "Ver detalles" para ver el mensaje completo

## Próximos pasos opcionales

Si deseas agregar más funcionalidades:
- [ ] Gráficos de tendencias (usar recharts)
- [ ] Segmentación geográfica
- [ ] Análisis de fuentes de tráfico
- [ ] Embudo de conversión visual
- [ ] Notificaciones de leads nuevos
- [ ] Asignación de leads a usuarios
- [ ] Integración con email (envío automático)
