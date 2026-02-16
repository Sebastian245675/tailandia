# 🚀 Guía de Extensión del Sistema

## 📋 Índice
1. [Agregar Nuevas Páginas](#agregar-nuevas-páginas)
2. [Crear Nuevas Tablas en Supabase](#crear-nuevas-tablas-en-supabase)
3. [Agregar Campos a Tablas Existentes](#agregar-campos-a-tablas-existentes)
4. [Implementar Upload de Imágenes](#implementar-upload-de-imágenes)
5. [Agregar Autenticación Multi-Usuario](#agregar-autenticación-multi-usuario)
6. [Implementar Email Notifications](#implementar-email-notifications)
7. [Agregar Dashboard Charts](#agregar-dashboard-charts)
8. [Crear Nuevos Componentes](#crear-nuevos-componentes)

---

## 1. Agregar Nuevas Páginas

### En el CMS

#### Paso 1: Crear archivo de página
```typescript
// cms/src/pages/NuevaPagina.tsx
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function NuevaPagina() {
  const [datos, setDatos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDatos()
  }, [])

  const fetchDatos = async () => {
    try {
      const { data, error } = await supabase
        .from('nombre_tabla')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setDatos(data || [])
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Nueva Página</h1>
      {/* Tu contenido aquí */}
    </div>
  )
}
```

#### Paso 2: Agregar ruta en App.tsx
```typescript
// cms/src/App.tsx
import NuevaPagina from './pages/NuevaPagina'

// Dentro de <Routes>
<Route path="/nueva-pagina" element={<NuevaPagina />} />
```

#### Paso 3: Agregar al Sidebar
```typescript
// cms/src/components/Sidebar.tsx
import { NuevoIcono } from 'lucide-react'

// Agregar en el array de menuItems
{
  label: 'Nueva Página',
  icon: NuevoIcono,
  path: '/nueva-pagina',
  badge: null
}
```

### En la Landing

#### Paso 1: Crear página pública
```typescript
// tailandia/src/pages/NuevaPaginaPublica.tsx
import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function NuevaPaginaPublica() {
  // Similar estructura al CMS
  return (
    <div className="min-h-screen pt-20 bg-slate-900">
      {/* Contenido público */}
    </div>
  )
}
```

#### Paso 2: Agregar ruta
```typescript
// tailandia/src/App.tsx
import NuevaPaginaPublica from './pages/NuevaPaginaPublica'

<Route path="/nueva-pagina" element={<NuevaPaginaPublica />} />
```

#### Paso 3: Agregar al Navbar
```typescript
// tailandia/src/components/Navbar.tsx
// Agregar en menuItems:
{ name: 'Nueva Página', href: '/nueva-pagina' }
```

---

## 2. Crear Nuevas Tablas en Supabase

### Paso 1: Crear tabla en Supabase SQL Editor

```sql
-- Ejemplo: Tabla de testimonios
CREATE TABLE testimonials (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  position TEXT,
  company TEXT,
  testimonial TEXT NOT NULL,
  avatar TEXT,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Habilitar RLS
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

-- Políticas públicas (para demo)
CREATE POLICY "Enable read access for all users" ON testimonials
  FOR SELECT USING (true);

CREATE POLICY "Enable insert for all users" ON testimonials
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update for all users" ON testimonials
  FOR UPDATE USING (true);

CREATE POLICY "Enable delete for all users" ON testimonials
  FOR DELETE USING (true);

-- Índices para performance
CREATE INDEX testimonials_created_at_idx ON testimonials(created_at DESC);
CREATE INDEX testimonials_featured_idx ON testimonials(featured) WHERE featured = true;
```

### Paso 2: Crear interfaz TypeScript

```typescript
// Agregar en ambos proyectos donde corresponda
interface Testimonial {
  id: string
  name: string
  position?: string
  company?: string
  testimonial: string
  avatar?: string
  rating: number
  featured: boolean
  created_at: string
  updated_at: string
}
```

### Paso 3: Crear CRUD en CMS

```typescript
// cms/src/pages/Testimonials.tsx
const [testimonials, setTestimonials] = useState<Testimonial[]>([])

const fetchTestimonials = async () => {
  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (error) {
    toast.error('Error al cargar testimonios')
    return
  }
  setTestimonials(data || [])
}

const handleSave = async (testimonial: Testimonial) => {
  if (testimonial.id) {
    // Update
    const { error } = await supabase
      .from('testimonials')
      .update(testimonial)
      .eq('id', testimonial.id)
    
    if (error) {
      toast.error('Error al actualizar')
      return
    }
    toast.success('Testimonial actualizado')
  } else {
    // Create
    const { error } = await supabase
      .from('testimonials')
      .insert(testimonial)
    
    if (error) {
      toast.error('Error al crear')
      return
    }
    toast.success('Testimonial creado')
  }
  
  fetchTestimonials()
}

const handleDelete = async (id: string) => {
  const { error } = await supabase
    .from('testimonials')
    .delete()
    .eq('id', id)
  
  if (error) {
    toast.error('Error al eliminar')
    return
  }
  
  toast.success('Testimonial eliminado')
  fetchTestimonials()
}
```

### Paso 4: Mostrar en Landing

```typescript
// tailandia/src/pages/Testimonials.tsx
export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])

  useEffect(() => {
    fetchTestimonials()
  }, [])

  const fetchTestimonials = async () => {
    const { data } = await supabase
      .from('testimonials')
      .select('*')
      .eq('featured', true)
      .order('rating', { ascending: false })
    
    setTestimonials(data || [])
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {testimonials.map(t => (
        <TestimonialCard key={t.id} testimonial={t} />
      ))}
    </div>
  )
}
```

---

## 3. Agregar Campos a Tablas Existentes

### Paso 1: Agregar columna en Supabase

```sql
-- Ejemplo: Agregar campo 'featured' a projects
ALTER TABLE projects ADD COLUMN featured BOOLEAN DEFAULT false;

-- Agregar índice si será filtrado frecuentemente
CREATE INDEX projects_featured_idx ON projects(featured) WHERE featured = true;
```

### Paso 2: Actualizar interfaz TypeScript

```typescript
// Actualizar en ambos proyectos
interface Project {
  id: string
  title: string
  description: string
  image: string
  status: 'active' | 'completed' | 'pending'
  budget: number
  start_date: string
  end_date?: string
  category: string
  featured: boolean  // ← NUEVO CAMPO
  created_at: string
  updated_at: string
}
```

### Paso 3: Actualizar formularios

```typescript
// cms/src/components/ProjectModal.tsx
// Agregar campo en el formulario
<div>
  <label className="flex items-center gap-2">
    <input
      type="checkbox"
      checked={formData.featured}
      onChange={(e) => setFormData({
        ...formData,
        featured: e.target.checked
      })}
    />
    <span>Proyecto Destacado</span>
  </label>
</div>
```

### Paso 4: Usar en queries

```typescript
// Filtrar solo proyectos destacados
const { data } = await supabase
  .from('projects')
  .select('*')
  .eq('featured', true)
  .limit(3)
```

---

## 4. Implementar Upload de Imágenes

### Paso 1: Crear bucket en Supabase

1. Ir a Supabase Dashboard → Storage
2. Crear nuevo bucket: `project-images`
3. Configurar políticas:

```sql
-- Permitir lectura pública
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING ( bucket_id = 'project-images' );

-- Permitir upload (ajustar según necesidad)
CREATE POLICY "Authenticated Upload"
ON storage.objects FOR INSERT
WITH CHECK ( bucket_id = 'project-images' );
```

### Paso 2: Instalar dependencias

```bash
# Ya incluido en @supabase/supabase-js
```

### Paso 3: Crear componente de upload

```typescript
// cms/src/components/ImageUpload.tsx
import { useState } from 'react'
import { Upload, X } from 'lucide-react'
import { supabase } from '@/lib/supabaseClient'

interface ImageUploadProps {
  onUploadComplete: (url: string) => void
  currentImage?: string
}

export default function ImageUpload({ onUploadComplete, currentImage }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState(currentImage)

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setUploading(true)
      
      if (!e.target.files || e.target.files.length === 0) {
        return
      }

      const file = e.target.files[0]
      const fileExt = file.name.split('.').pop()
      const fileName = `${Math.random()}.${fileExt}`
      const filePath = `${fileName}`

      // Upload a Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from('project-images')
        .upload(filePath, file)

      if (uploadError) throw uploadError

      // Obtener URL pública
      const { data } = supabase.storage
        .from('project-images')
        .getPublicUrl(filePath)

      setPreview(data.publicUrl)
      onUploadComplete(data.publicUrl)
      
    } catch (error) {
      console.error('Error uploading image:', error)
      alert('Error al subir imagen')
    } finally {
      setUploading(false)
    }
  }

  const handleRemove = () => {
    setPreview(undefined)
    onUploadComplete('')
  }

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-gray-700">
        Imagen del Proyecto
      </label>
      
      {preview ? (
        <div className="relative">
          <img
            src={preview}
            alt="Preview"
            className="w-full h-48 object-cover rounded-lg"
          />
          <button
            onClick={handleRemove}
            className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600"
          >
            <X size={16} />
          </button>
        </div>
      ) : (
        <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <Upload className="w-10 h-10 text-gray-400 mb-3" />
            <p className="text-sm text-gray-500">
              {uploading ? 'Subiendo...' : 'Click para subir imagen'}
            </p>
          </div>
          <input
            type="file"
            accept="image/*"
            onChange={handleUpload}
            disabled={uploading}
            className="hidden"
          />
        </label>
      )}
    </div>
  )
}
```

### Paso 4: Usar en modal de proyecto

```typescript
// cms/src/components/ProjectModal.tsx
import ImageUpload from './ImageUpload'

// En el formulario:
<ImageUpload
  currentImage={formData.image}
  onUploadComplete={(url) => setFormData({ ...formData, image: url })}
/>
```

---

## 5. Agregar Autenticación Multi-Usuario

### Paso 1: Configurar Supabase Auth

1. En Supabase Dashboard → Authentication → Providers
2. Habilitar Email/Password
3. Configurar URLs de redirect

### Paso 2: Crear tabla de usuarios admin

```sql
CREATE TABLE admin_users (
  id UUID REFERENCES auth.users PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  role TEXT DEFAULT 'editor',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own data"
ON admin_users FOR SELECT
USING (auth.uid() = id);
```

### Paso 3: Actualizar AuthContext

```typescript
// cms/src/context/AuthContext.tsx
import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { User } from '@supabase/supabase-js'

interface AuthContextType {
  user: User | null
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    if (error) throw error
  }

  const signOut = async () => {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  }

  return (
    <AuthContext.Provider value={{ user, signIn, signOut, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
```

### Paso 4: Actualizar página de login

```typescript
// cms/src/pages/Login.tsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { signIn } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await signIn(email, password)
      navigate('/')
    } catch (err) {
      setError('Credenciales inválidas')
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {error && <p className="text-red-500">{error}</p>}
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        required
      />
      <button type="submit">Iniciar Sesión</button>
    </form>
  )
}
```

---

## 6. Implementar Email Notifications

### Paso 1: Elegir servicio (SendGrid/Resend)

```bash
npm install resend
```

### Paso 2: Crear función serverless (Vercel/Netlify)

```typescript
// api/send-notification.ts
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { to, subject, html } = req.body

  try {
    await resend.emails.send({
      from: 'notifications@tudominio.com',
      to,
      subject,
      html,
    })

    res.status(200).json({ success: true })
  } catch (error) {
    res.status(500).json({ error: 'Error sending email' })
  }
}
```

### Paso 3: Enviar notificación al recibir mensaje

```typescript
// tailandia/src/components/ContactForm.tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()

  // Guardar en DB
  const { error } = await supabase
    .from('contact_messages')
    .insert({
      name, email, phone, message,
      status: 'unread'
    })

  if (error) {
    toast.error('Error al enviar mensaje')
    return
  }

  // Enviar email de notificación
  await fetch('/api/send-notification', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      to: 'admin@tudominio.com',
      subject: `Nuevo mensaje de ${name}`,
      html: `
        <h2>Nuevo mensaje de contacto</h2>
        <p><strong>Nombre:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Teléfono:</strong> ${phone}</p>
        <p><strong>Mensaje:</strong></p>
        <p>${message}</p>
      `
    })
  })

  toast.success('Mensaje enviado')
  // Reset form...
}
```

---

## 7. Agregar Dashboard Charts

### Paso 1: Instalar librería de charts

```bash
npm install recharts
```

### Paso 2: Crear componente de chart

```typescript
// cms/src/components/RevenueChart.tsx
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function RevenueChart() {
  const [data, setData] = useState([])

  useEffect(() => {
    fetchChartData()
  }, [])

  const fetchChartData = async () => {
    // Agrupar proyectos por mes
    const { data: projects } = await supabase
      .from('projects')
      .select('budget, created_at')
      .order('created_at', { ascending: true })

    // Procesar datos
    const monthlyData = projects?.reduce((acc, project) => {
      const month = new Date(project.created_at).toLocaleDateString('es-ES', { 
        month: 'short', 
        year: 'numeric' 
      })
      
      const existing = acc.find(item => item.month === month)
      if (existing) {
        existing.revenue += project.budget
      } else {
        acc.push({ month, revenue: project.budget })
      }
      return acc
    }, [])

    setData(monthlyData || [])
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <h3 className="text-lg font-semibold mb-4">Ingresos por Mes</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="revenue" stroke="#f59e0b" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
```

### Paso 3: Agregar al Dashboard

```typescript
// cms/src/pages/Dashboard.tsx
import RevenueChart from '@/components/RevenueChart'

// Dentro del return:
<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
  <RevenueChart />
  {/* Más charts */}
</div>
```

---

## 8. Crear Nuevos Componentes Reutilizables

### Componente de Modal Genérico

```typescript
// cms/src/components/Modal.tsx
import { X } from 'lucide-react'
import { ReactNode } from 'react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

export default function Modal({ isOpen, onClose, title, children }: ModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black/50" onClick={onClose} />
        
        <div className="relative bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
              <X size={20} />
            </button>
          </div>
          
          <div className="p-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
```

### Componente de Tabla Genérica

```typescript
// cms/src/components/Table.tsx
interface Column<T> {
  key: string
  label: string
  render?: (item: T) => ReactNode
}

interface TableProps<T> {
  data: T[]
  columns: Column<T>[]
  onRowClick?: (item: T) => void
}

export default function Table<T>({ data, columns, onRowClick }: TableProps<T>) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {columns.map(col => (
              <th key={col.key} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((item, idx) => (
            <tr
              key={idx}
              onClick={() => onRowClick?.(item)}
              className={onRowClick ? 'cursor-pointer hover:bg-gray-50' : ''}
            >
              {columns.map(col => (
                <td key={col.key} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {col.render ? col.render(item) : String(item[col.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Uso:
<Table
  data={projects}
  columns={[
    { key: 'title', label: 'Título' },
    { key: 'status', label: 'Estado', render: (p) => <StatusBadge status={p.status} /> },
    { key: 'budget', label: 'Presupuesto', render: (p) => `€${p.budget}` }
  ]}
  onRowClick={(project) => handleEdit(project)}
/>
```

---

## 🎯 Checklist de Extensión

Antes de implementar nuevas funcionalidades, asegúrate de:

- [ ] **Planificar**: Documentar qué harás y por qué
- [ ] **Base de datos**: Crear/modificar tablas en Supabase
- [ ] **TypeScript**: Definir interfaces
- [ ] **Backend**: Crear queries y mutaciones
- [ ] **Frontend**: Implementar UI
- [ ] **Testing**: Probar en desarrollo
- [ ] **Deploy**: Actualizar producción
- [ ] **Documentar**: Actualizar esta guía

---

## 📚 Recursos Adicionales

- [Supabase Docs](https://supabase.com/docs)
- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

**¡El sistema está diseñado para ser fácilmente extensible!** 🚀
