-- Crear tabla de proyectos
CREATE TABLE IF NOT EXISTS projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  image TEXT,
  status TEXT CHECK (status IN ('active', 'completed', 'pending')) DEFAULT 'active',
  budget NUMERIC(15, 2),
  start_date DATE,
  end_date DATE,
  category TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Crear tabla de inversiones
CREATE TABLE IF NOT EXISTS investments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  amount NUMERIC(15, 2),
  return_rate NUMERIC(5, 2),
  duration TEXT,
  risk_level TEXT CHECK (risk_level IN ('low', 'medium', 'high')) DEFAULT 'medium',
  status TEXT CHECK (status IN ('open', 'closed')) DEFAULT 'open',
  min_investment NUMERIC(15, 2),
  image TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Crear tabla de mensajes de contacto
CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT NOT NULL,
  status TEXT CHECK (status IN ('new', 'read', 'replied')) DEFAULT 'new',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Habilitar Row Level Security (RLS)
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE investments ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Políticas para projects (todos pueden leer y escribir)
CREATE POLICY "Projects are viewable by everyone" ON projects
  FOR SELECT USING (true);

CREATE POLICY "Anyone can insert projects" ON projects
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can update projects" ON projects
  FOR UPDATE USING (true);

CREATE POLICY "Anyone can delete projects" ON projects
  FOR DELETE USING (true);

-- Políticas para investments (todos pueden leer y escribir)
CREATE POLICY "Investments are viewable by everyone" ON investments
  FOR SELECT USING (true);

CREATE POLICY "Anyone can insert investments" ON investments
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can update investments" ON investments
  FOR UPDATE USING (true);

CREATE POLICY "Anyone can delete investments" ON investments
  FOR DELETE USING (true);

-- Políticas para contact_messages (todos pueden acceder)
CREATE POLICY "Anyone can view contact messages" ON contact_messages
  FOR SELECT USING (true);

CREATE POLICY "Anyone can insert contact messages" ON contact_messages
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can update contact messages" ON contact_messages
  FOR UPDATE USING (true);

CREATE POLICY "Anyone can delete contact messages" ON contact_messages
  FOR DELETE USING (true);

-- Insertar datos de ejemplo para projects
INSERT INTO projects (title, description, image, status, budget, start_date, category) VALUES
('Centro Comercial Bangkok', 'Desarrollo de complejo comercial en el centro de Bangkok', '/images/project1.jpg', 'active', 2500000, '2024-01-15', 'Comercial'),
('Residencial Phuket', 'Conjunto residencial de lujo en Phuket', '/images/project2.jpg', 'completed', 1800000, '2023-06-01', 'Residencial');

-- Insertar datos de ejemplo para investments
INSERT INTO investments (title, description, amount, return_rate, duration, risk_level, status, min_investment, image) VALUES
('Inversión Hotel Resort', 'Participación en desarrollo hotelero en Koh Samui', 500000, 12.5, '24 meses', 'medium', 'open', 10000, '/images/inv1.jpg'),
('Fondo Inmobiliario', 'Cartera diversificada de propiedades comerciales', 1000000, 8.5, '36 meses', 'low', 'open', 5000, '/images/inv2.jpg');
