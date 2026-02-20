
"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const EligibilityForm = ({ onCheck }: { onCheck: (data: any) => void }) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    age: '',
    gender: 'Male',
    occupation: 'Farmer',
    state: 'Maharashtra',
    income: '',
    landholding: '',
    income_status: 'APL'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCheck({
      ...formData,
      age: Number(formData.age),
      income: Number(formData.income),
      landholding: Number(formData.landholding)
    });
  };

  const states = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", 
    "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", 
    "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", 
    "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-6 rounded-xl shadow-lg border border-gray-100"
    >
      <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
        📝 {t('eligibility.title')}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">{t('eligibility.form_age')}</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">{t('form.gender')}</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
            >
              <option value="Male">{t('form.gender_male')}</option>
              <option value="Female">{t('form.gender_female')}</option>
              <option value="Other">{t('form.gender_other')}</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">{t('eligibility.form_state')}</label>
          <select
            name="state"
            value={formData.state}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
          >
            {states.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">{t('eligibility.form_occupation')}</label>
          <select
            name="occupation"
            value={formData.occupation}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
          >
            <option value="Farmer">{t('form.occupation_farmer')}</option>
            <option value="Elderly">{t('form.occupation_elderly')}</option>
            <option value="Worker">{t('form.occupation_worker')}</option>
            <option value="Student">{t('form.occupation_student')}</option>
            <option>Homemaker</option>
            <option>Unemployed</option>
          </select>
        </div>

        {formData.occupation === 'Farmer' && (
          <div>
            <label className="block text-sm font-medium text-gray-700">Landholding (Hectares)</label>
            <input
              type="number"
              name="landholding"
              value={formData.landholding}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
            />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">{t('eligibility.form_income')}</label>
            <input
              type="number"
              name="income"
              value={formData.income}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">{t('eligibility.form_category')}</label>
            <select
              name="income_status"
              value={formData.income_status}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
            >
              <option value="APL">Above Poverty Line (APL)</option>
              <option value="BPL">Below Poverty Line (BPL)</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg shadow-md"
        >
          🔍 {t('eligibility.submit')}
        </button>
      </form>
    </motion.div>
  );
};

export default EligibilityForm;
