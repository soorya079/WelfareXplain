
"use client";
import { useEffect, useState, useMemo } from 'react';
import axios from 'axios';
import { ExternalLink, Loader2, Search, Filter, CheckCircle, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import SchemeRedirectModal from '../../components/SchemeRedirectModal';

export default function SchemesPage() {
  const [schemes, setSchemes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterState, setFilterState] = useState('All');
  
  // Accessibility
  const [highContrast, setHighContrast] = useState(false);
  const [largeText, setLargeText] = useState(false);

  // Redirect Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedScheme, setSelectedScheme] = useState<{url: string, domain: string} | null>(null);

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/schemes');
        setSchemes(res.data);
      } catch (error) {
        console.error("Failed to fetch schemes", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSchemes();
  }, []);

  // Extract unique categories and states for filters
  const categories = useMemo(() => {
    const cats = new Set(schemes.map(s => s.category).filter(Boolean));
    return ['All', ...Array.from(cats)];
  }, [schemes]);

  const states = useMemo(() => {
    const sts = new Set(schemes.map(s => s.state).filter(Boolean));
    return ['All', ...Array.from(sts)];
  }, [schemes]);

  // Filter Logic
  const filteredSchemes = schemes.filter(scheme => {
    const matchesSearch = scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          scheme.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'All' || scheme.category === filterCategory;
    const matchesState = filterState === 'All' || 
                         (scheme.level === 'Central' && filterState === 'All') || // Central schemes show for all? Or filter strictly?
                         // Let's say if user selects a state, they want State schemes OF that state AND Central schemes.
                         // But for simplicity, if 'All' is selected, show everything.
                         // If a specific state is selected, show schemes where scheme.state matches OR scheme.level is Central.
                         (scheme.level === 'Central') || 
                         (scheme.state === filterState);
                         
    // Wait, if I select "Odisha", I want to see Odisha schemes AND Central schemes.
    // My previous logic was strict. Let's refine:
    // If filterState is 'All', show everything.
    // If filterState is 'Odisha', show schemes where (state == 'Odisha') OR (level == 'Central').
    
    // Actually, usually filters are strict. If I select State="Odisha", I might only want Odisha government schemes.
    // But typically users want "Schemes available in Odisha".
    // Let's stick to strict state matching if level is State.
    
    let stateMatch = true;
    if (filterState !== 'All') {
        if (scheme.level === 'Central') stateMatch = true; // Central schemes available everywhere
        else stateMatch = scheme.state === filterState;
    }

    return matchesSearch && matchesCategory && stateMatch;
  });

  const openRedirect = (url: string, domain: string) => {
    setSelectedScheme({ url, domain });
    setModalOpen(true);
  };

  const textClass = largeText ? 'text-lg' : 'text-base';
  const headingClass = largeText ? 'text-4xl' : 'text-3xl';
  const cardBg = highContrast ? 'bg-black border-2 border-yellow-400 text-yellow-400' : 'bg-white border-gray-100 text-gray-900';
  const subText = highContrast ? 'text-yellow-200' : 'text-gray-600';

  return (
    <div className={`min-h-screen ${highContrast ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Header & Controls */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1 className={`${headingClass} font-bold ${highContrast ? 'text-white' : 'text-gray-800'} mb-2`}>
              All Government Schemes
            </h1>
            <p className={`${subText} ${largeText ? 'text-xl' : 'text-sm'}`}>
              Browse and search through verified government welfare programs.
            </p>
          </div>
          
          <div className="flex gap-3">
             <button 
               onClick={() => setLargeText(!largeText)}
               className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-semibold hover:bg-blue-200"
             >
               {largeText ? 'Normal Text' : 'Large Text'}
             </button>
             <button 
               onClick={() => setHighContrast(!highContrast)}
               className={`px-4 py-2 rounded-lg font-semibold border ${highContrast ? 'bg-yellow-400 text-black border-yellow-400' : 'bg-white text-gray-700 border-gray-300'}`}
             >
               {highContrast ? 'Normal Contrast' : 'High Contrast'}
             </button>
          </div>
        </div>

        {/* Filters */}
        <div className={`p-6 rounded-xl shadow-sm mb-8 ${highContrast ? 'bg-gray-800 border border-gray-700' : 'bg-white'}`}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative">
                    <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                    <input 
                        type="text" 
                        placeholder="Search schemes..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={`w-full pl-10 pr-4 py-2.5 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none ${highContrast ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                    />
                </div>
                
                <div className="relative">
                    <Filter className="absolute left-3 top-3 text-gray-400" size={20} />
                    <select 
                        value={filterCategory}
                        onChange={(e) => setFilterCategory(e.target.value)}
                        className={`w-full pl-10 pr-4 py-2.5 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none appearance-none ${highContrast ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                    >
                        {categories.map(c => <option key={c} value={c}>{c} Category</option>)}
                    </select>
                </div>

                <div className="relative">
                     <ShieldCheck className="absolute left-3 top-3 text-gray-400" size={20} />
                    <select 
                        value={filterState}
                        onChange={(e) => setFilterState(e.target.value)}
                        className={`w-full pl-10 pr-4 py-2.5 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none appearance-none ${highContrast ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                    >
                        <option value="All">All States (Inc. Central)</option>
                        {states.filter(s => s !== 'All').map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>
            </div>
        </div>
      
        {/* Grid */}
        {loading ? (
          <div className="flex justify-center p-12">
            <Loader2 className="animate-spin text-blue-600 w-10 h-10" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
            {filteredSchemes.map((scheme, idx) => (
              <motion.div
                key={scheme.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: idx * 0.05 }}
                className={`rounded-xl shadow-md overflow-hidden border transition-shadow hover:shadow-lg ${cardBg}`}
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <span className={`inline-block px-3 py-1 text-xs font-bold rounded-full ${highContrast ? 'bg-yellow-900 text-yellow-300' : 'text-blue-600 bg-blue-50'}`}>
                      {scheme.category}
                    </span>
                    <span className={`inline-block px-3 py-1 text-xs font-bold rounded-full ${scheme.level === 'Central' ? (highContrast ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-800') : (highContrast ? 'bg-purple-900 text-purple-300' : 'bg-purple-100 text-purple-800')}`}>
                      {scheme.level === 'Central' ? 'Central Gov' : scheme.state}
                    </span>
                  </div>
                  
                  <h3 className={`font-bold mb-3 ${largeText ? 'text-2xl' : 'text-xl'}`}>{scheme.name}</h3>
                  <p className={`mb-4 line-clamp-3 ${subText} ${textClass}`}>{scheme.description}</p>
                  
                  <div className={`border-t pt-4 ${highContrast ? 'border-gray-700' : 'border-gray-100'}`}>
                    {scheme.is_meta_entry ? (
                      <div className={`mt-2 mb-4 p-3 rounded-lg border ${highContrast ? 'bg-gray-700 border-gray-600' : 'bg-blue-50 border-blue-100'}`}>
                         <h4 className="font-bold mb-2 text-sm">Scheme Count Breakdown:</h4>
                         <ul className={`space-y-1 text-sm ${highContrast ? 'text-gray-200' : 'text-gray-700'}`}>
                            <li>• <strong>Central:</strong> {scheme.meta_data?.breakdown?.central?.total || 'N/A'}</li>
                            <li>• <strong>State:</strong> {scheme.meta_data?.breakdown?.state?.estimated_total || 'N/A'}</li>
                            <li>• <strong>Local:</strong> {scheme.meta_data?.breakdown?.local?.estimated_count || 'N/A'}</li>
                            <li className={`pt-2 mt-1 border-t font-bold ${highContrast ? 'border-gray-600' : 'border-blue-200'}`}>
                                Total: {scheme.meta_data?.breakdown?.total_estimated}
                            </li>
                         </ul>
                         <div className="mt-2 text-xs italic opacity-75">
                            * {scheme.meta_data?.accuracy_level}
                         </div>
                      </div>
                    ) : (
                      <p className={`font-medium mb-4 ${largeText ? 'text-lg' : 'text-sm'} ${highContrast ? 'text-green-400' : 'text-green-700'}`}>
                        <span className={`${highContrast ? 'text-gray-400' : 'text-gray-500'} font-normal`}>Benefits:</span> {scheme.benefits}
                      </p>
                    )}
                    
                    <div className="flex gap-3 flex-col sm:flex-row">
                        <button 
                          onClick={() => openRedirect(scheme.link, scheme.source_domain || 'gov.in')}
                          className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-bold shadow-sm transition-transform hover:-translate-y-0.5 ${highContrast ? 'bg-yellow-500 text-black hover:bg-yellow-400' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                        >
                          {scheme.is_meta_entry ? 'Verify Source' : 'Apply Now'} <ExternalLink size={16} />
                        </button>
                        
                        {!scheme.is_meta_entry && (
                            <Link 
                                href="/"
                                className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-semibold border ${highContrast ? 'border-white text-white hover:bg-gray-800' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                            >
                                Check Eligibility
                            </Link>
                        )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
            </AnimatePresence>
          </div>
        )}
        
        {!loading && filteredSchemes.length === 0 && (
            <div className="text-center py-12">
                <p className={`text-xl ${subText}`}>No schemes found matching your criteria.</p>
                <button 
                    onClick={() => {setSearchQuery(''); setFilterCategory('All'); setFilterState('All');}}
                    className="mt-4 text-blue-600 hover:underline font-semibold"
                >
                    Clear Filters
                </button>
            </div>
        )}

      </div>
      
      {/* Secure Redirect Modal */}
      {selectedScheme && (
        <SchemeRedirectModal 
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            url={selectedScheme.url}
            sourceDomain={selectedScheme.domain}
        />
      )}
    </div>
  );
}
