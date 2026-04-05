import React from 'react';
import { Property, Language } from '../types';
import { TRANSLATIONS } from '../i18n';
import { MapPin, Maximize2, Bed, Bath, Play, CheckCircle2, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface PropertyCardProps {
  property: Property;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onViewTour: (property: Property) => void;
  onGenerateListing: (property: Property) => void;
  lang: Language;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, isSelected, onSelect, onViewTour, onGenerateListing, lang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white rounded-xl overflow-hidden shadow-sm border ${isSelected ? 'border-blue-500 ring-2 ring-blue-500/20' : 'border-gray-100'} transition-all hover:shadow-md flex flex-col`}
    >
      <div className="relative aspect-video overflow-hidden group">
        <img 
          src={property.images[0]} 
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 left-3">
          <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-blue-600 shadow-sm">
            {property.type}
          </span>
        </div>
        <button 
          onClick={() => onViewTour(property)}
          className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <div className="bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
            <Play className="w-6 h-6 text-blue-600 fill-blue-600" />
          </div>
        </button>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-gray-900 line-clamp-1 flex-1 mr-2">{property.title}</h3>
          <button 
            onClick={() => onSelect(property.id)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              isSelected 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {isSelected && <CheckCircle2 className="w-3 h-3" />}
            {isSelected ? t.selected : t.compare}
          </button>
        </div>

        <div className="flex items-center text-gray-500 text-sm mb-4">
          <MapPin className="w-3.5 h-3.5 mr-1" />
          <span className="line-clamp-1">{property.location}</span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="text-xl font-bold text-blue-600">
            ${property.price.toLocaleString()}
          </div>
          <div className="flex items-center gap-3 text-gray-500 text-sm">
            <div className="flex items-center gap-1">
              <Bed className="w-4 h-4" />
              <span>{property.bedrooms}</span>
            </div>
            <div className="flex items-center gap-1">
              <Bath className="w-4 h-4" />
              <span>{property.bathrooms}</span>
            </div>
            <div className="flex items-center gap-1">
              <Maximize2 className="w-4 h-4" />
              <span>{property.size}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {property.amenities.slice(0, 3).map((amenity, idx) => (
            <span key={idx} className="px-2 py-0.5 bg-gray-50 text-gray-500 text-[10px] rounded border border-gray-100">
              {amenity}
            </span>
          ))}
          {property.amenities.length > 3 && (
            <span key="more" className="px-2 py-0.5 bg-gray-50 text-gray-500 text-[10px] rounded border border-gray-100">
              +{property.amenities.length - 3}
            </span>
          )}
        </div>

        <button 
          onClick={() => onGenerateListing(property)}
          className="w-full flex items-center justify-center gap-2 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-bold hover:bg-gray-800 transition-all transform active:scale-[0.98]"
        >
          <Sparkles className="w-4 h-4 text-blue-400" />
          {t.generateListing}
        </button>
      </div>
    </motion.div>
  );
};
