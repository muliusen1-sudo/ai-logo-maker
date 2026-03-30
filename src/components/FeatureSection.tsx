import { Zap, Shield, Palette, Clock, Download, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Generate professional logos in seconds. No design skills required.',
  },
  {
    icon: Sparkles,
    title: 'AI-Powered',
    description: 'Powered by advanced AI that understands design principles and brand aesthetics.',
  },
  {
    icon: Palette,
    title: 'Unique Styles',
    description: 'Choose from multiple styles to match your brand personality.',
  },
  {
    icon: Shield,
    title: 'Commercial Use',
    description: 'All generated logos are cleared for commercial use. No attribution required.',
  },
  {
    icon: Clock,
    title: 'Save Time',
    description: 'Get your logo in 10 seconds instead of weeks. Skip the back-and-forth.',
  },
  {
    icon: Download,
    title: 'High Resolution',
    description: 'Download in PNG and SVG formats. Perfect for web and print.',
  },
];

export default function FeatureSection() {
  return (
    <section id="features" className="py-24 bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Why Choose LogoAI Studio?
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Everything you need to create a professional brand identity, without the designer price tag.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl hover:border-indigo-500/50 transition-colors"
            >
              <div className="w-12 h-12 bg-indigo-600/20 rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-indigo-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-slate-400">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-white mb-2">10s</div>
            <div className="text-slate-400">Average generation time</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-white mb-2">50K+</div>
            <div className="text-slate-400">Logos generated</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-white mb-2">99.9%</div>
            <div className="text-slate-400">Uptime</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-white mb-2">4.9/5</div>
            <div className="text-slate-400">User satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  );
}
