
"use client";
import { useState } from 'react';
import axios from 'axios';
import EligibilityForm from '@/components/EligibilityForm';
import SchemeCard from '@/components/SchemeCard';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

export default function Home() {
  const [results, setResults] = useState<any[] | null>(null);
  const [loading, setLoading] = useState(false);
  const { t, language } = useLanguage();

  const handleCheck = async (formData: any) => {
    setLoading(true);
    try {
      // Assuming backend on 5000
      const res = await axios.post('http://localhost:5000/api/eligibility/check', {
        ...formData,
        language // Pass current language to backend
      });
      setResults(res.data);
    } catch (error) {
      console.error("Error checking eligibility", error);
      alert(t('common.error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-4"
        >
          {t('nav.brand').replace('Xplain', '')}<span className="text-green-600">Xplain</span>
        </motion.h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          {t('home.hero_subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Form */}
        <div className="lg:col-span-5">
          <EligibilityForm onCheck={handleCheck} />
        </div>

        {/* Right Column: Results */}
        <div className="lg:col-span-7">
          {loading && (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          )}

          {!loading && results && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <h2 className="text-2xl font-bold mb-6 text-gray-800">
                {t('eligibility.result_eligible')}
              </h2>
              {results.length === 0 ? (
                <p className="text-gray-500">{t('eligibility.result_not_eligible')}</p>
              ) : (
                results.map((result: any, idx: number) => (
                  <SchemeCard key={idx} result={result} />
                ))
              )}
            </motion.div>
          )}

          {!loading && !results && (
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-8 text-center h-full flex flex-col justify-center items-center">
              <img 
                src="https://cdn-icons-png.flaticon.com/512/2666/2666505.png" 
                alt="Search" 
                className="w-24 h-24 mb-4 opacity-50" 
              />
              <p className="text-blue-800 font-medium">
                {t('home.hero_subtitle')}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
