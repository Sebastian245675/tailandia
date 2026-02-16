import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, MessageSquare, ArrowRight } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import { useTranslations } from '../hooks/useTranslations';

const Contact = () => {
  const t = useTranslations();
  
  return (
    <div className="min-h-screen font-sans bg-slate-50">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/imagen3.jpg" 
            alt="Contact Luxury Office" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/80" />
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <span className="text-amber-400 font-bold tracking-widest uppercase text-sm mb-4 block">
            {t.contactHeroLabel}
          </span>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            {t.contactHeroTitle} <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-600">{t.contactWithUs}</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto font-light">
            {t.contactHeroSubtitle}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="relative z-20 -mt-20 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Contact Info Cards */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white rounded-2xl p-8 shadow-xl border border-slate-100 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-bl-full transition-transform group-hover:scale-110"></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mb-6">
                    <Phone className="h-6 w-6 text-amber-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{t.callUs}</h3>
                  <p className="text-gray-500 mb-4 text-sm">{t.callUsDesc}</p>
                  <a href="tel:+447841934986" className="text-2xl font-bold text-slate-900 hover:text-amber-600 transition-colors">
                    +44 7841 934986
                  </a>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-xl border border-slate-100 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-bl-full transition-transform group-hover:scale-110"></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                    <Mail className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{t.writeMessage}</h3>
                  <p className="text-gray-500 mb-4 text-sm">{t.writeMessageDesc}</p>
                  <a href="mailto:pbtcyprian@outlook.com" className="text-lg font-bold text-slate-900 hover:text-blue-600 transition-colors break-words">
                    pbtcyprian@outlook.com
                  </a>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-xl border border-slate-100 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-bl-full transition-transform group-hover:scale-110"></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                    <MessageSquare className="h-6 w-6 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{t.whatsappQuick}</h3>
                  <p className="text-gray-500 mb-4 text-sm">{t.contactWhatsAppDesc}</p>
                  <a 
                    href="https://wa.me/447841934986" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-emerald-600 font-bold hover:text-emerald-700"
                  >
                    {t.startChat} <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Form Section */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
                <div className="bg-slate-900 p-8 md:p-12 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                  <div className="relative z-10">
                    <h2 className="text-3xl font-bold text-white mb-4">{t.contactFormTitle}</h2>
                    <p className="text-gray-400">
                      {t.contactFormDesc}
                    </p>
                  </div>
                </div>
                <div className="p-8 md:p-12">
                  <ContactForm />
                </div>
              </div>
            </div>

          </div>

          {/* Office Location */}
          <div className="mt-16">
            <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
              <div className="md:w-1/2 p-12 flex flex-col justify-center relative">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                <div className="relative z-10">
                  <span className="text-amber-500 font-bold tracking-wider uppercase text-sm mb-4 block">{t.visitUs}</span>
                  <h2 className="text-4xl font-bold text-white mb-8">{t.ourOffice}</h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <MapPin className="h-6 w-6 text-amber-500 mr-4 mt-1" />
                      <div>
                        <h4 className="text-white font-bold text-lg">{t.officeLocation}</h4>
                        <p className="text-gray-400 whitespace-pre-line">{t.officeAddress}</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Clock className="h-6 w-6 text-amber-500 mr-4 mt-1" />
                      <div>
                        <h4 className="text-white font-bold text-lg">{t.officeHours}</h4>
                        <p className="text-gray-400 whitespace-pre-line">{t.officeHoursDesc}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="md:w-1/2 h-80 md:h-auto relative">
                 <img 
                  src="/images/inmobiliaria.jpg" 
                  alt="Office Building" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent md:bg-gradient-to-l"></div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Contact;
