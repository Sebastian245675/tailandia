-- Tabla de analytics para rastrear visitas
CREATE TABLE IF NOT EXISTS analytics (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  page TEXT NOT NULL,
  visitor_id TEXT,
  ip_address TEXT,
  user_agent TEXT,
  referrer TEXT,
  country TEXT,
  city TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Índices para mejorar performance
CREATE INDEX analytics_page_idx ON analytics(page);
CREATE INDEX analytics_created_at_idx ON analytics(created_at DESC);
CREATE INDEX analytics_visitor_id_idx ON analytics(visitor_id);

-- Habilitar RLS
ALTER TABLE analytics ENABLE ROW LEVEL SECURITY;

-- Políticas públicas
CREATE POLICY "Enable read access for all users" ON analytics
  FOR SELECT USING (true);

CREATE POLICY "Enable insert for all users" ON analytics
  FOR INSERT WITH CHECK (true);

-- Tabla de leads para seguimiento de conversiones
CREATE TABLE IF NOT EXISTS leads (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT,
  source TEXT, -- 'contact_form', 'project_inquiry', etc.
  project_id UUID REFERENCES projects(id),
  investment_id UUID REFERENCES investments(id),
  status TEXT DEFAULT 'new', -- 'new', 'contacted', 'qualified', 'converted', 'lost'
  priority TEXT DEFAULT 'medium', -- 'low', 'medium', 'high'
  notes TEXT,
  assigned_to TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  contacted_at TIMESTAMPTZ,
  converted_at TIMESTAMPTZ
);

-- Índices para leads
CREATE INDEX leads_status_idx ON leads(status);
CREATE INDEX leads_created_at_idx ON leads(created_at DESC);
CREATE INDEX leads_email_idx ON leads(email);

-- Habilitar RLS para leads
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable all access for leads" ON leads
  FOR ALL USING (true);

-- Vista para estadísticas diarias
CREATE OR REPLACE VIEW daily_stats AS
SELECT 
  DATE(created_at) as date,
  COUNT(*) as total_visits,
  COUNT(DISTINCT visitor_id) as unique_visitors,
  COUNT(*) FILTER (WHERE page = '/projects') as project_views,
  COUNT(*) FILTER (WHERE page = '/investments') as investment_views,
  COUNT(*) FILTER (WHERE page = '/contact') as contact_views
FROM analytics
GROUP BY DATE(created_at)
ORDER BY date DESC;

-- Vista para estadísticas de leads
CREATE OR REPLACE VIEW lead_stats AS
SELECT 
  status,
  COUNT(*) as count,
  COUNT(*) FILTER (WHERE created_at >= NOW() - INTERVAL '24 hours') as today,
  COUNT(*) FILTER (WHERE created_at >= NOW() - INTERVAL '7 days') as this_week,
  COUNT(*) FILTER (WHERE created_at >= NOW() - INTERVAL '30 days') as this_month
FROM leads
GROUP BY status;
