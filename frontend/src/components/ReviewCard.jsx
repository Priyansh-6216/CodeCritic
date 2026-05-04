import React from 'react';
import SeverityBadge from './SeverityBadge';
import { FileCode, Terminal, Lightbulb } from 'lucide-react';

const ReviewCard = ({ issue }) => {
  return (
    <div className="glass-card rounded-xl p-5 border border-white/10 hover:border-white/20 transition-all group">
      <div className="flex justify-between items-start mb-4">
        <div className="flex flex-col gap-1">
          <h3 className="text-slate-900 font-bold text-lg group-hover:text-blue-600 transition-colors">
            {issue.title}
          </h3>
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="bg-slate-800 px-2 py-0.5 rounded text-slate-300">
              {issue.category}
            </span>
            {issue.file && (
              <span className="flex items-center gap-1">
                <FileCode size={12} />
                {issue.file}:{issue.line}
              </span>
            )}
          </div>
        </div>
        <SeverityBadge severity={issue.severity} />
      </div>

      <p className="text-slate-600 text-sm mb-4 leading-relaxed">
        {issue.description}
      </p>

      <div className="space-y-4">
        <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-3">
          <div className="flex items-center gap-2 text-emerald-600 text-xs font-bold mb-2 uppercase tracking-wider">
            <Lightbulb size={14} />
            Suggestion
          </div>
          <p className="text-slate-300 text-sm italic">
            {issue.suggestion}
          </p>
        </div>

        {issue.codeExample && (
          <div className="bg-slate-900/50 rounded-lg overflow-hidden border border-white/5">
            <div className="bg-slate-800/50 px-3 py-1.5 border-b border-white/5 flex items-center gap-2 text-slate-400 text-[10px] uppercase font-bold tracking-widest">
              <Terminal size={12} />
              Recommended Fix
            </div>
            <pre className="p-4 text-xs font-mono text-slate-700 overflow-x-auto bg-slate-50">
              <code>{issue.codeExample}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewCard;
