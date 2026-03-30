import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LogoGenerator from '@/components/LogoGenerator';
import FeatureSection from '@/components/FeatureSection';
import Pricing from '@/components/Pricing';
import { Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-32 overflow-hidden">
          {/* Background Effects */}
          <div className="absolute inset-0 bg-grid-pattern" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-indigo-600/20 rounded-full blur-[120px] -translate-y-1/2" />
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px]" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600/20 border border-indigo-500/30 rounded-full text-sm text-indigo-300 mb-8">
                <Sparkles className="h-4 w-4" />
                Powered by Advanced AI
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Create stunning logos{' '}
                <span className="gradient-text">in seconds</span>
              </h1>

              {/* Subheadline */}
              <p className="text-lg sm:text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
                Input your brand name, pick an industry and style, and let our AI generate 
                professional logos you&apos;ll love. No design skills needed.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="#generate"
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2 group"
                >
                  Start Creating Free
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <Link
                  href="#pricing"
                  className="w-full sm:w-auto px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-xl transition-colors"
                >
                  View Pricing
                </Link>
              </div>

              {/* Trust Indicators */}
              <p className="text-sm text-slate-500 mt-6">
                No credit card required • 3 free logos daily • Cancel anytime
              </p>
            </div>

            {/* Logo Generator */}
            <div id="generate" className="max-w-4xl mx-auto">
              <LogoGenerator />
            </div>

            {/* Social Proof */}
            <div className="mt-16 text-center">
              <p className="text-sm text-slate-500 mb-4">Trusted by entrepreneurs worldwide</p>
              <div className="flex items-center justify-center gap-8 opacity-50 grayscale">
                {/* Placeholder logos - in production these would be real company logos */}
                <span className="text-xl font-bold text-slate-400">TechStart</span>
                <span className="text-xl font-bold text-slate-400">GlowUp</span>
                <span className="text-xl font-bold text-slate-400">Nexus</span>
                <span className="text-xl font-bold text-slate-400">Bloom</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <FeatureSection />

        {/* How It Works */}
        <section className="py-24 bg-slate-950">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                How It Works
              </h2>
              <p className="text-lg text-slate-400">
                Three simple steps to your perfect logo
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: '01',
                  title: 'Enter Your Brand',
                  description: 'Type your brand name and select your industry.',
                },
                {
                  step: '02',
                  title: 'Choose a Style',
                  description: 'Pick from minimalist, modern, playful, and more.',
                },
                {
                  step: '03',
                  title: 'Generate & Download',
                  description: 'Get 4 unique logo options and download your favorite.',
                },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="text-6xl font-bold text-indigo-600/30 mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-slate-400">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <Pricing />

        {/* FAQ Preview */}
        <section className="py-24 bg-slate-900">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-6">
              {[
                {
                  q: 'Can I use the logos commercially?',
                  a: 'Yes! All logos generated with LogoAI Studio come with a commercial use license. Use them on your website, products, marketing materials, and more.',
                },
                {
                  q: 'What file formats do I get?',
                  a: 'Pro users get PNG (high resolution) and SVG (vector) formats. Free users get PNG at 480p.',
                },
                {
                  q: 'Can I edit the logos after generation?',
                  a: 'The logo editor is coming soon! For now, you can regenerate with different styles until you find your perfect match.',
                },
                {
                  q: 'What happens if I cancel my subscription?',
                  a: 'You keep access until your billing period ends. Downloaded logos remain yours to use.',
                },
              ].map((faq, i) => (
                <div
                  key={i}
                  className="p-6 bg-slate-800/50 border border-slate-700 rounded-xl"
                >
                  <h3 className="text-lg font-medium text-white mb-2">{faq.q}</h3>
                  <p className="text-slate-400">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-r from-indigo-600 to-purple-600">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to create your brand identity?
            </h2>
            <p className="text-xl text-white/80 mb-8">
              Join thousands of entrepreneurs who trust LogoAI Studio for their branding needs.
            </p>
            <Link
              href="#generate"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-slate-100 transition-colors"
            >
              Get Started Free
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
