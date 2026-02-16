import React from 'react';
import { FileText } from 'lucide-react';
import { useTranslations } from '../hooks/useTranslations';

const LegalInfo = () => {
  const t = useTranslations();

  return (
    <div className="min-h-screen font-sans bg-slate-50">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800" />
        </div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <span className="text-amber-400 font-bold tracking-widest uppercase text-sm mb-4 block flex items-center justify-center gap-2">
            <FileText size={18} />
            {t.legalInfoLabel}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t.legalInfoTitle}
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            {t.legalInfoSubtitle}
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="relative z-20 -mt-16 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl border border-slate-100 space-y-10">
            
            {/* Section 1 */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4 border-b border-amber-400 pb-2">
                {t.disclaimerSection1Title}
              </h2>
              <p className="text-slate-600 leading-relaxed">
                {t.disclaimerSection1Text}
              </p>
            </div>

            <hr className="border-slate-200" />

            {/* Section 2 */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4 border-b border-amber-400 pb-2">
                {t.disclaimerSection2Title}
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                {t.disclaimerSection2Intro}
              </p>
              <ul className="list-disc list-inside text-slate-600 space-y-2 ml-2">
                <li>{t.disclaimerSection2Point1}</li>
                <li>{t.disclaimerSection2Point2}</li>
                <li>{t.disclaimerSection2Point3}</li>
              </ul>
              <p className="text-slate-600 leading-relaxed mt-4">
                {t.disclaimerSection2Outro}
              </p>
            </div>

            <hr className="border-slate-200" />

            {/* Section 3 */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4 border-b border-amber-400 pb-2">
                {t.disclaimerSection3Title}
              </h2>
              <p className="text-slate-600 leading-relaxed">
                {t.disclaimerSection3Text}
              </p>
            </div>

            <hr className="border-slate-200" />

            {/* Section 4 */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4 border-b border-amber-400 pb-2">
                {t.disclaimerSection4Title}
              </h2>
              <p className="text-slate-600 leading-relaxed">
                {t.disclaimerSection4Text}
              </p>
            </div>

            <hr className="border-slate-200" />

            {/* Section 5 */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4 border-b border-amber-400 pb-2">
                {t.disclaimerSection5Title}
              </h2>
              <p className="text-slate-600 leading-relaxed">
                {t.disclaimerSection5Text}
              </p>
            </div>

            <hr className="border-slate-200" />

            {/* Section 6 */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4 border-b border-amber-400 pb-2">
                {t.disclaimerSection6Title}
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                {t.disclaimerSection6Intro}
              </p>
              <ul className="list-disc list-inside text-slate-600 space-y-2 ml-2">
                <li>{t.disclaimerSection6Point1}</li>
                <li>{t.disclaimerSection6Point2}</li>
                <li>{t.disclaimerSection6Point3}</li>
              </ul>
            </div>

            <hr className="border-slate-200" />

            {/* Section 7 */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4 border-b border-amber-400 pb-2">
                {t.disclaimerSection7Title}
              </h2>
              <p className="text-slate-600 leading-relaxed">
                {t.disclaimerSection7Text}
              </p>
            </div>

            <hr className="border-slate-200" />

            {/* Section 8 */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4 border-b border-amber-400 pb-2">
                {t.disclaimerSection8Title}
              </h2>
              <p className="text-slate-600 leading-relaxed">
                {t.disclaimerSection8Text}
              </p>
            </div>

            <hr className="border-slate-200" />

            {/* Section 9 */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4 border-b border-amber-400 pb-2">
                {t.disclaimerSection9Title}
              </h2>
              <p className="text-slate-600 leading-relaxed">
                {t.disclaimerSection9Text}
              </p>
            </div>

            <hr className="border-slate-200" />

            {/* Section 10 */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4 border-b border-amber-400 pb-2">
                {t.disclaimerSection10Title}
              </h2>
              <p className="text-slate-600 leading-relaxed">
                {t.disclaimerSection10Text}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LegalInfo;
