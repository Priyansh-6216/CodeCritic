import React from 'react';
import { ShieldCheck, ShieldAlert, Activity, CheckCircle2 } from 'lucide-react';

const ReviewSummary = ({ review }) => {
  const getRecommendationStyle = (rec) => {
    switch (rec) {
      case 'Approve': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'Request Changes': return 'text-red-400 bg-red-500/10 border-red-500/20';
      default: return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
    }
  };

  const getRiskColor = (score) => {
    if (score < 30) return 'text-emerald-400';
    if (score < 60) return 'text-amber-400';
    return 'text-red-400';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="glass-card rounded-2xl p-6 col-span-2">
        <h2 className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
          <Activity size={16} className="text-blue-500" />
          Review Summary
        </h2>
        <p className="text-slate-800 text-lg font-medium leading-relaxed">
          {review.summary}
        </p>
        
        <div className="mt-6 flex flex-wrap gap-2">
          {review.strengths.map((strength, idx) => (
            <span key={idx} className="bg-emerald-500/5 text-emerald-300 border border-emerald-500/10 px-3 py-1 rounded-lg text-xs flex items-center gap-1.5">
              <CheckCircle2 size={12} />
              {strength}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <div className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center text-center">
          <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-2">Risk Score</span>
          <div className={`text-5xl font-black ${getRiskColor(review.riskScore)} mb-1`}>
            {review.riskScore}
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full mt-4 overflow-hidden">
            <div 
              className={`h-full transition-all duration-1000 ${review.riskScore < 30 ? 'bg-emerald-500' : review.riskScore < 60 ? 'bg-amber-500' : 'bg-red-500'}`}
              style={{ width: `${review.riskScore}%` }}
            />
          </div>
        </div>

        <div className={`glass-card rounded-2xl p-6 border flex flex-col items-center justify-center text-center ${getRecommendationStyle(review.finalRecommendation)}`}>
          <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-3">Recommendation</span>
          <div className="text-xl font-bold flex items-center gap-2">
            {review.finalRecommendation === 'Approve' ? <ShieldCheck /> : <ShieldAlert />}
            {review.finalRecommendation}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewSummary;
