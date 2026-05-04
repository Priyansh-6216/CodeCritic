import React from 'react';
import Editor from '@monaco-editor/react';

const DiffEditor = ({ value, onChange, language }) => {
  return (
    <div className="rounded-xl overflow-hidden border border-white/10 shadow-2xl">
      <div className="bg-slate-800/80 px-4 py-2 border-b border-white/10 flex items-center justify-between">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/50" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
          <div className="w-3 h-3 rounded-full bg-green-500/50" />
        </div>
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          {language} Diff Input
        </span>
      </div>
      <Editor
        height="400px"
        defaultLanguage="diff"
        theme="vs-dark"
        value={value}
        onChange={onChange}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          scrollBeyondLastLine: false,
          automaticLayout: true,
          padding: { top: 16, bottom: 16 },
          fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
        }}
      />
    </div>
  );
};

export default DiffEditor;
