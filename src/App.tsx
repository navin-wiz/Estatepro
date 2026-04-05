import { useState } from 'react';
import { MOCK_PROPERTIES } from './constants';
import { Property, Language } from './types';
import { PropertyCard } from './components/PropertyCard';
import { ComparisonTool } from './components/ComparisonTool';
import { VirtualTourModal } from './components/VirtualTourModal';
import { AIAssistant } from './components/AIAssistant';
import { ListingModal } from './components/ListingModal';
import { generateListing } from './services/geminiService';
import { LANGUAGES, TRANSLATIONS } from './i18n';
import { Building2, Search, Filter, LayoutGrid, List, Sparkles, Loader2, Globe } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [selectedPropertyIds, setSelectedPropertyIds] = useState<string[]>([]);
  const [isComparing, setIsComparing] = useState(false);
  const [tourProperty, setTourProperty] = useState<Property | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [generatedListing, setGeneratedListing] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const t = TRANSLATIONS[lang];

  const handleSelectProperty = (id: string) => {
    setSelectedPropertyIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(pId => pId !== id);
      }
      if (prev.length >= 3) {
        // Limit to 3 for comparison
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const handleGenerateListing = async (property: Property) => {
    setIsGenerating(true);
    try {
      const listing = await generateListing(property, lang);
      setGeneratedListing(listing);
    } catch (error) {
      console.error(error);
      alert("Failed to generate listing. Please check your API key.");
    } finally {
      setIsGenerating(false);
    }
  };

  const selectedProperties = MOCK_PROPERTIES.filter(p => selectedPropertyIds.includes(p.id));

  const filteredProperties = MOCK_PROPERTIES.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* Loading Overlay */}
      <AnimatePresence>
        {isGenerating && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md flex flex-col items-center justify-center text-white"
          >
            <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center shadow-2xl mb-6 animate-bounce">
              <Sparkles className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-bold mb-2">{t.craftingCopy}</h2>
            <p className="text-blue-200 animate-pulse">{t.analyzingBenefits}</p>
            <Loader2 className="w-8 h-8 animate-spin mt-8 text-white/50" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900">EstatePro <span className="text-blue-600">AI</span></span>
          </div>
          
          <div className="flex items-center gap-4 md:gap-6">
            <div className="relative group">
              <button className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors">
                <Globe className="w-4 h-4 text-blue-600" />
                <span className="hidden sm:inline">{LANGUAGES.find(l => l.code === lang)?.name}</span>
                <span className="sm:hidden uppercase">{lang}</span>
              </button>
              <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-100 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                {LANGUAGES.map(l => (
                  <button 
                    key={l.code}
                    onClick={() => setLang(l.code as Language)}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 first:rounded-t-xl last:rounded-b-xl ${lang === l.code ? 'text-blue-600 font-bold bg-blue-50/50' : 'text-gray-700'}`}
                  >
                    {l.name}
                  </button>
                ))}
              </div>
            </div>

            <nav className="hidden lg:flex items-center gap-4">
              <a href="#" className="text-sm font-medium text-blue-600">{t.listings}</a>
              <a href="#" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">{t.leads}</a>
              <a href="#" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">{t.analytics}</a>
            </nav>
            <div className="hidden md:block h-6 w-px bg-gray-200" />
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-semibold hover:bg-blue-100 transition-colors">
              <Sparkles className="w-4 h-4" />
              <span className="hidden sm:inline">{t.aiAssistant}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero / Search Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
            {t.heroTitle}
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mb-8">
            {t.heroSubtitle}
          </p>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder={t.searchPlaceholder}
                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all shadow-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-2 px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
                <Filter className="w-4 h-4" />
                {t.filters}
              </button>
              <div className="flex bg-white border border-gray-200 rounded-xl p-1 shadow-sm">
                <button className="p-2 bg-gray-100 text-blue-600 rounded-lg">
                  <LayoutGrid className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600">
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map(property => (
            <PropertyCard 
              key={property.id}
              property={property}
              isSelected={selectedPropertyIds.includes(property.id)}
              onSelect={handleSelectProperty}
              onViewTour={setTourProperty}
              onGenerateListing={handleGenerateListing}
              lang={lang}
            />
          ))}
        </div>

        {/* Floating Compare Button */}
        <AnimatePresence>
          {selectedPropertyIds.length > 0 && !isComparing && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40"
            >
              <button 
                onClick={() => setIsComparing(true)}
                className="flex items-center gap-3 px-6 py-4 bg-blue-600 text-white rounded-full shadow-2xl shadow-blue-500/40 font-bold hover:bg-blue-700 transition-all transform hover:scale-105"
              >
                <LayoutGrid className="w-5 h-5" />
                {t.compareButton.replace('{count}', selectedPropertyIds.length.toString())}
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Comparison Tool */}
        <AnimatePresence>
          {isComparing && (
            <ComparisonTool 
              properties={selectedProperties}
              onRemove={handleSelectProperty}
              onClose={() => setIsComparing(false)}
              lang={lang}
            />
          )}
        </AnimatePresence>

        {/* Virtual Tour Modal */}
        <AnimatePresence>
          {tourProperty && (
            <VirtualTourModal 
              property={tourProperty}
              onClose={() => setTourProperty(null)}
              lang={lang}
            />
          )}
        </AnimatePresence>

        {/* Listing Modal */}
        <AnimatePresence>
          {generatedListing && (
            <ListingModal 
              listing={generatedListing}
              onClose={() => setGeneratedListing(null)}
              lang={lang}
            />
          )}
        </AnimatePresence>

        {/* AI Assistant */}
        <AIAssistant lang={lang} />
      </main>

      <footer className="bg-white border-t border-gray-200 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight text-gray-900">EstatePro AI</span>
          </div>
          <p className="text-gray-500 text-sm">
            &copy; 2026 EstatePro AI. {t.heroSubtitle}
          </p>
        </div>
      </footer>
    </div>
  );
}
