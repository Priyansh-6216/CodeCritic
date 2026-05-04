import React from 'react';
import Home from './pages/Home';

function App() {
  return (
    <div className="min-h-screen">
      <Home />
      
      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-slate-900/50">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-600 flex items-center justify-center font-black text-white text-lg shadow-lg shadow-violet-500/20">
              C
            </div>
            <span className="text-white font-bold tracking-tight">CodeCritic</span>
          </div>
          <p className="text-slate-500 text-sm">
            &copy; 2026 CodeCritic AI. Senior-level code reviews on demand.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">GitHub</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Documentation</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
