'use client';

import { useState } from 'react';
import { Download, Eye, Lock, Check } from 'lucide-react';
import { Logo } from '@/types';

interface LogoCardProps {
  logo: Logo;
  brandName: string;
  generationId: string;
  isPro?: boolean;
}

export default function LogoCard({ logo, brandName, generationId, isPro = false }: LogoCardProps) {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = async () => {
    if (!isPro) {
      // Show upgrade prompt - in production this would open a modal
      alert('Upgrade to Pro to download high-resolution logos without watermark');
      return;
    }

    setIsDownloading(true);
    try {
      // Simulate download
      const link = document.createElement('a');
      link.href = logo.imageUrl;
      link.download = `${brandName}-${logo.style}.png`;
      link.click();
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 2000);
    } catch (error) {
      console.error('Download failed:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <>
      <div className="bg-slate-900/80 border border-slate-700/50 rounded-2xl overflow-hidden group hover:border-indigo-500/50 transition-all">
        {/* Logo Image */}
        <div className="aspect-square p-4 bg-slate-800/50 relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logo.imageUrl}
            alt={`${brandName} logo`}
            className="w-full h-full object-contain"
          />
          
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-slate-950/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <button
              onClick={() => setIsPreviewOpen(true)}
              className="p-3 bg-slate-800 hover:bg-slate-700 rounded-full text-white transition-colors"
              title="Preview"
            >
              <Eye className="h-5 w-5" />
            </button>
            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className="p-3 bg-indigo-600 hover:bg-indigo-500 rounded-full text-white transition-colors disabled:opacity-50"
              title={isPro ? 'Download' : 'Upgrade to Pro'}
            >
              {downloaded ? (
                <Check className="h-5 w-5" />
              ) : isDownloading ? (
                <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : isPro ? (
                <Download className="h-5 w-5" />
              ) : (
                <Lock className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-sm font-medium text-white truncate">{brandName}</p>
          <p className="text-xs text-slate-400 capitalize">{logo.style} style</p>
        </div>

        {/* Watermark indicator for free users */}
        {!isPro && (
          <div className="px-4 pb-4">
            <p className="text-xs text-amber-400 flex items-center gap-1">
              <Lock className="h-3 w-3" />
              Watermarked
            </p>
          </div>
        )}
      </div>

      {/* Preview Modal */}
      {isPreviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm"
          onClick={() => setIsPreviewOpen(false)}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-2xl p-8 max-w-lg w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Background toggles */}
            <div className="flex gap-2 mb-4">
              {['#0F172A', '#FFFFFF', '#1E293B', '#6366F1'].map((bg) => (
                <button
                  key={bg}
                  onClick={() => {
                    const img = document.getElementById(`preview-img-${logo.id}`);
                    if (img) img.style.backgroundColor = bg;
                  }}
                  className="w-8 h-8 rounded-full border-2 border-slate-600"
                  style={{ backgroundColor: bg }}
                />
              ))}
            </div>

            {/* Preview Image */}
            <div
              id={`preview-img-${logo.id}`}
              className="aspect-square bg-slate-800 rounded-xl p-8 mb-6 transition-colors"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logo.imageUrl}
                alt={`${brandName} logo preview`}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => setIsPreviewOpen(false)}
                className="flex-1 py-3 px-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl transition-colors"
              >
                Close
              </button>
              <button
                onClick={handleDownload}
                className={`flex-1 py-3 px-4 rounded-xl font-medium transition-colors ${
                  isPro
                    ? 'bg-indigo-600 hover:bg-indigo-500 text-white'
                    : 'bg-amber-600 hover:bg-amber-500 text-white'
                }`}
              >
                {isPro ? 'Download HD' : 'Upgrade to Pro'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
