import React from 'react';
import { Property, Language } from '../types';
import { TRANSLATIONS } from '../i18n';
import { X, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

interface VirtualTourModalProps {
  property: Property | null;
  onClose: () => void;
  lang: Language;
}

export const VirtualTourModal: React.FC<VirtualTourModalProps> = ({ property, onClose, lang }) => {
  const t = TRANSLATIONS[lang];
  if (!property) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-white">
          <div>
            <h2 className="text-xl font-bold text-gray-900">{property.title}</h2>
            <p className="text-sm text-gray-500">{t.virtualTour}</p>
          </div>
          <div className="flex items-center gap-2">
            <a 
              href={property.virtualTourUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 hover:bg-gray-100 rounded-full transition-colors text-blue-600"
              title="Open in new tab"
            >
              <ExternalLink className="w-5 h-5" />
            </a>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-gray-500" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-gray-900 relative min-h-[400px]">
          <iframe 
            src={property.virtualTourUrl}
            className="w-full h-full absolute inset-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title={`Virtual Tour: ${property.title}`}
          />
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-100">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-3 rounded-lg border border-gray-200">
              <p className="text-[10px] font-semibold text-gray-400 uppercase mb-1">{t.price}</p>
              <p className="font-bold text-gray-900">${property.price.toLocaleString()}</p>
            </div>
            <div className="bg-white p-3 rounded-lg border border-gray-200">
              <p className="text-[10px] font-semibold text-gray-400 uppercase mb-1">{t.size}</p>
              <p className="font-bold text-gray-900">{property.size} sq ft</p>
            </div>
            <div className="bg-white p-3 rounded-lg border border-gray-200">
              <p className="text-[10px] font-semibold text-gray-400 uppercase mb-1">{t.beds}</p>
              <p className="font-bold text-gray-900">{property.bedrooms}</p>
            </div>
            <div className="bg-white p-3 rounded-lg border border-gray-200">
              <p className="text-[10px] font-semibold text-gray-400 uppercase mb-1">{t.baths}</p>
              <p className="font-bold text-gray-900">{property.bathrooms}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
