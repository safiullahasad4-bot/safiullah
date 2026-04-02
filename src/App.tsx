/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, 
  TrendingUp, 
  BarChart3, 
  MousePointer2, 
  ExternalLink, 
  Info, 
  CheckCircle2,
  ArrowRight,
  Play,
  Globe,
  Zap,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

// Types
interface KeywordResult {
  keyword: string;
  volume: number;
  cpc: number;
  difficulty: number;
  trend: number[];
}

const MOCK_KEYWORDS: KeywordResult[] = [
  { keyword: 'make money online', volume: 165000, cpc: 1.24, difficulty: 78, trend: [40, 45, 50, 48, 55, 60, 58] },
  { keyword: 'how to start a blog', volume: 45000, cpc: 2.15, difficulty: 65, trend: [30, 32, 35, 38, 40, 42, 45] },
  { keyword: 'best seo tools for beginners', volume: 2400, cpc: 3.50, difficulty: 28, trend: [10, 15, 20, 25, 22, 28, 30] },
  { keyword: 'low competition keywords 2024', volume: 1200, cpc: 0.85, difficulty: 15, trend: [5, 8, 12, 15, 18, 20, 22] },
  { keyword: 'passive income ideas for students', volume: 8100, cpc: 0.45, difficulty: 22, trend: [15, 18, 22, 25, 28, 30, 35] },
  { keyword: 'affiliate marketing for beginners', volume: 33100, cpc: 4.20, difficulty: 55, trend: [40, 42, 45, 48, 50, 52, 55] },
  { keyword: 'free keyword research tool', volume: 18100, cpc: 1.10, difficulty: 42, trend: [30, 32, 35, 38, 40, 42, 45] },
];

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<KeywordResult[]>([]);
  const [selectedKeyword, setSelectedKeyword] = useState<KeywordResult | null>(null);
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "Introduction",
      content: "In this video, I will show you how to find low competition keywords using Mangools. If you are a beginner in SEO or blogging, this tool can help you rank your website easily.",
      action: "Next"
    },
    {
      title: "Special Offer",
      content: "First, go to the link in the description. I have given a special link there for a discount.",
      action: "Continue"
    },
    {
      title: "Action Steps",
      content: "Now open KWFinder inside Mangools. Type your keyword, for example 'make money online'. Click search.",
      action: "Search Now"
    },
    {
      title: "Metric Explanation",
      content: "Now you can see keyword difficulty (KD), search volume, and CPC. These are crucial for ranking.",
      action: "Understand Metrics"
    },
    {
      title: "Strategy",
      content: "Always choose keywords with low difficulty and decent search volume. This is the secret to ranking faster.",
      action: "See Strategy"
    },
    {
      title: "Conclusion",
      content: "This is how you can find easy keywords and rank faster on Google. Check the link in the description to try it yourself!",
      action: "Finish"
    }
  ];

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsSearching(true);
    
    // Simulate API call
    setTimeout(() => {
      setResults(MOCK_KEYWORDS);
      setIsSearching(false);
      if (step === 2) setStep(3);
    }, 1500);
  };

  const getDifficultyColor = (score: number) => {
    if (score < 30) return 'text-green-500 bg-green-50 border-green-100';
    if (score < 50) return 'text-yellow-500 bg-yellow-50 border-yellow-100';
    if (score < 70) return 'text-orange-500 bg-orange-50 border-orange-100';
    return 'text-red-500 bg-red-50 border-red-100';
  };

  const getDifficultyLabel = (score: number) => {
    if (score < 30) return 'Easy';
    if (score < 50) return 'Possible';
    if (score < 70) return 'Hard';
    return 'Very Hard';
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
              <Zap className="text-white w-5 h-5 fill-current" />
            </div>
            <span className="font-bold text-xl tracking-tight">KWFinder <span className="text-slate-400 font-normal">by Mangools</span></span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors">Features</a>
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors">Pricing</a>
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors">Guide</a>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-sm">
              Start Free Trial
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Sidebar / Search Section */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Search className="w-5 h-5 text-orange-500" />
                Find Keywords
              </h2>
              
              <form onSubmit={handleSearch} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Search by Keyword</label>
                  <div className="relative">
                    <input 
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="e.g. make money online"
                      className="w-full pl-4 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all outline-none"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                      <Globe className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Location</label>
                    <select className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none">
                      <option>Anywhere</option>
                      <option>United States</option>
                      <option>United Kingdom</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Language</label>
                    <select className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none">
                      <option>English</option>
                      <option>Spanish</option>
                      <option>French</option>
                    </select>
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={isSearching}
                  className={cn(
                    "w-full py-3 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-2 shadow-md",
                    isSearching ? "bg-slate-400 cursor-not-allowed" : "bg-orange-500 hover:bg-orange-600 active:scale-[0.98]"
                  )}
                >
                  {isSearching ? (
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    >
                      <Zap className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <>Find Keywords <ArrowRight className="w-4 h-4" /></>
                  )}
                </button>
              </form>
            </div>

            {/* Tutorial Card */}
            <AnimatePresence mode="wait">
              <motion.div 
                key={step}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Play className="w-24 h-24" />
                </div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-bold bg-orange-500 px-2 py-1 rounded uppercase tracking-widest">Tutorial Step {step + 1}/6</span>
                    <div className="flex gap-1">
                      {steps.map((_, i) => (
                        <div key={i} className={cn("h-1 w-4 rounded-full transition-all", i <= step ? "bg-orange-500" : "bg-slate-700")} />
                      ))}
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold mb-2 text-orange-400">{steps[step].title}</h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    "{steps[step].content}"
                  </p>
                  
                  <button 
                    onClick={() => {
                      if (step === 2 && results.length === 0) {
                        handleSearch();
                      } else if (step < steps.length - 1) {
                        setStep(step + 1);
                      }
                    }}
                    className="w-full py-2 bg-white text-slate-900 rounded-lg font-bold text-sm hover:bg-orange-500 hover:text-white transition-all flex items-center justify-center gap-2"
                  >
                    {steps[step].action} <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* CTA Card */}
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-2xl text-white shadow-lg">
              <h3 className="font-bold text-lg mb-2">Ready to rank?</h3>
              <p className="text-orange-100 text-sm mb-4">Get access to real-time data and find keywords that actually rank.</p>
              <a 
                href="#" 
                className="inline-flex items-center gap-2 bg-white text-orange-600 px-4 py-2 rounded-lg font-bold text-sm hover:bg-orange-50 transition-colors"
              >
                Claim Special Offer <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Content Area - Results */}
          <div className="lg:col-span-8 space-y-6">
            {results.length > 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
              >
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                  <h2 className="font-bold text-lg">Keyword Suggestions</h2>
                  <div className="flex items-center gap-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
                    <span>{results.length} Results</span>
                    <button className="flex items-center gap-1 hover:text-orange-500 transition-colors">
                      <TrendingUp className="w-4 h-4" /> Trend
                    </button>
                  </div>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-slate-50/50 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        <th className="px-6 py-4">Keyword</th>
                        <th className="px-6 py-4">Trend (12m)</th>
                        <th className="px-6 py-4 text-right">Search</th>
                        <th className="px-6 py-4 text-right">CPC</th>
                        <th className="px-6 py-4 text-center">KD</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {results.map((item, idx) => (
                        <motion.tr 
                          key={item.keyword}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          onClick={() => setSelectedKeyword(item)}
                          className={cn(
                            "group cursor-pointer hover:bg-slate-50 transition-colors",
                            selectedKeyword?.keyword === item.keyword ? "bg-orange-50/50" : ""
                          )}
                        >
                          <td className="px-6 py-4">
                            <div className="font-semibold text-slate-700 group-hover:text-orange-600 transition-colors">{item.keyword}</div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-end gap-0.5 h-6">
                              {item.trend.map((h, i) => (
                                <div 
                                  key={i} 
                                  className="w-1.5 bg-slate-200 rounded-t-sm group-hover:bg-orange-200 transition-colors" 
                                  style={{ height: `${(h / 60) * 100}%` }} 
                                />
                              ))}
                            </div>
                          </td>
                          <td className="px-6 py-4 text-right font-mono text-sm text-slate-600">
                            {item.volume.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 text-right font-mono text-sm text-slate-600">
                            ${item.cpc.toFixed(2)}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex justify-center">
                              <div className={cn(
                                "w-10 h-10 rounded-lg border flex items-center justify-center font-bold text-sm",
                                getDifficultyColor(item.difficulty)
                              )}>
                                {item.difficulty}
                              </div>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            ) : (
              <div className="bg-white rounded-2xl border-2 border-dashed border-slate-200 h-[500px] flex flex-col items-center justify-center p-12 text-center">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                  <Search className="w-10 h-10 text-slate-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Start your keyword research</h3>
                <p className="text-slate-500 max-w-sm">
                  Enter a seed keyword in the search box on the left to see search volume, difficulty, and trends.
                </p>
                {step === 2 && (
                  <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="mt-8 flex items-center gap-2 text-orange-500 font-bold"
                  >
                    <MousePointer2 className="w-5 h-5 rotate-[-45deg]" />
                    Follow the tutorial steps!
                  </motion.div>
                )}
              </div>
            )}

            {/* Analysis Section */}
            {selectedKeyword && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                  <div>
                    <h2 className="text-2xl font-black text-slate-900 mb-1">{selectedKeyword.keyword}</h2>
                    <p className="text-slate-500 flex items-center gap-2">
                      <Globe className="w-4 h-4" /> Global Search Volume Analysis
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Difficulty</div>
                      <div className={cn("text-2xl font-black", getDifficultyColor(selectedKeyword.difficulty).split(' ')[0])}>
                        {selectedKeyword.difficulty}/100
                      </div>
                    </div>
                    <div className={cn(
                      "px-4 py-2 rounded-xl border-2 font-bold text-sm",
                      getDifficultyColor(selectedKeyword.difficulty)
                    )}>
                      {getDifficultyLabel(selectedKeyword.difficulty)}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                        <TrendingUp className="w-5 h-5" />
                      </div>
                      <span className="font-bold text-slate-700">Search Volume</span>
                    </div>
                    <div className="text-3xl font-black text-slate-900 mb-1">{selectedKeyword.volume.toLocaleString()}</div>
                    <p className="text-xs text-slate-500">Average monthly searches</p>
                  </div>

                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-green-100 text-green-600 rounded-xl flex items-center justify-center">
                        <BarChart3 className="w-5 h-5" />
                      </div>
                      <span className="font-bold text-slate-700">CPC (USD)</span>
                    </div>
                    <div className="text-3xl font-black text-slate-900 mb-1">${selectedKeyword.cpc.toFixed(2)}</div>
                    <p className="text-xs text-slate-500">Cost per click estimate</p>
                  </div>

                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center">
                        <Info className="w-5 h-5" />
                      </div>
                      <span className="font-bold text-slate-700">SEO Strategy</span>
                    </div>
                    <div className="space-y-2">
                      {selectedKeyword.difficulty < 40 ? (
                        <div className="flex items-center gap-2 text-green-600 font-bold text-sm">
                          <CheckCircle2 className="w-4 h-4" /> High Ranking Potential
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-orange-600 font-bold text-sm">
                          <Info className="w-4 h-4" /> Requires Backlinks
                        </div>
                      )}
                      <p className="text-xs text-slate-500">Based on current competition levels.</p>
                    </div>
                  </div>
                </div>

                {/* Strategy Tip */}
                <div className="mt-8 p-6 bg-orange-50 rounded-2xl border border-orange-100 flex gap-4">
                  <div className="w-12 h-12 bg-orange-500 text-white rounded-full flex items-center justify-center shrink-0 shadow-lg">
                    <Zap className="w-6 h-6 fill-current" />
                  </div>
                  <div>
                    <h4 className="font-bold text-orange-900 mb-1">Pro Tip for Beginners</h4>
                    <p className="text-orange-800/80 text-sm leading-relaxed">
                      "Always choose keywords with low difficulty (KD &lt; 30) and decent search volume. This is how you can find easy keywords and rank faster on Google."
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-6 h-6 bg-orange-500 rounded flex items-center justify-center">
              <Zap className="text-white w-4 h-4 fill-current" />
            </div>
            <span className="font-bold text-lg">KWFinder</span>
          </div>
          <p className="text-slate-500 text-sm mb-8">
            The most popular keyword research tool for SEO beginners and pros.
          </p>
          <div className="flex flex-wrap justify-center gap-8 mb-8">
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-orange-500">Privacy Policy</a>
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-orange-500">Terms of Service</a>
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-orange-500">Affiliate Program</a>
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-orange-500">Contact Us</a>
          </div>
          <div className="text-slate-400 text-xs">
            © 2024 Mangools. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
