'use client';

import { useState } from 'react';
import { Loader2, Sparkles, Code2, Clock, Lightbulb, Zap, Terminal } from 'lucide-react';

export default function Home() {
  const [code, setCode] = useState('');
  const [explanation, setExplanation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleExplain = async () => {
    if (!code.trim()) return;
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Something went wrong');
      setExplanation(data.result);
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const renderSections = (text: string) => {
    if (!text) return null;

    const sections = [
      {
        id: 'desc',
        title: 'Functionality',
        pattern: /1\.\s*What the code does\s*\n?([\s\S]*?)(?=2\.\s*Time and space complexity|$)/i,
        icon: Code2,
        accent: 'blue'
      },
      {
        id: 'complexity',
        title: 'Efficiency Analysis',
        pattern: /2\.\s*Time and space complexity\s*\n?([\s\S]*?)(?=3\.\s*Possible improvements|$)/i,
        icon: Clock,
        accent: 'indigo'
      },
      {
        id: 'improvements',
        title: 'Optimization Tips',
        pattern: /3\.\s*Possible improvements\s*\n?([\s\S]*)$/i,
        icon: Lightbulb,
        accent: 'violet'
      },
    ];

    const parsed = sections.map(section => {
      const match = text.match(section.pattern);
      return { ...section, content: match ? match[1].trim() : null };
    });

    if (!parsed.every(p => p.content)) {
      return (
        <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 shadow-sm">
          <pre className="whitespace-pre-wrap font-mono text-sm text-slate-700 leading-relaxed">{text}</pre>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        {parsed.map((section) => {
          const Icon = section.icon;
          return (
            <div key={section.id} className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="px-5 py-4 border-b border-slate-100 flex items-center space-x-3">
                <Icon className={`w-5 h-5 text-${section.accent}-600`} />
                <h3 className="font-semibold text-slate-800">{section.title}</h3>
              </div>
              <div className="p-5 prose prose-slate max-w-none text-slate-600 text-sm leading-relaxed whitespace-pre-wrap">
                {section.content}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <main className="min-h-screen relative overflow-hidden bg-slate-50">
      {/* Sophisticated Mesh Background */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-100/50 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-100/50 blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto py-16 px-4 relative">
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-medium text-slate-600 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            <span>Powered by Gemini AI</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Code<span className="text-indigo-600">Sense</span>
          </h1>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Transform complex logic into clear, professional documentation in seconds.
          </p>
        </div>

        {/* Editor Container */}
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-200 overflow-hidden">
          <div className="bg-slate-50 px-4 py-2 border-b border-slate-200 flex items-center space-x-2">
            <div className="flex space-x-1.5">
              <div className="w-3 h-3 rounded-full bg-slate-300" />
              <div className="w-3 h-3 rounded-full bg-slate-300" />
              <div className="w-3 h-3 rounded-full bg-slate-300" />
            </div>
            <span className="text-xs font-mono text-slate-400 ml-4 flex items-center">
              <Terminal className="w-3 h-3 mr-1" /> main.py
            </span>
          </div>

          <div className="p-1">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="// Paste your code here..."
              className="w-full h-64 p-6 font-mono text-sm bg-white focus:outline-none resize-none text-slate-700"
              spellCheck={false}
            />
          </div>

          <div className="p-4 bg-slate-50 border-t border-slate-200">
            <button
              onClick={handleExplain}
              disabled={!code.trim() || loading}
              className={`w-full flex justify-center items-center py-3 px-6 rounded-xl font-semibold transition-all duration-200 
                ${!code.trim() || loading
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-900/10 active:scale-[0.98]'
                }`}
            >
              {loading ? (
                <><Loader2 className="animate-spin mr-2 h-4 w-4" /> Analyzing...</>
              ) : (
                <><Zap className="mr-2 h-4 w-4" /> Explain Code</>
              )}
            </button>
          </div>
        </div>

        {/* Results Area */}
        {error && (
          <div className="mt-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm flex items-center">
            <span className="mr-2">⚠️</span> {error}
          </div>
        )}

        {explanation && (
          <div className="mt-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900">Analysis Result</h2>
              <div className="h-px flex-1 bg-slate-200 ml-4" />
            </div>
            {renderSections(explanation)}
          </div>
        )}

        {/* Footer */}
        <footer className="mt-20 text-center">
          <p className="text-slate-400 text-xs uppercase tracking-widest font-semibold">
            Built for CMRIT Hackathon 2026
          </p>
        </footer>
      </div>
    </main>
  );
}