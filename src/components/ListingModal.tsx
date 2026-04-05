import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../i18n';
import { X, Copy, Instagram, MessageCircle, Hash } from 'lucide-react';
import { motion } from 'motion/react';

interface ListingModalProps {
  listing: {
    title: string;
    description: string;
    highlights: string[];
    keywords: string[];
    instagram_caption: string;
    whatsapp_message: string;
  } | null;
  onClose: () => void;
  lang: Language;
}

export const ListingModal: React.FC<ListingModalProps> = ({ listing, onClose, lang }) => {
  const t = TRANSLATIONS[lang];
  if (!listing) return null;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Could add a toast here
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-8">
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
        className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <Instagram className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">{t.aiGeneratedListing}</h2>
              <p className="text-sm text-gray-500">{t.highConvertingCopy}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-10">
          {/* Title & Description */}
          <section>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">{t.titleDescription}</h3>
              <button 
                onClick={() => copyToClipboard(`${listing.title}\n\n${listing.description}`)}
                className="flex items-center gap-2 text-blue-600 text-xs font-semibold hover:underline"
              >
                <Copy className="w-3.5 h-3.5" />
                {t.copyAll}
              </button>
            </div>
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
              <h4 className="text-2xl font-extrabold text-gray-900 mb-4 leading-tight">{listing.title}</h4>
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{listing.description}</p>
            </div>
          </section>

          {/* Highlights */}
          <section>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">{t.keyHighlights}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {listing.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                  </div>
                  <span className="text-sm text-gray-700 font-medium">{h}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Social Media */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section>
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <Instagram className="w-4 h-4 text-pink-600" />
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">{t.instagramCaption}</h3>
                </div>
                <button 
                  onClick={() => copyToClipboard(listing.instagram_caption)}
                  className="text-blue-600 text-xs font-semibold hover:underline"
                >
                  {t.copy}
                </button>
              </div>
              <div className="bg-pink-50/30 rounded-xl p-5 border border-pink-100 text-sm text-gray-700 italic">
                {listing.instagram_caption}
              </div>
            </section>

            <section>
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-green-600" />
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">{t.whatsappMessage}</h3>
                </div>
                <button 
                  onClick={() => copyToClipboard(listing.whatsapp_message)}
                  className="text-blue-600 text-xs font-semibold hover:underline"
                >
                  {t.copy}
                </button>
              </div>
              <div className="bg-green-50/30 rounded-xl p-5 border border-green-100 text-sm text-gray-700">
                {listing.whatsapp_message}
              </div>
            </section>
          </div>

          {/* SEO Keywords */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Hash className="w-4 h-4 text-gray-400" />
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">{t.seoKeywords}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {listing.keywords.map((k, i) => (
                <span key={i} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full border border-gray-200">
                  {k}
                </span>
              ))}
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  );
};
