import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { useTranslations } from '../hooks/useTranslations';

const NotFound = () => {
  const t = useTranslations();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 px-4">
      <div className="text-center max-w-md">
        <p className="text-amber-400 font-bold text-6xl mb-4">404</p>
        <h1 className="text-2xl font-bold text-white mb-4">{t.notFoundTitle}</h1>
        <p className="text-slate-300 mb-8">{t.notFoundDescription}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition-colors"
          >
            <Home className="h-5 w-5 mr-2" />
            {t.home}
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            {t.notFoundBack}
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
