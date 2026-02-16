/**
 * Servicio para registrar visitas a la landing page
 * Cuenta solo una vez por IP (visitas únicas)
 */

import { supabase } from '../lib/supabaseClient';

interface VisitData {
  ip_address: string;
  user_agent: string;
  page_path: string;
  referrer?: string;
  language_code?: string;
  country?: string;
  city?: string;
  device_type?: string;
  browser?: string;
  os?: string;
  session_id?: string;
}

/**
 * Obtiene información del dispositivo y navegador
 */
function getDeviceInfo(): { device_type: string; browser: string; os: string } {
  const ua = navigator.userAgent;
  
  // Detectar tipo de dispositivo
  let device_type = 'desktop';
  if (/mobile|android|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(ua)) {
    device_type = 'mobile';
  } else if (/tablet|ipad|playbook|silk/i.test(ua)) {
    device_type = 'tablet';
  }
  
  // Detectar navegador
  let browser = 'unknown';
  if (ua.includes('Chrome') && !ua.includes('Edg')) browser = 'chrome';
  else if (ua.includes('Firefox')) browser = 'firefox';
  else if (ua.includes('Safari') && !ua.includes('Chrome')) browser = 'safari';
  else if (ua.includes('Edg')) browser = 'edge';
  else if (ua.includes('Opera') || ua.includes('OPR')) browser = 'opera';
  
  // Detectar OS
  let os = 'unknown';
  if (ua.includes('Windows')) os = 'windows';
  else if (ua.includes('Mac')) os = 'macos';
  else if (ua.includes('Linux')) os = 'linux';
  else if (ua.includes('Android')) os = 'android';
  else if (ua.includes('iOS') || ua.includes('iPhone') || ua.includes('iPad')) os = 'ios';
  
  return { device_type, browser, os };
}

/**
 * Obtiene o crea un session ID
 */
function getSessionId(): string {
  let sessionId = sessionStorage.getItem('analytics_session_id');
  if (!sessionId) {
    sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    sessionStorage.setItem('analytics_session_id', sessionId);
  }
  return sessionId;
}

/**
 * Obtiene la IP del usuario (usando un servicio externo)
 * Nota: En producción, esto debería hacerse en el backend
 */
async function getUserIP(): Promise<string> {
  try {
    // Intentar obtener IP de un servicio gratuito
    const response = await fetch('https://api.ipify.org?format=json');
    const data = await response.json();
    return data.ip || 'unknown';
  } catch (error) {
    console.warn('No se pudo obtener la IP:', error);
    // Fallback: usar un identificador único basado en características del navegador
    // Esto no es perfecto pero es mejor que 'unknown'
    const fallbackId = `browser_${navigator.userAgent.slice(0, 50).replace(/\s/g, '_')}_${Date.now()}`;
    return fallbackId.substring(0, 50);
  }
}

/**
 * Registra una visita a la landing page
 * Solo cuenta una vez por IP (visita única)
 */
export async function recordVisit(pagePath: string = window.location.pathname): Promise<void> {
  try {
    const deviceInfo = getDeviceInfo();
    const sessionId = getSessionId();
    const ipAddress = await getUserIP();
    
    // Verificar si esta IP ya visitó (para marcar como única o no)
    // Usar .maybeSingle() en lugar de .single() para evitar errores si no existe
    const { data: existingVisit, error: checkError } = await supabase
      .from('website_visits')
      .select('id')
      .eq('ip_address', ipAddress)
      .limit(1)
      .maybeSingle();
    
    // Si hay error o no existe visita previa, es única
    const isUnique = checkError || !existingVisit;
    
    const visitData: VisitData = {
      ip_address: ipAddress,
      user_agent: navigator.userAgent,
      page_path: pagePath,
      referrer: document.referrer || undefined,
      language_code: navigator.language || undefined,
      device_type: deviceInfo.device_type,
      browser: deviceInfo.browser,
      os: deviceInfo.os,
      session_id: sessionId,
    };
    
    // Insertar la visita
    const { error } = await supabase
      .from('website_visits')
      .insert({
        ...visitData,
        is_unique: isUnique,
      });
    
    if (error) {
      console.error('Error registrando visita:', error);
    } else {
      console.log('Visita registrada:', { pagePath, isUnique, ipAddress });
    }
  } catch (error) {
    console.error('Error en recordVisit:', error);
  }
}

/**
 * Registra una visita cuando el usuario entra a la página
 * Se ejecuta una vez por sesión
 */
export function trackPageView(pagePath?: string): void {
  const currentPath = pagePath || window.location.pathname;
  const lastTracked = sessionStorage.getItem(`last_tracked_${currentPath}`);
  
  // Solo registrar una vez por sesión por página
  if (!lastTracked) {
    recordVisit(currentPath);
    sessionStorage.setItem(`last_tracked_${currentPath}`, Date.now().toString());
  }
}
