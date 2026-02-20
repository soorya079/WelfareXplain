
"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, ChevronDown, ChevronUp, ExternalLink, ListChecks, ArrowRight } from 'lucide-react';
import SchemeRedirectModal from './SchemeRedirectModal';
import { useLanguage } from '../context/LanguageContext';

interface TraceStep {
  rule: string;
  status: 'PASS' | 'FAIL';
  detail: string;
}

interface SchemeResult {
  schemeId: string;
  schemeName: string;
  description?: string;
  benefits?: string;
  isEligible: boolean;
  failReason?: string;
  trace: TraceStep[];
  link?: string;
  source_domain?: string;
  application_steps?: string[];
}

const SchemeCard = ({ result }: { result: SchemeResult }) => {
  const [expanded, setExpanded] = useState(false);
  const [showRedirect, setShowRedirect] = useState(false);
  const { t } = useLanguage();

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`mb-4 border rounded-xl overflow-hidden shadow-sm transition-all ${
          result.isEligible ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
        }`}
      >
        <div className="p-4 flex items-start justify-between cursor-pointer" onClick={() => setExpanded(!expanded)}>
          <div className="flex items-center gap-3">
            {result.isEligible ? (
              <CheckCircle className="text-green-600 w-8 h-8 flex-shrink-0" />
            ) : (
              <XCircle className="text-red-500 w-8 h-8 flex-shrink-0" />
            )}
            <div>
              <h3 className="text-lg font-bold text-gray-800">{result.schemeName}</h3>
              <p className={`text-sm font-medium ${result.isEligible ? 'text-green-700' : 'text-red-600'}`}>
                {result.isEligible ? t('eligibility.result_eligible_msg') : result.failReason}
              </p>
            </div>
          </div>
          <button className="text-gray-500 hover:text-gray-700">
            {expanded ? <ChevronUp /> : <ChevronDown />}
          </button>
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-gray-200 bg-white p-4"
            >
              {/* Trace Section */}
              <h4 className="font-semibold text-gray-700 mb-3 text-sm uppercase tracking-wide flex items-center gap-2">
                 🤖 {t('eligibility.trace_title')}
              </h4>
              <div className="space-y-3 mb-6">
                {result.trace.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm">
                    {step.status === 'PASS' ? (
                      <div className="bg-green-100 p-1 rounded-full mt-0.5">
                        <CheckCircle size={14} className="text-green-600" />
                      </div>
                    ) : (
                      <div className="bg-red-100 p-1 rounded-full mt-0.5">
                        <XCircle size={14} className="text-red-600" />
                      </div>
                    )}
                    <div>
                      <span className="font-medium text-gray-900">{step.rule}</span>
                      <p className="text-gray-600">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Benefits & Steps (Only if Eligible) */}
              {result.isEligible && (
                <div className="border-t border-gray-100 pt-4">
                  <div className="mb-4">
                    <h5 className="font-semibold text-gray-800 mb-1">{t('eligibility.benefits_title')}:</h5>
                    <p className="text-gray-600 text-sm">{result.benefits}</p>
                  </div>

                  {result.application_steps && result.application_steps.length > 0 && (
                    <div className="mb-4">
                      <h5 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                        <ListChecks size={16} /> {t('eligibility.steps_title')}:
                      </h5>
                      <ul className="space-y-2">
                        {result.application_steps.map((step, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                            <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-full mt-0.5">
                              {i + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {result.link && (
                    <button
                      onClick={() => setShowRedirect(true)}
                      className="mt-2 w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg transition-colors font-medium text-sm"
                    >
                      {t('eligibility.apply_now')} <ExternalLink size={16} />
                    </button>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Redirect Modal */}
      <SchemeRedirectModal
        isOpen={showRedirect}
        onClose={() => setShowRedirect(false)}
        schemeName={result.schemeName}
        targetUrl={result.link || '#'}
        sourceDomain={result.source_domain}
      />
    </>
  );
};

export default SchemeCard;
