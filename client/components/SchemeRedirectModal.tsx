"use client";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, ShieldAlert, Lock, ExternalLink, X, Loader2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface SchemeRedirectModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetUrl: string;
  sourceDomain?: string;
  schemeName?: string;
}

const SchemeRedirectModal = ({ isOpen, onClose, targetUrl, sourceDomain, schemeName }: SchemeRedirectModalProps) => {
  const [status, setStatus] = useState<'checking' | 'safe' | 'unsafe'>('checking');
  const [countdown, setCountdown] = useState(5);
  const { t } = useLanguage();

  useEffect(() => {
    if (isOpen) {
      setStatus('checking');
      setCountdown(5);
      
      // Simulate verification check (in real app, use the backend API)
      const verify = async () => {
        await new Promise(r => setTimeout(r, 1500)); // Fake delay for effect
        
        try {
            const hostname = new URL(targetUrl).hostname;
            const isGov = hostname.endsWith('.gov.in') || hostname.endsWith('.nic.in');
            setStatus(isGov ? 'safe' : 'unsafe');
        } catch (e) {
            setStatus('unsafe');
        }
      };
      
      verify();
    }
  }, [isOpen, targetUrl]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (status === 'safe' && countdown > 0) {
      timer = setTimeout(() => setCountdown(c => c - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [status, countdown]);

  const handleProceed = () => {
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gray-50 px-6 py-4 border-b flex justify-between items-center">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <Lock size={18} className="text-gray-500" /> {t('redirect.security_check')}
            </h3>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <X size={20} />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 text-center">
            {status === 'checking' && (
              <div className="py-8">
                <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
                <p className="text-gray-600 font-medium">{t('redirect.verifying')}</p>
                <p className="text-sm text-gray-400 mt-2">{t('redirect.checking_encryption')}</p>
              </div>
            )}

            {status === 'safe' && (
              <div className="py-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShieldCheck className="w-10 h-10 text-green-600" />
                </div>
                <h4 className="text-xl font-bold text-green-700 mb-2">{t('redirect.verified_link')}</h4>
                <p className="text-gray-600 mb-4">
                  {t('redirect.redirect_msg')}
                  <br />
                  <span className="font-mono bg-gray-100 px-2 py-1 rounded text-sm text-gray-800 mt-1 inline-block border border-gray-200">
                    {sourceDomain || new URL(targetUrl).hostname}
                  </span>
                </p>
                <div className="bg-blue-50 border border-blue-100 p-3 rounded-lg text-sm text-blue-800 mb-6 text-left">
                  <p className="font-semibold mb-1">ℹ️ {t('redirect.disclaimer_title')}:</p>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>{t('redirect.disclaimer_1')}</li>
                    <li>{t('redirect.disclaimer_2')}</li>
                  </ul>
                </div>

                <button 
                  onClick={handleProceed}
                  className="w-full bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition-all flex items-center justify-center gap-2"
                >
                  {t('redirect.proceed_btn')} ({countdown}) <ExternalLink size={18} />
                </button>
              </div>
            )}

            {status === 'unsafe' && (
              <div className="py-4">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShieldAlert className="w-10 h-10 text-red-600" />
                </div>
                <h4 className="text-xl font-bold text-red-700 mb-2">{t('redirect.caution_title')}</h4>
                <p className="text-gray-600 mb-6">
                  {t('redirect.caution_msg')}
                </p>
                
                <div className="flex gap-3">
                  <button 
                    onClick={onClose}
                    className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg font-medium hover:bg-gray-300"
                  >
                    {t('redirect.go_back')}
                  </button>
                  <button 
                    onClick={handleProceed}
                    className="flex-1 border border-red-200 text-red-600 py-2 rounded-lg font-medium hover:bg-red-50"
                  >
                    {t('redirect.proceed_unsafe')}
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default SchemeRedirectModal;
