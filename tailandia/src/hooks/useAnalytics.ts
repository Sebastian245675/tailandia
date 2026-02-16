import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPageView } from '../services/analyticsService';

export const useAnalytics = () => {
  const location = useLocation();

  useEffect(() => {
    // Registrar visita cuando cambia la ruta
    trackPageView(location.pathname);
  }, [location]);
};
