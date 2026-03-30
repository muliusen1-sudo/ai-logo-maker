'use client';

import { useState } from 'react';
import { Sparkles, Loader2, AlertCircle } from 'lucide-react';
import { GenerationRequest, Logo, INDUSTRIES, STYLES } from '@/types';
import { generateLogos } from '@/lib/recraft';
import LogoCard from './LogoCard';

export default function LogoGenerator() {
  const [brandName, setBrandName] = useState('');
  const [industry, setIndustry] = useState('');
  const [style, setStyle] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const [logos, setLogos] = useState<Logo[]>([]);
  const [generationId, setGenerationId] = useState('');

  const handleGenerate = async () => {
    // Validation
    if (!brandName.trim()) {
      setError('Please enter a brand name');
      return;
    }
    if (!industry) {
      setError('Please select an industry');
      return;
    }
    if (!style) {
      setError('Please select a style');
      return;
    }

    setError('');
    setIsGenerating(true);
    setLogos([]);

    try {
      const request: GenerationRequest = { brandName, industry, style };
      const results = await generateLogos(request);
      setLogos(results);
      setGenerationId(`gen-${Date.now()}`);
    } catch (err) {
      setError('Failed to generate logos. Please try again.');
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="w-full">
      {/* Generator Form */}
      <div className="bg-slate-900/80 border border-slate-700/50 rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
        {/* Brand Name Input */}
        <div className="mb-6">
          <label htmlFor="brandName" className="block text-sm font-medium text-slate-300 mb-2">
            Brand Name
          </label>
          <input
            type="text"
            id="brandName"
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            placeholder="e.g. Acme Corp, GlowUp, TechStart"
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            disabled={isGenerating}
          />
        </div>

        {/* Industry Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-300 mb-3">
            Industry
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
            {INDUSTRIES.map((ind) => (
              <button
                key={ind.value}
                onClick={() => setIndustry(ind.value)}
                disabled={isGenerating}
                className={`flex flex-col items-center gap-1 p-3 rounded-xl border transition-all ${
                  industry === ind.value
                    ? 'bg-indigo-600/20 border-indigo-500 text-white'
                    : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-600 hover:text-white'
                }`}
              >
                <span className="text-xl">{ind.icon}</span>
                <span className="text-xs">{ind.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Style Selection */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-slate-300 mb-3">
            Style
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
            {STYLES.map((s) => (
              <button
                key={s.value}
                onClick={() => setStyle(s.value)}
                disabled={isGenerating}
                className={`p-3 rounded-xl border transition-all ${
                  style === s.value
                    ? 'bg-indigo-600/20 border-indigo-500 text-white'
                    : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-600 hover:text-white'
                }`}
              >
                <div className="text-sm font-medium">{s.label}</div>
                <div className="text-xs text-slate-500 mt-1">{s.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400">
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full py-4 px-6 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="h-5 w-5" />
              Generate Logos
            </>
          )}
        </button>

        {/* Usage Note */}
        <p className="text-center text-xs text-slate-500 mt-4">
          Free users get 3 generations per day. Upgrade to Pro for unlimited.
        </p>
      </div>

      {/* Results */}
      {logos.length > 0 && (
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Generated Logos</h3>
            <span className="text-sm text-slate-400">{logos.length} logos</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {logos.map((logo) => (
              <LogoCard
                key={logo.id}
                logo={logo}
                brandName={brandName}
                generationId={generationId}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
