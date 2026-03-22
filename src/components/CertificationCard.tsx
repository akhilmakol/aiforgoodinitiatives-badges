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
          <div className="flex items-center gap-1.5">
            <button 
              onClick={() => shareOnTwitter(cert.title, cert.link)}
              className="p-1.5 rounded-full text-gray-400 dark:text-gray-500 hover:text-[#1DA1F2] hover:bg-[#1DA1F2]/10 transition-colors"
              title="Share on Twitter"
              aria-label={`Share ${cert.title} on Twitter`}
            >
              <Twitter size={16} />
            </button>
            <button 
              onClick={() => shareOnLinkedIn(cert.link)}
              className="p-1.5 rounded-full text-gray-400 dark:text-gray-500 hover:text-[#0A66C2] hover:bg-[#0A66C2]/10 transition-colors"
              title="Share on LinkedIn"
              aria-label={`Share ${cert.title} on LinkedIn`}
            >
              <Linkedin size={16} />
            </button>
            <button 
              onClick={() => copyToClipboard(cert.id, cert.link)}
              className="p-1.5 rounded-full text-gray-400 dark:text-gray-500 hover:text-[#007BFF] hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
              title="Copy Link"
              aria-label={`Copy link for ${cert.title}`}
            >
              {copiedId === cert.id ? <Check size={16} className="text-emerald-700 dark:text-emerald-400" /> : <LinkIcon size={16} />}
            </button>
            <div className="w-px h-4 bg-black/5 dark:bg-white/5 mx-1"></div>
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
