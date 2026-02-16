# 🛠️ Comandos Útiles de Desarrollo

## 🚀 Inicio y Detención

### Iniciar Todo el Sistema
```bash
# Opción 1: Script automático
iniciar-sistema.bat

# Opción 2: Ventanas separadas
# Terminal 1 - CMS
cd cms && npm run dev

# Terminal 2 - Landing
cd tailandia && npm run dev
```

### Detener Servidores
```bash
# En cada terminal presionar:
Ctrl + C

# O cerrar las ventanas del terminal
```

### Verificar Puertos Ocupados
```bash
# Ver qué proceso usa el puerto 5174 (CMS)
netstat -ano | findstr :5174

# Ver qué proceso usa el puerto 5173 (Landing)
netstat -ano | findstr :5173

# Matar proceso por PID
taskkill /PID [número] /F
```

## 📦 Gestión de Dependencias

### Instalar Dependencias
```bash
# CMS
cd cms
npm install

# Landing
cd tailandia
npm install
```

### Actualizar Dependencias
```bash
# Ver dependencias desactualizadas
npm outdated

# Actualizar todas (cuidado)
npm update

# Actualizar una específica
npm install react@latest
```

### Agregar Nueva Dependencia
```bash
# Producción
npm install nombre-paquete

# Desarrollo
npm install -D nombre-paquete

# Ejemplos:
npm install axios
npm install -D @types/node
```

## 🔍 Debug y Logs

### Ver Logs de Supabase
```bash
# En el código, agregar:
console.log('Datos:', data)
console.error('Error:', error)

# Ver en DevTools del navegador (F12)
```

### Limpiar Cache
```bash
# Limpiar cache de npm
npm cache clean --force

# Borrar node_modules y reinstalar
rm -rf node_modules package-lock.json
npm install
```

### Modo Debug de Vite
```bash
# Iniciar con logs verbose
npm run dev -- --debug

# Ver info de Vite
npx vite --version
```

## 🗄️ Supabase (Base de Datos)

### Queries Útiles en Supabase SQL Editor

#### Ver todos los proyectos
```sql
SELECT * FROM projects ORDER BY created_at DESC;
```

#### Ver proyectos activos
```sql
SELECT * FROM projects WHERE status = 'active';
```

#### Contar proyectos por estado
```sql
SELECT status, COUNT(*) as total 
FROM projects 
GROUP BY status;
```

#### Ver mensajes sin leer
```sql
SELECT * FROM contact_messages 
WHERE status = 'unread' 
ORDER BY created_at DESC;
```

#### Ver inversiones abiertas
```sql
SELECT * FROM investments 
WHERE status = 'open' 
ORDER BY created_at DESC;
```

#### Insertar proyecto de prueba
```sql
INSERT INTO projects (
  title, 
  description, 
  image, 
  status, 
  budget, 
  start_date, 
  category
) VALUES (
  'Proyecto Test',
  'Este es un proyecto de prueba',
  'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00',
  'active',
  2500000,
  NOW(),
  'Residencial'
);
```

#### Eliminar todos los mensajes de prueba
```sql
DELETE FROM contact_messages 
WHERE email LIKE '%test%';
```

#### Resetear tabla (CUIDADO - borra todo)
```sql
TRUNCATE TABLE projects RESTART IDENTITY CASCADE;
```

### Backup de Base de Datos
```bash
# Exportar desde Supabase Dashboard
# Settings → Database → Backup & Restore

# O usar SQL:
# pgdump --clean --if-exists --quote-all-identifiers
```

## 🏗️ Build para Producción

### Build del CMS
```bash
cd cms
npm run build

# Resultado en: cms/dist/
```

### Build de Landing
```bash
cd tailandia
npm run build

# Resultado en: tailandia/dist/
```

### Preview de Build
```bash
# Después de build
npm run preview

# Se abre en puerto 4173 por defecto
```

### Análisis de Bundle
```bash
# Instalar analizador
npm install -D rollup-plugin-visualizer

# En vite.config.ts agregar:
import { visualizer } from 'rollup-plugin-visualizer'

plugins: [
  react(),
  visualizer()
]

# Correr build y abrir stats.html
```

## 🧪 Testing (Futuro)

### Instalar Vitest
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom
```

### Correr Tests
```bash
npm run test
npm run test:watch
npm run test:coverage
```

## 🎨 Linting y Formato

### ESLint
```bash
# Verificar errores
npm run lint

# Auto-fix
npm run lint -- --fix
```

### Prettier (si se instala)
```bash
npm install -D prettier
npx prettier --write "src/**/*.{ts,tsx}"
```

## 🔧 Git Commands

### Iniciar Repositorio
```bash
cd c:\Users\Nadie\tailandi2
git init
git add .
git commit -m "Initial commit: CMS + Landing Tailandia"
```

### Crear .gitignore
```bash
# Crear archivo .gitignore con:
node_modules/
dist/
.env
.env.local
*.log
.DS_Store
```

### Commits Útiles
```bash
git status
git add .
git commit -m "feat: agregar nueva funcionalidad"
git commit -m "fix: corregir bug en proyectos"
git commit -m "style: mejorar UI del dashboard"
```

### Branches
```bash
# Crear y cambiar a nueva rama
git checkout -b feature/nueva-funcionalidad

# Ver ramas
git branch

# Cambiar de rama
git checkout main

# Merge
git merge feature/nueva-funcionalidad
```

## 🚢 Deploy

### Vercel (Recomendado)
```bash
# Instalar Vercel CLI
npm install -g vercel

# Deploy CMS
cd cms
vercel

# Deploy Landing
cd tailandia
vercel
```

### Netlify
```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Deploy
cd cms
netlify deploy --prod

cd tailandia
netlify deploy --prod
```

### Variables de Entorno en Deploy
```bash
# Agregar en dashboard de Vercel/Netlify:
VITE_SUPABASE_URL=tu_url
VITE_SUPABASE_ANON_KEY=tu_key
```

## 📊 Monitoreo

### Ver Logs en Producción
```bash
# Vercel
vercel logs

# Netlify
netlify logs
```

### Performance Metrics
```bash
# Lighthouse CI
npm install -g @lhci/cli
lhci autorun --collect.url=http://localhost:5173
```

## 🔐 Seguridad

### Verificar Dependencias Vulnerables
```bash
npm audit

# Fix automático
npm audit fix

# Fix forzado (cuidado)
npm audit fix --force
```

### Actualizar Supabase Keys
```typescript
// src/lib/supabaseClient.ts
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY
```

## 🆘 Comandos de Emergencia

### Sistema no inicia
```bash
# 1. Limpiar todo
cd cms
rm -rf node_modules package-lock.json dist
npm install

cd ../tailandia
rm -rf node_modules package-lock.json dist
npm install

# 2. Verificar versiones
node --version  # Debe ser v18 o superior
npm --version   # Debe ser v9 o superior

# 3. Reinstalar Vite
npm install -D vite@latest
```

### Error de TypeScript
```bash
# Limpiar cache de TS
rm -rf tsconfig.tsbuildinfo

# Verificar tipos
npx tsc --noEmit
```

### Puerto Ocupado
```bash
# Cambiar puerto temporalmente
npm run dev -- --port 5175

# O editar vite.config.ts:
server: {
  port: 5175
}
```

### Error de Supabase
```bash
# Verificar conexión
curl https://tu-proyecto.supabase.co/rest/v1/

# Regenerar API key en Supabase Dashboard
# Settings → API → Generate new anon key
```

## 📚 Recursos Útiles

### Documentación
- React: https://react.dev
- Vite: https://vitejs.dev
- Supabase: https://supabase.com/docs
- Tailwind: https://tailwindcss.com/docs

### Herramientas Online
- Generador de colores: https://coolors.co
- Íconos: https://lucide.dev
- Imágenes: https://unsplash.com
- Placeholder: https://placehold.co

### Comunidad
- Stack Overflow
- Reddit: r/reactjs, r/webdev
- Discord de Supabase

---

## 🎯 Atajos de Teclado

### VS Code
- `Ctrl + P` - Buscar archivo
- `Ctrl + Shift + F` - Buscar en proyecto
- `Ctrl + `` - Toggle terminal
- `Alt + Shift + F` - Formatear código

### Chrome DevTools
- `F12` - Abrir DevTools
- `Ctrl + Shift + C` - Inspector
- `Ctrl + Shift + J` - Consola
- `Ctrl + Shift + M` - Modo responsive

### Terminal
- `Ctrl + C` - Detener proceso
- `Ctrl + L` - Limpiar terminal
- `↑` - Comando anterior
- `Tab` - Autocompletar

---

**Mantén este archivo a mano para referencia rápida!** 🚀
