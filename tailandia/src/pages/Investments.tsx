import React, { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, BarChart3, Sun, ShieldCheck, Globe, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import { useTranslations } from '../hooks/useTranslations';
import { useLanguage } from '../context/LanguageContext';

interface Investment {
  id: string;
  title: string;
  description: string;
  amount: number;
  return_rate: number;
  duration: string;
  risk_level: 'low' | 'medium' | 'high';
  status: 'open' | 'closed';
  min_investment: number;
  image: string;
}

const Investments = () => {
  const t = useTranslations();
  const { currentLanguage } = useLanguage();
  const [investments, setInvestments] = useState<Investment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInvestments();
    
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchInvestments, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchInvestments = async () => {
    try {
      const { data, error } = await supabase
        .from('investments')
        .select('*')
        .eq('status', 'open')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setInvestments(data || []);
    } catch (error) {
      console.error('Error fetching investments:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (risk: string) => {
    switch(risk) {
      case 'low': return 'bg-green-100 text-green-700';
      case 'medium': return 'bg-yellow-100 text-yellow-700';
      case 'high': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getRiskLabel = (risk: string) => {
    switch(risk) {
      case 'low': return t.riskLow;
      case 'medium': return t.riskMedium;
      case 'high': return t.riskHigh;
      default: return risk;
    }
  };
  return (
    <div className="min-h-screen font-sans bg-slate-50">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/imagen2.jpg" 
            alt="Invest in Thailand" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/40" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <div className="max-w-3xl">
            <span className="text-amber-400 font-bold tracking-widest uppercase text-sm mb-4 block">
              {t.investmentsHeroLabel}
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
              {t.investmentsHeroTitle} <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-600">
                {t.investmentsHeroTitleHighlight}
              </span>
            </h1>
            <p className="text-xl text-gray-200 mb-10 leading-relaxed max-w-2xl">
              {t.investmentsHeroSubtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-lg">
                <p className="text-3xl font-bold text-amber-400">7-10%</p>
                <p className="text-sm text-gray-300">{t.avgRoi}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-lg">
                <p className="text-3xl font-bold text-amber-400">+5%</p>
                <p className="text-sm text-gray-300">{t.valueGrowth}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-lg">
                <p className="text-3xl font-bold text-amber-400">0%</p>
                <p className="text-sm text-gray-300">{t.noPropertyTax}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Invest Grid */}
      <section className="py-24 px-4 bg-white relative z-10 -mt-20 max-w-7xl mx-auto rounded-t-3xl shadow-2xl">
        <div className="text-center mb-16">
          <span className="text-amber-500 font-bold tracking-wider uppercase text-sm">{t.whyInvestLabel}</span>
          <h2 className="text-4xl font-bold text-slate-900 mt-2 mb-6">{t.whyInvestTitle}</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: <TrendingUp className="h-8 w-8 text-amber-500" />,
              title: t.stableEconomy,
              desc: t.stableEconomyDesc
            },
            {
              icon: <Sun className="h-8 w-8 text-amber-500" />,
              title: t.yearRoundTourism,
              desc: t.yearRoundTourismDesc
            },
            {
              icon: <DollarSign className="h-8 w-8 text-amber-500" />,
              title: t.lowEntryCosts,
              desc: t.lowEntryCostsDesc
            },
            {
              icon: <ShieldCheck className="h-8 w-8 text-amber-500" />,
              title: t.legalSecurityInvest,
              desc: t.legalSecurityInvestDesc
            }
          ].map((item, idx) => (
            <div key={idx} className="group p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-amber-500/30 hover:shadow-xl transition-all duration-300">
              <div className="bg-white p-4 rounded-xl shadow-md inline-block mb-6 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Available Investments Section */}
      <section className="py-24 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-amber-500 font-bold tracking-wider uppercase text-sm">{t.availableOpportunities}</span>
            <h2 className="text-4xl font-bold text-slate-900 mt-2 mb-6">{t.activeInvestments}</h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto rounded-full"></div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : investments.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-gray-500">{t.noInvestmentsAvailable}</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {investments.map((investment) => (
                <div key={investment.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={investment.image || '/images/imagen2.jpg'}
                      alt={investment.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getRiskColor(investment.risk_level)}`}>
                        {getRiskLabel(investment.risk_level)}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-amber-600 transition-colors">
                      {investment.title}
                    </h3>
                    <p className="text-gray-600 mb-6 line-clamp-2">
                      {investment.description}
                    </p>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">{t.totalAmount}</span>
                        <span className="font-bold text-slate-900">€{(investment.amount / 1000).toFixed(0)}K</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">{t.annualReturn}</span>
                        <span className="font-bold text-green-600">{investment.return_rate}%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">{t.minInvestment}</span>
                        <span className="font-bold text-slate-900">€{(investment.min_investment / 1000).toFixed(0)}K</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">{t.duration}</span>
                        <span className="font-bold text-slate-900">{investment.duration}</span>
                      </div>
                    </div>

                    <Link
                      to={currentLanguage === 'pl' ? '/kontakt' : '/contact'}
                      className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white py-3 rounded-xl font-semibold hover:from-amber-600 hover:to-amber-700 transition-all duration-300 flex items-center justify-center gap-2 group"
                    >
                      <span>{t.consult}</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Detailed Sections */}
      <section className="py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16 mb-24">
            <div className="lg:w-1/2 relative">
              <div className="absolute -top-10 -left-10 w-full h-full bg-amber-500/10 rounded-3xl -z-10 transform -rotate-3"></div>
              <img 
                src="/images/potencjal-turystyczny.webp" 
                alt="Turystyka" 
                className="rounded-3xl shadow-2xl w-full"
              />
            </div>
            <div className="lg:w-1/2">
              <div className="flex items-center gap-2 mb-4">
                <Globe className="h-6 w-6 text-amber-500" />
                <span className="text-amber-600 font-bold uppercase tracking-wider">{t.tourismPotential}</span>
              </div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">{t.tourismPotentialTitle}</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                {t.tourismPotentialDesc}
              </p>
              <ul className="space-y-4">
                {[t.tourismBullet1, t.tourismBullet2, t.tourismBullet3].map((item, i) => (
                  <li key={i} className="flex items-center text-slate-700 font-medium">
                    <span className="w-2 h-2 bg-amber-500 rounded-full mr-3"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="absolute -bottom-10 -right-10 w-full h-full bg-blue-900/10 rounded-3xl -z-10 transform rotate-3"></div>
              <img 
                src="/images/inwestycje-przyszlosci.jpg" 
                alt="Infrastruktura" 
                className="rounded-3xl shadow-2xl w-full"
              />
            </div>
            <div className="lg:w-1/2">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="h-6 w-6 text-amber-500" />
                <span className="text-amber-600 font-bold uppercase tracking-wider">{t.infrastructureLabel}</span>
              </div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">{t.infrastructureTitle}</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                {t.infrastructureDesc}
              </p>
              <Link 
                to={currentLanguage === 'pl' ? '/kontakt' : '/contact'}
                className="inline-flex items-center text-slate-900 font-bold border-b-2 border-amber-500 hover:text-amber-600 transition-colors"
              >
                {t.downloadReport}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-amber-500/20 to-transparent"></div>
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            {t.readyForInvestment} <span className="text-amber-500">{t.investmentSafe}</span> {t.investmentWord}
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            {t.readyForInvestmentDesc}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to={currentLanguage === 'pl' ? '/kontakt' : '/contact'}
              className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-amber-500/40 hover:-translate-y-1"
            >
              {t.scheduleConsultation}
            </Link>
            <Link
              to={currentLanguage === 'pl' ? '/projekty' : '/projects'}
              className="px-8 py-4 bg-transparent border border-white/30 hover:bg-white/10 text-white font-bold rounded-xl transition-all hover:-translate-y-1"
            >
              {t.seeProjects}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Investments;
