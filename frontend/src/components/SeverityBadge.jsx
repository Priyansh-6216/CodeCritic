import React from 'react';
import { AlertTriangle, AlertCircle, Info, ShieldAlert } from 'lucide-react';

const SeverityBadge = ({ severity }) => {
  const styles = {
    Critical: 'bg-red-500/20 text-red-400 border-red-500/50',
    High: 'bg-orange-500/20 text-orange-400 border-orange-500/50',
    Medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50',
    Low: 'bg-blue-500/20 text-blue-400 border-blue-500/50',
  };

  const icons = {
    Critical: <ShieldAlert size={14} />,
    High: <AlertCircle size={14} />,
    Medium: <AlertTriangle size={14} />,
    Low: <Info size={14} />,
  };

  return (
    <span className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-xs font-semibold ${styles[severity] || styles.Low}`}>
      {icons[severity]}
      {severity}
    </span>
  );
};

export default SeverityBadge;
