'use client';

import { Check } from 'lucide-react';
import Link from 'next/link';
import { PricingPlan } from '@/types';

const plans: PricingPlan[] = [
  {
    name: 'Free',
    price: 0,
    period: 'month',
    features: [
      '3 logo generations per day',
      '480p download resolution',
      'Watermarked logos',
      'Basic styles',
      'Email support',
    ],
  },
  {
    name: 'Pro',
    price: 9.9,
    period: 'month',
    highlighted: true,
    features: [
      'Unlimited logo generations',
      '2K download resolution',
      'No watermarks',
      'All styles & industries',
      'Priority generation queue',
      'Commercial use license',
      'Email support',
    ],
  },
  {
    name: 'Pro Yearly',
    price: 79,
    period: 'year',
    highlighted: false,
    features: [
      'Everything in Pro',
      '2 months free',
      'Save $40 per year',
      'Priority support',
      'Early access to new features',
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Start for free. Upgrade when you need more.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative p-8 rounded-2xl border ${
                plan.highlighted
                  ? 'bg-gradient-to-b from-indigo-600/20 to-purple-600/10 border-indigo-500/50'
                  : 'bg-slate-800/50 border-slate-700'
              }`}
            >
              {plan.name === 'Pro' && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-indigo-600 rounded-full text-sm font-medium text-white">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">
                    ${plan.price}
                  </span>
                  <span className="text-slate-400">
                    /{plan.period === 'year' ? 'year' : 'month'}
                  </span>
                </div>
                {plan.period === 'year' && (
                  <p className="text-sm text-green-400 mt-1">
                    ${(plan.price / 12).toFixed(2)}/month, billed annually
                  </p>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.price === 0 ? '/auth/register' : '/auth/register?plan=pro'}
                className={`block w-full py-3 px-6 rounded-xl font-medium text-center transition-colors ${
                  plan.highlighted
                    ? 'bg-indigo-600 hover:bg-indigo-500 text-white'
                    : 'bg-slate-700 hover:bg-slate-600 text-white'
                }`}
              >
                {plan.price === 0 ? 'Get Started Free' : `Start Free Trial`}
              </Link>
            </div>
          ))}
        </div>

        {/* Guarantee Note */}
        <p className="text-center text-slate-500 mt-8">
          All plans include a 7-day money-back guarantee. No questions asked.
        </p>
      </div>
    </section>
  );
}
