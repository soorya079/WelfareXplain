
"use client";
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import LanguageSwitcher from './LanguageSwitcher';
import { useLanguage } from '../context/LanguageContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <nav className="bg-blue-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold tracking-wider text-green-400">
              {t('nav.brand')}
            </Link>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-baseline space-x-4">
              <Link href="/" className="hover:bg-blue-800 px-3 py-2 rounded-md text-sm font-medium">{t('nav.home')}</Link>
              <Link href="/schemes" className="hover:bg-blue-800 px-3 py-2 rounded-md text-sm font-medium">{t('nav.schemes')}</Link>
              <Link href="/verify" className="hover:bg-blue-800 px-3 py-2 rounded-md text-sm font-medium">{t('nav.verify')}</Link>
              <Link href="/about" className="hover:bg-blue-800 px-3 py-2 rounded-md text-sm font-medium">{t('nav.about')}</Link>
            </div>
            <div className="text-gray-900">
                <LanguageSwitcher />
            </div>
          </div>
          <div className="-mr-2 flex md:hidden items-center gap-4">
            <div className="text-gray-900">
                <LanguageSwitcher />
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link href="/" className="block hover:bg-blue-800 px-3 py-2 rounded-md text-base font-medium">{t('nav.home')}</Link>
            <Link href="/schemes" className="block hover:bg-blue-800 px-3 py-2 rounded-md text-base font-medium">{t('nav.schemes')}</Link>
            <Link href="/verify" className="block hover:bg-blue-800 px-3 py-2 rounded-md text-base font-medium">{t('nav.verify')}</Link>
            <Link href="/about" className="block hover:bg-blue-800 px-3 py-2 rounded-md text-base font-medium">{t('nav.about')}</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
