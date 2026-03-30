'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Sparkles, 
  Download, 
  Clock, 
  Settings, 
  CreditCard, 
  LogOut,
  Zap,
  Crown,
  AlertCircle,
  Check
} from 'lucide-react';

const mockHistory = [
  { id: '1', brandName: 'TechNova', style: 'Modern', date: '2026-03-28', downloads: 2 },
  { id: '2', brandName: 'GlowBeauty', style: 'Minimal', date: '2026-03-27', downloads: 1 },
  { id: '3', brandName: 'FoodieHub', style: 'Playful', date: '2026-03-26', downloads: 3 },
  { id: '4', brandName: 'CryptoFlow', style: 'Bold', date: '2026-03-25', downloads: 1 },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<'history' | 'settings'>('history');
  
  // Mock user data - in production this would come from auth
  const user = {
    email: 'demo@logoai.studio',
    plan: 'free' as 'free' | 'pro',
    creditsRemaining: 2,
    creditsTotal: 3,
    memberSince: 'March 2026',
  };

  const isPro = user.plan === 'pro';

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">LogoAI Studio</span>
            </Link>

            <div className="flex items-center gap-4">
              {!isPro && (
                <Link
                  href="/#pricing"
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-sm font-medium rounded-lg transition-all"
                >
                  <Crown className="h-4 w-4" />
                  Upgrade to Pro
                </Link>
              )}
              <button className="p-2 text-slate-400 hover:text-white transition-colors">
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">Welcome back!</h1>
          <p className="text-slate-400">{user.email}</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Credits Card */}
          <div className={`p-6 rounded-2xl border ${isPro ? 'bg-gradient-to-br from-purple-600/20 to-indigo-600/10 border-indigo-500/30' : 'bg-slate-900 border-slate-800'}`}>
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-indigo-600/20 rounded-lg">
                <Zap className="h-5 w-5 text-indigo-400" />
              </div>
              {isPro && (
                <span className="px-2 py-1 bg-indigo-600/30 text-indigo-300 text-xs font-medium rounded-full">
                  PRO
                </span>
              )}
            </div>
            <h3 className="text-sm text-slate-400 mb-1">
              {isPro ? 'Generations' : 'Daily Credits'}
            </h3>
            <p className="text-2xl font-bold text-white">
              {isPro ? 'Unlimited' : `${user.creditsRemaining} / ${user.creditsTotal}`}
            </p>
            {!isPro && (
              <p className="text-xs text-slate-500 mt-1">Resets in 12 hours</p>
            )}
          </div>

          {/* Downloads Card */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-green-600/20 rounded-lg">
                <Download className="h-5 w-5 text-green-400" />
              </div>
            </div>
            <h3 className="text-sm text-slate-400 mb-1">Total Downloads</h3>
            <p className="text-2xl font-bold text-white">7</p>
          </div>

          {/* Member Since Card */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-purple-600/20 rounded-lg">
                <Clock className="h-5 w-5 text-purple-400" />
              </div>
            </div>
            <h3 className="text-sm text-slate-400 mb-1">Member Since</h3>
            <p className="text-2xl font-bold text-white">{user.memberSince}</p>
          </div>
        </div>

        {/* Upgrade Banner for Free Users */}
        {!isPro && (
          <div className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-indigo-600/20 to-purple-600/20 border border-indigo-500/30">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">
                  Upgrade to Pro for unlimited generations
                </h3>
                <p className="text-slate-400">
                  Get unlimited logo generations, 2K downloads, no watermarks, and more.
                </p>
              </div>
              <Link
                href="/#pricing"
                className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl transition-colors whitespace-nowrap"
              >
                <Crown className="h-4 w-4" />
                Upgrade Now
              </Link>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="border-b border-slate-800 mb-6">
          <nav className="flex gap-8">
            <button
              onClick={() => setActiveTab('history')}
              className={`pb-4 text-sm font-medium transition-colors relative ${
                activeTab === 'history'
                  ? 'text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Generation History
              {activeTab === 'history' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`pb-4 text-sm font-medium transition-colors relative ${
                activeTab === 'settings'
                  ? 'text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Account Settings
              {activeTab === 'settings' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500" />
              )}
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'history' ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
            {mockHistory.length === 0 ? (
              <div className="p-12 text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-slate-600" />
                </div>
                <h3 className="text-lg font-medium text-white mb-2">No generations yet</h3>
                <p className="text-slate-400 mb-6">Start creating logos to see your history here</p>
                <Link
                  href="/#generate"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl transition-colors"
                >
                  <Sparkles className="h-4 w-4" />
                  Create Logo
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-slate-800">
                {mockHistory.map((item) => (
                  <div key={item.id} className="p-4 flex items-center justify-between hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center">
                        <Sparkles className="h-6 w-6 text-slate-600" />
                      </div>
                      <div>
                        <p className="font-medium text-white">{item.brandName}</p>
                        <p className="text-sm text-slate-400">{item.style} style</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-sm text-slate-400">{item.date}</p>
                        <p className="text-sm text-slate-500">{item.downloads} downloads</p>
                      </div>
                      <button className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white transition-colors">
                        <Download className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Account Info */}
            <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
              <div className="flex items-center gap-3 mb-6">
                <Settings className="h-5 w-5 text-slate-400" />
                <h3 className="text-lg font-semibold text-white">Account Information</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Email</label>
                  <p className="text-white">{user.email}</p>
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Plan</label>
                  <div className="flex items-center gap-2">
                    <p className="text-white">{isPro ? 'Pro' : 'Free'}</p>
                    {!isPro && (
                      <Link href="/#pricing" className="text-sm text-indigo-400 hover:text-indigo-300">
                        Upgrade
                      </Link>
                    )}
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Member Since</label>
                  <p className="text-white">{user.memberSince}</p>
                </div>
              </div>
            </div>

            {/* Subscription */}
            <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
              <div className="flex items-center gap-3 mb-6">
                <CreditCard className="h-5 w-5 text-slate-400" />
                <h3 className="text-lg font-semibold text-white">Subscription</h3>
              </div>
              {isPro ? (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Check className="h-5 w-5 text-green-400" />
                    <p className="text-white">Pro Plan Active</p>
                  </div>
                  <p className="text-sm text-slate-400 mb-4">
                    Your subscription renews on April 28, 2026
                  </p>
                  <div className="flex gap-3">
                    <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-lg transition-colors">
                      Manage Subscription
                    </button>
                    <button className="px-4 py-2 bg-slate-800 hover:bg-red-600/20 text-red-400 text-sm font-medium rounded-lg transition-colors">
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <AlertCircle className="h-5 w-5 text-amber-400" />
                    <p className="text-white">Free Plan</p>
                  </div>
                  <p className="text-sm text-slate-400 mb-4">
                    Upgrade to Pro for unlimited generations and premium features.
                  </p>
                  <Link
                    href="/#pricing"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition-colors"
                  >
                    <Crown className="h-4 w-4" />
                    Upgrade to Pro
                  </Link>
                </div>
              )}
            </div>

            {/* Danger Zone */}
            <div className="p-6 bg-slate-900 border border-red-900/30 rounded-2xl">
              <h3 className="text-lg font-semibold text-white mb-4">Danger Zone</h3>
              <p className="text-sm text-slate-400 mb-4">
                Permanently delete your account and all associated data.
              </p>
              <button className="px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 text-sm font-medium rounded-lg transition-colors border border-red-600/30">
                Delete Account
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
