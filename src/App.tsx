/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  ExternalLink, 
  Globe, 
  Clock, 
  Award, 
  ChevronDown, 
  X,
  Bookmark,
  BookmarkCheck,
  LayoutGrid,
  List,
  Info,
  Linkedin,
  Heart,
  Share2,
  Twitter,
  Link as LinkIcon,
  Check,
  Sun,
  Moon,
  Zap,
  ShieldCheck,
  TrendingUp,
  Layers,
  Route
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { certifications, providers, levels, categories } from './data';
import { Certification, FilterState, Level } from './types';

export default function App() {
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    level: 'All',
    provider: 'All',
    category: 'All',
    durationCategory: 'All',
  });
  const [activeSection, setActiveSection] = useState<'all' | 'foundational' | 'advanced' | 'providers'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [activeShareId, setActiveShareId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ai-badges-theme');
      if (saved) return saved as 'light' | 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  });

  // Apply theme to document
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('ai-badges-theme', theme);
  }, [theme]);

  // Load bookmarks from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('ai-badges-bookmarks');
    if (saved) {
      setBookmarks(JSON.parse(saved));
    }
  }, []);

  // Save bookmarks to localStorage
  const toggleBookmark = (id: string) => {
    const newBookmarks = bookmarks.includes(id)
      ? bookmarks.filter(b => b !== id)
      : [...bookmarks, id];
    setBookmarks(newBookmarks);
    localStorage.setItem('ai-badges-bookmarks', JSON.stringify(newBookmarks));
  };

  const copyToClipboard = (id: string, link: string) => {
    navigator.clipboard.writeText(link);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const shareOnTwitter = (title: string, link: string) => {
    const text = `Check out this AI certification: ${title}`;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(link)}`, '_blank');
  };

  const shareOnLinkedIn = (link: string) => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(link)}`, '_blank');
  };

  const filteredCerts = useMemo(() => {
    let baseCerts = certifications;
    
    if (activeSection === 'foundational') {
      baseCerts = certifications.filter(c => c.level === 'Foundational');
    } else if (activeSection === 'advanced') {
      baseCerts = certifications.filter(c => c.level === 'Advanced');
    }

    return baseCerts.filter(cert => {
      const matchesSearch = cert.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                          cert.provider.toLowerCase().includes(filters.search.toLowerCase()) ||
                          cert.description.toLowerCase().includes(filters.search.toLowerCase());
      const matchesLevel = filters.level === 'All' || cert.level === filters.level;
      const matchesProvider = filters.provider === 'All' || cert.provider === filters.provider;
      const matchesCategory = filters.category === 'All' || cert.category === filters.category;
      
      let matchesDurationCategory = true;
      if (filters.durationCategory === 'Short') {
        matchesDurationCategory = cert.durationHours < 5;
      } else if (filters.durationCategory === 'Medium') {
        matchesDurationCategory = cert.durationHours >= 5 && cert.durationHours <= 20;
      } else if (filters.durationCategory === 'Long') {
        matchesDurationCategory = cert.durationHours > 20;
      }
      
      return matchesSearch && matchesLevel && matchesProvider && matchesCategory && matchesDurationCategory;
    });
  }, [filters, activeSection]);

  const providerStats = useMemo(() => {
    return providers.map(p => ({
      name: p,
      count: certifications.filter(c => c.provider === p).length,
      logo: certifications.find(c => c.provider === p)?.logo
    }));
  }, []);

  const resetFilters = () => {
    setFilters({
      search: '',
      level: 'All',
      provider: 'All',
      category: 'All',
      durationCategory: 'All',
    });
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] dark:bg-[#0A0A0A] text-[#1A1A1A] dark:text-[#F8F9FA] font-sans selection:bg-blue-100 selection:text-blue-900 transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-[#0A0A0A]/80 backdrop-blur-md border-b border-black/5 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              {/* Logo Implementation matching the attached image */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#007BFF] rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-200 dark:shadow-blue-900/20">
                  AI
                </div>
                <div className="flex flex-col leading-none">
                  <span className="text-xl font-black tracking-tight text-black dark:text-white">AI FOR GOOD INITIATIVES</span>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#007BFF] mt-0.5">BADGE DIRECTORY</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors text-gray-500 dark:text-gray-400"
                title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              >
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </button>
              <a 
                href="https://www.linkedin.com/company/ai-for-good-initiatives/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-500 hover:text-[#0077B5] rounded-full transition-all"
                title="Follow us on LinkedIn"
                aria-label="Follow AI For Good Initiatives on LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <button 
                onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors hidden sm:block text-gray-500 dark:text-gray-400"
                title="Toggle View"
                aria-label={`Switch to ${viewMode === 'grid' ? 'list' : 'grid'} view`}
              >
                {viewMode === 'grid' ? <List size={20} /> : <LayoutGrid size={20} />}
              </button>
              <div className="relative group">
                <button 
                  className="flex items-center gap-2 px-3 py-1.5 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 rounded-full transition-colors text-sm font-medium"
                  aria-label={`View ${bookmarks.length} saved certifications`}
                >
                  <BookmarkCheck size={16} className="text-[#007BFF]" />
                  <span className="dark:text-gray-300">Saved ({bookmarks.length})</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="mb-12 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-[#007BFF] rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-blue-100 dark:border-blue-900/30">
            <Heart size={12} fill="currentColor" />
            <span>AI For Good Initiatives</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-extrabold mb-6 tracking-tight text-[#0A0A0A] dark:text-white leading-[1.1]">
            Master the Future with <span className="text-[#007BFF]">Free AI Certifications</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl leading-relaxed">
            Discover the world's most comprehensive directory of free AI badges and professional learning paths. 
            Transform your career, connect with experts, and lead the AI revolution today.
          </p>
        </div>

        {/* Innovative Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10 p-1.5 bg-white dark:bg-[#1A1A1A] border border-black/5 dark:border-white/5 rounded-3xl shadow-sm w-fit">
          <button 
            onClick={() => setActiveSection('all')}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold transition-all ${activeSection === 'all' ? 'bg-[#007BFF] text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/20' : 'text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/5'}`}
          >
            <Layers size={18} />
            All Certifications
          </button>
          <button 
            onClick={() => setActiveSection('foundational')}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold transition-all ${activeSection === 'foundational' ? 'bg-[#007BFF] text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/20' : 'text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/5'}`}
          >
            <Zap size={18} />
            Foundational Badges
          </button>
          <button 
            onClick={() => setActiveSection('advanced')}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold transition-all ${activeSection === 'advanced' ? 'bg-[#007BFF] text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/20' : 'text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/5'}`}
          >
            <TrendingUp size={18} />
            Advanced AI Paths
          </button>
          <button 
            onClick={() => setActiveSection('providers')}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold transition-all ${activeSection === 'providers' ? 'bg-[#007BFF] text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/20' : 'text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/5'}`}
          >
            <ShieldCheck size={18} />
            Provider Directory
          </button>
        </div>

        <AnimatePresence mode="wait">
          {activeSection !== 'providers' ? (
            <motion.div
              key="certs-section"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {/* Search and Filter Bar */}
              <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400" size={20} />
                  <input 
                    type="text"
                    placeholder="Search by title, provider, or topic..."
                    className="w-full pl-10 pr-4 py-3 bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm dark:text-white dark:placeholder-gray-500"
                    value={filters.search}
                    onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                    aria-label="Search certifications"
                  />
                </div>
                <button 
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-medium transition-all ${showFilters ? 'bg-emerald-600 text-white' : 'bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/5'}`}
                  aria-expanded={showFilters}
                  aria-controls="filter-panel"
                  aria-label="Toggle filters"
                >
                  <Filter size={20} />
                  <span>Filters</span>
                  <ChevronDown size={16} className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                </button>
              </div>

              {/* Expanded Filters */}
              <AnimatePresence>
                {showFilters && (
                  <motion.div 
                    id="filter-panel"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden mb-8"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-6 bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 rounded-3xl shadow-sm">
                      <div className="space-y-2">
                        <label htmlFor="category-filter" className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Category</label>
                        <select 
                          id="category-filter"
                          className="w-full p-2.5 bg-[#F8F9FA] dark:bg-[#0A0A0A] border border-black/5 dark:border-white/5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:text-white"
                          value={filters.category}
                          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                          aria-label="Filter by category"
                        >
                          <option value="All">All Categories</option>
                          {categories.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="level-filter" className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Level</label>
                        <select 
                          id="level-filter"
                          className="w-full p-2.5 bg-[#F8F9FA] dark:bg-[#0A0A0A] border border-black/5 dark:border-white/5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:text-white"
                          value={filters.level}
                          onChange={(e) => setFilters({ ...filters, level: e.target.value as Level | 'All' })}
                          aria-label="Filter by level"
                        >
                          <option value="All">All Levels</option>
                          {levels.map(l => <option key={l} value={l}>{l}</option>)}
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="provider-filter" className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Provider</label>
                        <select 
                          id="provider-filter"
                          className="w-full p-2.5 bg-[#F8F9FA] dark:bg-[#0A0A0A] border border-black/5 dark:border-white/5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:text-white"
                          value={filters.provider}
                          onChange={(e) => setFilters({ ...filters, provider: e.target.value })}
                          aria-label="Filter by provider"
                        >
                          <option value="All">All Providers</option>
                          {providers.map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="duration-filter" className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Duration</label>
                        <select 
                          id="duration-filter"
                          className="w-full p-2.5 bg-[#F8F9FA] dark:bg-[#0A0A0A] border border-black/5 dark:border-white/5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:text-white"
                          value={filters.durationCategory}
                          onChange={(e) => setFilters({ ...filters, durationCategory: e.target.value as any })}
                          aria-label="Filter by course duration"
                        >
                          <option value="All">All Durations</option>
                          <option value="Short">Short (&lt;5h)</option>
                          <option value="Medium">Medium (5-20h)</option>
                          <option value="Long">Long (&gt;20h)</option>
                        </select>
                      </div>
                      <div className="lg:col-span-4 flex justify-end pt-2">
                        <button 
                          onClick={resetFilters}
                          className="text-sm text-gray-500 dark:text-gray-400 hover:text-[#007BFF] font-medium transition-colors"
                          aria-label="Reset all filters"
                        >
                          Reset all filters
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Results Info */}
              <div className="flex justify-between items-center mb-6">
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                  {activeSection === 'advanced' ? (
                    <span className="flex items-center gap-2">
                      <Route size={16} className="text-[#007BFF]" />
                      Curated Advanced Learning Paths
                    </span>
                  ) : (
                    <>Showing <span className="text-black dark:text-white">{filteredCerts.length}</span> certifications</>
                  )}
                </p>
              </div>

              {/* Advanced Paths Visualization */}
              {activeSection === 'advanced' && filters.search === '' && (
                <div className="mb-12 space-y-12">
                  {Array.from(new Set(filteredCerts.map(c => c.category))).map(category => (
                    <div key={category} className="relative">
                      <div className="flex items-center gap-4 mb-8">
                        <div className="h-px flex-1 bg-black/5 dark:bg-white/5"></div>
                        <h4 className="text-lg font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 px-4">{category} Path</h4>
                        <div className="h-px flex-1 bg-black/5 dark:bg-white/5"></div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredCerts.filter(c => c.category === category).map((cert, idx) => (
                          <motion.div 
                            key={`path-${cert.id}`}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="relative"
                          >
                            {/* Connection Line */}
                            {idx < filteredCerts.filter(c => c.category === category).length - 1 && (
                              <div className="hidden lg:block absolute top-1/2 -right-6 w-6 h-px bg-blue-200 dark:bg-blue-900/30 z-0"></div>
                            )}
                            
                            <div className="relative z-10 bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 rounded-3xl p-6 hover:border-[#007BFF] transition-colors group">
                              <div className="flex items-center gap-3 mb-4">
                                <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-[#007BFF] font-black text-xs">
                                  {idx + 1}
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500">{cert.provider}</span>
                              </div>
                              <h5 className="font-bold mb-2 group-hover:text-[#007BFF] transition-colors dark:text-white">{cert.title}</h5>
                              <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-4">{cert.description}</p>
                              <a 
                                href={cert.link} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#007BFF] hover:text-[#0056b3] transition-colors"
                              >
                                Start Module <ExternalLink size={14} />
                              </a>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Featured Section for 'All' */}
              {activeSection === 'all' && filters.search === '' && filters.level === 'All' && filters.provider === 'All' && filters.category === 'All' && (
                <div className="mb-12">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-blue-50 dark:bg-blue-900/20 text-[#007BFF] rounded-xl">
                      <Award size={24} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black dark:text-white">Featured Badges</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Hand-picked certifications to kickstart your AI journey</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {certifications.filter(c => c.trending).slice(0, 2).map(cert => (
                      <motion.div 
                        key={`featured-${cert.id}`}
                        whileHover={{ scale: 1.02 }}
                        className="relative overflow-hidden bg-gradient-to-br from-[#007BFF] to-[#0056b3] p-8 rounded-[2.5rem] text-white shadow-xl shadow-blue-500/20"
                      >
                        <div className="absolute top-0 right-0 p-8 opacity-10">
                          <Award size={120} />
                        </div>
                        <div className="relative z-10">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest">
                              Featured
                            </div>
                            <div className="px-3 py-1 bg-emerald-400 text-emerald-950 rounded-full text-[10px] font-black uppercase tracking-widest">
                              Free
                            </div>
                          </div>
                          <h4 className="text-3xl font-black mb-3 leading-tight">{cert.title}</h4>
                          <p className="text-blue-100 mb-6 line-clamp-2 text-sm font-medium opacity-90">
                            {cert.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 text-xs font-bold">
                              <span className="flex items-center gap-1.5"><Clock size={14} /> {cert.duration}</span>
                              <span className="flex items-center gap-1.5"><Award size={14} /> {cert.provider}</span>
                            </div>
                            <a 
                              href={cert.link} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="px-6 py-2.5 bg-white text-[#007BFF] rounded-xl text-sm font-black hover:bg-blue-50 transition-colors shadow-lg"
                            >
                              Get Started
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Certification Grid/List */}
              {(activeSection !== 'advanced' || filters.search !== '') && (
                <>
                  {filteredCerts.length > 0 ? (
                <div className={viewMode === 'grid' 
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" 
                  : "flex flex-col gap-4"
                }>
                  {filteredCerts.map((cert) => (
                    <motion.div 
                      layout
                      key={cert.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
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
                  ))}
                    </div>
                  ) : (
                    <div className="text-center py-20 bg-white dark:bg-[#1A1A1A] border border-dashed border-black/10 dark:border-white/10 rounded-3xl">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-black/5 dark:bg-white/5 rounded-full mb-4">
                        <Search size={32} className="text-black/20 dark:text-white/20" />
                      </div>
                      <h3 className="text-xl font-bold mb-2 dark:text-white">No certifications found</h3>
                      <p className="text-gray-500 dark:text-gray-400 mb-6">Try adjusting your filters or search query.</p>
                      <button 
                        onClick={resetFilters}
                        className="px-6 py-2 bg-black dark:bg-white text-white dark:text-black rounded-full font-medium hover:bg-black/80 dark:hover:bg-white/80 transition-colors"
                        aria-label="Clear all filters"
                      >
                        Clear all filters
                      </button>
                    </div>
                  )}
                </>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="providers-section"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {providerStats.map((provider) => (
                <button
                  key={provider.name}
                  onClick={() => {
                    setFilters({ ...filters, provider: provider.name });
                    setActiveSection('all');
                  }}
                  className="group p-8 bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 rounded-[2.5rem] text-left transition-all hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1 flex flex-col items-center text-center"
                >
                  <div className="w-24 h-24 mb-6 p-4 bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-3xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-500">
                    {provider.logo ? (
                      <img 
                        src={provider.logo} 
                        alt={provider.name} 
                        className="max-h-12 w-auto object-contain" 
                        referrerPolicy="no-referrer" 
                      />
                    ) : (
                      <Award size={40} className="text-[#007BFF]" />
                    )}
                  </div>
                  <h3 className="text-2xl font-black mb-2 dark:text-white group-hover:text-[#007BFF] transition-colors">{provider.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest">
                    {provider.count} Certifications
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-[#007BFF] font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    View All <ExternalLink size={14} />
                  </div>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-[#0A0A0A] border-t border-black/5 dark:border-white/5 py-16 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-[#007BFF] rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-blue-100 dark:shadow-blue-900/20">
                  AI
                </div>
                <div className="flex flex-col -space-y-1">
                  <span className="font-bold tracking-tight text-lg leading-none dark:text-white uppercase">AI FOR GOOD INITIATIVES</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#007BFF]">Badge Directory</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-medium italic">
                "Unleashing AI’s full potential to transform how we learn, connect, and create the future together."
              </p>
              <div className="flex items-center gap-4">
                <a 
                  href="https://www.linkedin.com/company/ai-for-good-initiatives/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-[#0077B5] text-white rounded-xl text-sm font-bold hover:bg-[#006396] transition-all shadow-lg shadow-blue-100 dark:shadow-blue-900/20"
                  aria-label="Follow AI For Good Initiatives on LinkedIn"
                >
                  <Linkedin size={16} />
                  Follow on LinkedIn
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-sm uppercase tracking-wider mb-6 text-gray-500 dark:text-gray-400">Explore</h4>
              <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-300 font-medium">
                <li><button onClick={() => setActiveSection('all')} className="hover:text-[#007BFF] transition-colors" aria-label="View all certifications">All Certifications</button></li>
                <li><button onClick={() => setActiveSection('foundational')} className="hover:text-[#007BFF] transition-colors" aria-label="View foundational badges">Foundational Badges</button></li>
                <li><button onClick={() => setActiveSection('advanced')} className="hover:text-[#007BFF] transition-colors" aria-label="View advanced AI paths">Advanced AI Paths</button></li>
                <li><button onClick={() => setActiveSection('providers')} className="hover:text-[#007BFF] transition-colors" aria-label="View provider directory">Provider Directory</button></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-black/5 dark:border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="space-y-2 text-center sm:text-left">
              <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
                © 2026 AI For Good Initiatives. Empowering the future through accessible AI education.
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-bold flex items-center justify-center sm:justify-start gap-1.5">
                Prototype Implemented by 
                <a 
                  href="https://www.linkedin.com/in/akhilmakol/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#007BFF] hover:underline flex items-center gap-1"
                >
                  Akhil Makol
                  <Linkedin size={12} />
                </a>
              </p>
            </div>
            <div className="flex items-center gap-6">
              <a href="#" className="text-gray-400 dark:text-gray-500 hover:text-[#007BFF] transition-colors" aria-label="Global site"><Globe size={18} /></a>
              <a href="#" className="text-gray-400 dark:text-gray-500 hover:text-[#007BFF] transition-colors" aria-label="Information"><Info size={18} /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
