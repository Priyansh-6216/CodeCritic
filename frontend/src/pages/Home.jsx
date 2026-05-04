import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Send, Loader2, Sparkles, AlertCircle, History as HistoryIcon } from 'lucide-react';
import DiffEditor from '../components/DiffEditor';
import ReviewCard from '../components/ReviewCard';
import ReviewSummary from '../components/ReviewSummary';
import { getCodeReview } from '../services/api';

const Home = () => {
  const [diff, setDiff] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [loading, setLoading] = useState(false);
  const [review, setReview] = useState(null);
  const [error, setError] = useState(null);

  const handleReview = async () => {
    if (!diff.trim()) return;
    
    setLoading(true);
    setError(null);
    try {
      const data = await getCodeReview(diff, language);
      setReview(data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 pb-24">
      {/* Header */}
      <div className="text-center mb-16">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold uppercase tracking-widest mb-6"
        >
          <Sparkles size={14} />
          AI-Powered Code Analysis
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-6xl font-black text-slate-900 mb-6 tracking-tight"
        >
          Code<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Critic</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-slate-400 text-xl max-w-2xl mx-auto"
        >
          Submit your code diff and get instant, senior-level feedback on bugs, security, and performance.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Input */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-4">
              <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              >
                <option value="javascript">JavaScript</option>
                <option value="typescript">TypeScript</option>
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="go">Go</option>
                <option value="rust">Rust</option>
              </select>
            </div>
            
            <button 
              onClick={() => setDiff('')}
              className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
            >
              Clear Input
            </button>
          </div>

          <DiffEditor 
            value={diff} 
            onChange={(val) => setDiff(val)} 
            language={language}
          />

          <button
            onClick={handleReview}
            disabled={loading || !diff.trim()}
            className={`w-full py-4 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all shadow-xl shadow-blue-500/20 ${
              loading || !diff.trim() 
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 hover:scale-[1.01] active:scale-[0.99]'
            }`}
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" />
                Analyzing Diff...
              </>
            ) : (
              <>
                <Send size={18} />
                Run AI Review
              </>
            )}
          </button>

          {error && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center gap-3"
            >
              <AlertCircle size={18} />
              <p className="text-sm font-medium">{error}</p>
            </motion.div>
          )}
        </div>

        {/* Right Column: Results Placeholder or History */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            {!review && !loading && (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card rounded-2xl p-12 text-center border-dashed border-slate-200"
              >
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                  <Search size={32} />
                </div>
                <h3 className="text-slate-900 font-bold text-xl mb-2">No Review Generated</h3>
                <p className="text-slate-500 text-sm">
                  Paste a git diff on the left to see the AI analysis here.
                </p>
              </motion.div>
            )}

            {loading && (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="glass-card rounded-2xl p-8 animate-pulse">
                  <div className="h-4 w-1/3 bg-slate-800 rounded mb-4" />
                  <div className="h-20 w-full bg-slate-800 rounded" />
                </div>
                {[1, 2].map(i => (
                  <div key={i} className="glass-card rounded-2xl p-6 animate-pulse opacity-50">
                    <div className="flex justify-between mb-4">
                      <div className="h-6 w-1/2 bg-slate-800 rounded" />
                      <div className="h-6 w-1/4 bg-slate-800 rounded" />
                    </div>
                    <div className="h-4 w-full bg-slate-800 rounded mb-2" />
                    <div className="h-4 w-2/3 bg-slate-800 rounded" />
                  </div>
                ))}
              </motion.div>
            )}

            {review && !loading && (
              <motion.div 
                key="results"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <ReviewSummary review={review} />
                
                <h3 className="text-slate-400 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 ml-1">
                  Detected Issues ({review.issues.length})
                </h3>
                
                <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                  {review.issues.map((issue, idx) => (
                    <ReviewCard key={idx} issue={issue} />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Home;
