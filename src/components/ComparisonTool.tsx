import React from 'react';
import { Property, Language } from '../types';
import { TRANSLATIONS } from '../i18n';
import { X, Check, Minus, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ComparisonToolProps {
  properties: Property[];
  onRemove: (id: string) => void;
  onClose: () => void;
  lang: Language;
}

export const ComparisonTool: React.FC<ComparisonToolProps> = ({ properties, onRemove, onClose, lang }) => {
  const t = TRANSLATIONS[lang];
  if (properties.length === 0) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 100 }}
      className="fixed inset-x-0 bottom-0 z-50 bg-white border-t border-gray-200 shadow-2xl max-h-[80vh] overflow-y-auto"
    >
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">{t.propertyComparison}</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Labels Column */}
          <div className="hidden lg:block space-y-8 pt-48">
            <div className="h-10 flex items-center font-semibold text-gray-500 uppercase text-xs tracking-wider">{t.price}</div>
            <div className="h-10 flex items-center font-semibold text-gray-500 uppercase text-xs tracking-wider">{t.size}</div>
            <div className="h-10 flex items-center font-semibold text-gray-500 uppercase text-xs tracking-wider">{t.beds}</div>
            <div className="h-10 flex items-center font-semibold text-gray-500 uppercase text-xs tracking-wider">{t.baths}</div>
            <div className="h-10 flex items-center font-semibold text-gray-500 uppercase text-xs tracking-wider">{t.location}</div>
            <div className="flex flex-col font-semibold text-gray-500 uppercase text-xs tracking-wider">{t.amenities}</div>
          </div>

          {/* Property Columns */}
          <AnimatePresence>
            {properties.map((property) => (
              <motion.div 
                key={property.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-gray-50 rounded-xl p-4 relative border border-gray-100"
              >
                <button 
                  onClick={() => onRemove(property.id)}
                  className="absolute -top-2 -right-2 p-1.5 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600 transition-colors z-10"
                >
                  <Minus className="w-4 h-4" />
                </button>

                <div className="mb-6">
                  <img 
                    src={property.images[0]} 
                    alt={property.title}
                    className="w-full aspect-video object-cover rounded-lg mb-3 shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                  <h3 className="font-bold text-gray-900 line-clamp-2 h-12">{property.title}</h3>
                </div>

                <div className="space-y-8">
                  <div className="h-10 flex items-center">
                    <span className="lg:hidden font-semibold text-gray-400 text-[10px] uppercase mr-2">{t.price}:</span>
                    <span className="text-lg font-bold text-blue-600">${property.price.toLocaleString()}</span>
                  </div>
                  <div className="h-10 flex items-center">
                    <span className="lg:hidden font-semibold text-gray-400 text-[10px] uppercase mr-2">{t.size}:</span>
                    <span className="font-medium text-gray-700">{property.size} sq ft</span>
                  </div>
                  <div className="h-10 flex items-center">
                    <span className="lg:hidden font-semibold text-gray-400 text-[10px] uppercase mr-2">{t.beds}:</span>
                    <span className="font-medium text-gray-700">{property.bedrooms}</span>
                  </div>
                  <div className="h-10 flex items-center">
                    <span className="lg:hidden font-semibold text-gray-400 text-[10px] uppercase mr-2">{t.baths}:</span>
                    <span className="font-medium text-gray-700">{property.bathrooms}</span>
                  </div>
                  <div className="h-10 flex items-center">
                    <span className="lg:hidden font-semibold text-gray-400 text-[10px] uppercase mr-2">{t.location}:</span>
                    <span className="text-sm text-gray-600 line-clamp-2">{property.location}</span>
                  </div>
                  <div className="space-y-2">
                    <span className="lg:hidden font-semibold text-gray-400 text-[10px] uppercase block mb-1">{t.amenities}:</span>
                    <div className="flex flex-wrap gap-1">
                      {property.amenities.map((amenity, idx) => (
                        <div key={idx} className="flex items-center gap-1 px-2 py-1 bg-white rounded border border-gray-200 text-[10px] text-gray-600">
                          <Check className="w-2.5 h-2.5 text-green-500" />
                          {amenity}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Placeholder for more properties */}
          {properties.length < 3 && (
            <div className="hidden lg:flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-xl p-8 text-gray-400">
              <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mb-4">
                <Maximize2 className="w-6 h-6" />
              </div>
              <p className="text-sm font-medium text-center">Select more properties to compare</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
