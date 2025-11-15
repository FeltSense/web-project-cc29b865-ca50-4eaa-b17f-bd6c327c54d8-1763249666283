'use client';

import { Check, Sparkles } from 'lucide-react';

const features = [
  'Access to premium collections',
  'Free express shipping',
  'Priority customer support',
  'Exclusive member discounts',
  'Early access to new arrivals',
  'Personalized recommendations',
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-indigo-200 max-w-3xl mx-auto leading-relaxed">
            Join our premium membership and unlock exclusive benefits designed for savvy shoppers.
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden transform hover:scale-105 transition-all duration-300">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-center">
              <div className="flex items-center justify-center mb-4">
                <Sparkles className="w-8 h-8 text-yellow-300" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">Premium Membership</h3>
              <p className="text-indigo-100">Everything you need for the best shopping experience</p>
            </div>

            <div className="p-8">
              <div className="text-center mb-8">
                <div className="flex items-center justify-center">
                  <span className="text-5xl font-bold text-gray-900">$29</span>
                  <span className="text-gray-600 ml-2">/month</span>
                </div>
                <p className="text-gray-600 mt-2">Billed monthly, cancel anytime</p>
              </div>

              <div className="space-y-4 mb-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <div className="bg-green-100 rounded-full p-1 mr-3">
                      <Check className="w-5 h-5 text-green-600" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              <a
                href="https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center px-8 py-4 rounded-xl text-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:-translate-y-1"
              >
                Get Started Now
              </a>

              <div className="mt-6 text-center">
                <p className="text-sm text-gray-500">✓ Secure payment via Stripe</p>
                <p className="text-sm text-gray-500">✓ 30-day money-back guarantee</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}