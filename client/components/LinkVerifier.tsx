
"use client";
import { useState } from 'react';
import axios from 'axios';
import { ShieldCheck, ShieldAlert, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const LinkVerifier = () => {
  const { t } = useLanguage();
  const [url, setUrl] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (!url) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await axios.post('http://localhost:5000/api/verify-link', { 
        url,
        lang: language 
      });
      setResult(res.data);
    } catch (e) {
      setResult({ isSafe: false, messages: [{ type: 'error', text: t('verify.error') }] });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 max-w-md w-full">
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-800">
        <ShieldCheck className="text-blue-600" /> {t('verify.title')}
      </h3>
      <p className="text-sm text-gray-500 mb-4">
        {t('verify.subtitle')}
      </p>
      
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder={t('verify.placeholder')}
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-gray-800"
        />
        <button
          onClick={handleVerify}
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 text-sm font-medium"
        >
          {loading ? <Loader2 className="animate-spin" size={18} /> : t('verify.btn_verify')}
        </button>
      </div>

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-lg border ${result.isSafe ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}
        >
          <div className="flex items-center gap-2 mb-2">
            {result.isSafe ? (
              <ShieldCheck className="text-green-600" size={24} />
            ) : (
              <ShieldAlert className="text-red-600" size={24} />
            )}
            <span className={`font-bold ${result.isSafe ? 'text-green-800' : 'text-red-800'}`}>
              {result.isSafe ? t('verify.result_safe') : t('verify.result_unsafe')}
            </span>
          </div>
          <ul className="space-y-1">
            {result.messages.map((msg: any, idx: number) => (
              <li key={idx} className={`text-xs flex items-center gap-2 ${
                msg.type === 'success' ? 'text-green-700' : 
                msg.type === 'error' ? 'text-red-700' : 'text-yellow-700'
              }`}>
                <span>•</span> {msg.text}
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </div>
  );
};

export default LinkVerifier;
