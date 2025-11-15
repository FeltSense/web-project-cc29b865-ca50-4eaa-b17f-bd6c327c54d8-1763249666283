'use client';

import { ShoppingCart, Truck, Shield, Headphones } from 'lucide-react';

const services = [
  {
    icon: ShoppingCart,
    title: 'Curated Collections',
    description: 'Hand-picked products from trusted brands, ensuring quality and style in every item we offer. Experience shopping made simple.',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Get your orders delivered quickly with our express shipping options. Track every step of your package journey in real-time.',
  },
  {
    icon: Shield,
    title: 'Secure Shopping',
    description: 'Shop with confidence knowing your data is protected with industry-leading security measures and encrypted transactions.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Our dedicated customer service team is always ready to assist you with any questions or concerns you may have.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Why Choose Us
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We provide exceptional retail services that put your needs first. Discover what makes us different.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="bg-indigo-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors duration-300">
                  <Icon className="w-8 h-8 text-indigo-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}