import React, { memo } from 'react';
import { 
  ExternalLink, 
  Globe, 
  Clock, 
  Award, 
  Bookmark,
  BookmarkCheck,
  Share2,
  Twitter,
  Linkedin,
  Link as LinkIcon,
  Check,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Certification } from '../types';

interface CertificationCardProps {
  cert: Certification;
  viewMode: 'grid' | 'list';
  bookmarks: string[];
  toggleBookmark: (id: string) => void;
  activeShareId: string | null;
  setActiveShareId: (id: string | null) => void;
  shareOnTwitter: (title: string, link: string) => void;
  shareOnLinkedIn: (link: string) => void;
  copyToClipboard: (id: string, link: string) => void;
  copiedId: string | null;
}

const CertificationCard = memo(({ 
  cert, 
  viewMode, 
  bookmarks, 
  toggleBookmark, 
  activeShareId, 
  setActiveShareId, 
  shareOnTwitter, 
  shareOnLinkedIn, 
  copyToClipboard, 
  copiedId 
}: CertificationCardProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className={`group bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 rounded-3xl overflow-hidden transition-all hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-white/5 hover:-translate-y-1 ${viewMode === 'list' ? 'flex flex-col sm:flex-row' : ''}`}
    >
      <div className={`p-6 flex flex-col h-full ${viewMode === 'list' ? 'flex-1' : ''}`}>
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-4">
            {cert.logo && (
              <div className="h-14 min-w-[3.5rem] px-4 rounded-2xl bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 flex items-center justify-center overflow-hidden shrink-0 shadow-sm group-hover:scale-105 transition-transform duration-300">
                <img 
                  src={cert.logo} 
                  alt={cert.provider} 
                  className="max-h-8 w-auto object-contain" 
                  referrerPolicy="no-referrer" 
                  loading="lazy"
                />
              </div>
            )}
            <div className="flex flex-wrap gap-2">
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                cert.level === 'Foundational' ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400' :
                cert.level === 'Intermediate' ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400' :
                'bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400'
              }`}>
                {cert.level}
              </span>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400">
                Free
              </span>
              {cert.trending && (
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 flex items-center gap-1">
                  <Zap size={10} fill="currentColor" />
                  Trending
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <button 
                onClick={() => setActiveShareId(activeShareId === cert.id ? null : cert.id)}
                className={`p-1.5 rounded-full transition-colors ${activeShareId === cert.id ? 'bg-blue-50 dark:bg-blue-900/20 text-[#007BFF]' : 'text-gray-400 dark:text-gray-500 hover:text-[#007BFF] hover:bg-blue-50 dark:hover:bg-blue-900/20'}`}
                title="Share"
                aria-label={`Share ${cert.title}`}
                aria-expanded={activeShareId === cert.id}
              >
                <Share2 size={18} />
              </button>
              
              <AnimatePresence>
                {activeShareId === cert.id && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 10 }}
                    className="absolute right-0 top-full mt-2 bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 rounded-2xl shadow-2xl z-20 p-2 flex flex-col gap-1 min-w-[140px]"
                    role="menu"
                  >
                    <button 
                      onClick={() => {
                        shareOnTwitter(cert.title, cert.link);
                        setActiveShareId(null);
                      }}
                      className="flex items-center gap-2 px-3 py-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl text-xs font-bold text-gray-700 dark:text-gray-300 hover:text-[#007BFF] transition-colors"
                      aria-label="Share on Twitter"
                      role="menuitem"
                    >
                      <Twitter size={14} />
                      Twitter
                    </button>
                    <button 
                      onClick={() => {
                        shareOnLinkedIn(cert.link);
                        setActiveShareId(null);
                      }}
                      className="flex items-center gap-2 px-3 py-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl text-xs font-bold text-gray-700 dark:text-gray-300 hover:text-[#007BFF] transition-colors"
                      aria-label="Share on LinkedIn"
                      role="menuitem"
                    >
                      <Linkedin size={14} />
                      LinkedIn
                    </button>
                    <button 
                      onClick={() => {
                        copyToClipboard(cert.id, cert.link);
                        setActiveShareId(null);
                      }}
                      className="flex items-center gap-2 px-3 py-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl text-xs font-bold text-gray-700 dark:text-gray-300 hover:text-[#007BFF] transition-colors"
                      aria-label="Copy certification link"
                      role="menuitem"
                    >
                      {copiedId === cert.id ? <Check size={14} className="text-emerald-700 dark:text-emerald-400" /> : <LinkIcon size={14} />}
                      {copiedId === cert.id ? 'Copied!' : 'Copy Link'}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <button 
              onClick={() => toggleBookmark(cert.id)}
              className="p-1.5 rounded-full text-gray-400 dark:text-gray-500 hover:text-[#007BFF] hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
              aria-label={bookmarks.includes(cert.id) ? `Remove ${cert.title} from bookmarks` : `Save ${cert.title} to bookmarks`}
            >
              {bookmarks.includes(cert.id) ? <BookmarkCheck size={20} className="text-[#007BFF]" /> : <Bookmark size={20} />}
            </button>
          </div>
        </div>

        <h3 className="text-xl font-bold mb-2 group-hover:text-[#007BFF] transition-colors leading-tight dark:text-white">
          {cert.title}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
          {cert.description}
        </p>

        {cert.tags && cert.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {cert.tags.map(tag => (
              <span key={tag} className="px-2 py-0.5 bg-gray-100 dark:bg-white/5 text-[10px] text-gray-600 dark:text-gray-400 rounded-md font-medium border border-black/5 dark:border-white/5">
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto space-y-3">
          <div className="flex flex-wrap gap-y-2 gap-x-4 text-xs text-gray-500 dark:text-gray-400 font-medium">
            <div className="flex items-center gap-1.5">
              <Award size={14} />
              <span>{cert.provider}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock size={14} />
              <span>{cert.duration}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Globe size={14} />
              <span>{cert.language[0]} {cert.language.length > 1 && `+${cert.language.length - 1}`}</span>
            </div>
          </div>

          <div className="pt-4 border-t border-black/5 dark:border-white/5 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">
              {cert.accreditation}
            </span>
            <a 
              href={cert.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm font-bold text-[#007BFF] hover:text-[#0056b3] transition-colors"
            >
              Enroll Now
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
});

CertificationCard.displayName = 'CertificationCard';

export default CertificationCard;
