import type React from 'react';
import { useEffect } from 'react';

interface AirbnbCleaningProps {
  onNavigate: (page: string) => void;
}

const AirbnbCleaning: React.FC<AirbnbCleaningProps> = ({ onNavigate }) => {
  useEffect(() => {
    document.title = 'Airbnb Cleaning Services Niagara | Short-Term Rental Cleaning';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Professional Airbnb & vacation rental cleaning in Niagara. Fast turnovers, 5-star reviews, linen service available. Same-day service. Call +1 289 302 7192');
    }
  }, []);

  const features = [
    {
      icon: '⚡',
      title: 'Fast Turnovers',
      description: 'Quick 2-3 hour turnaround between guests'
    },
    {
      icon: '⭐',
      title: '5-Star Standards',
      description: 'Help maintain your Superhost status'
    },
    {
      icon: '📱',
      title: 'Real-Time Updates',
      description: 'Photos and status updates after each clean'
    },
    {
      icon: '🧺',
      title: 'Linen Service',
      description: 'Optional laundry and linen management'
    },
    {
      icon: '📦',
      title: 'Supply Restocking',
      description: 'We track and restock guest amenities'
    },
    {
      icon: '🔍',
      title: 'Inspection Reports',
      description: 'Detailed reports on property condition'
    }
  ];

  const checklist = [
    'Complete sanitization between guests',
    'Fresh linens and towel service',
    'Kitchen deep cleaning and restocking',
    'Bathroom sanitization and amenities',
    'Living area arrangement and staging',
    'Bedroom preparation and styling',
    'Check for damages or missing items',
    'Welcome kit setup for guests',
    'Exterior entrance cleaning',
    'Trash removal and recycling'
  ];

  const pricingTiers = [
    {
      type: 'Studio/1BR',
      price: '$60-80',
      time: '1.5-2 hours',
      includes: ['Full clean', 'Linen change', 'Restocking']
    },
    {
      type: '2-3 BR',
      price: '$90-130',
      time: '2-3 hours',
      includes: ['Full clean', 'All linens', 'Full restock', 'Inspection']
    },
    {
      type: '4+ BR',
      price: '$150+',
      time: '3-4 hours',
      includes: ['Deep clean', 'All services', 'Priority support', 'Damage report']
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600 via-red-600 to-pink-600 opacity-95"></div>
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-white/20">
              <span className="text-white font-semibold">🏠 Airbnb & Short-Term Rental Experts</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
              Professional Airbnb Cleaning Services in Niagara
            </h1>
            <p className="text-xl text-orange-100 mb-8 leading-relaxed">
              Keep your vacation rental spotless and guest-ready. Fast turnovers,
              5-star cleanliness standards, and reliable service for Superhosts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => window.open('/get-quote', '_blank')}
                className="px-8 py-4 bg-white text-orange-600 rounded-xl hover:bg-orange-50 transition-all font-bold text-lg shadow-lg transform hover:scale-105"
              >
                Get Instant Quote →
              </button>
              <a
                href="tel:+12893027192"
                className="px-8 py-4 border-2 border-white text-white rounded-xl hover:bg-white hover:text-orange-600 transition-all font-bold text-lg"
              >
                📞 Same-Day Service
              </a>
            </div>
            <div className="mt-12 grid grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <div className="text-2xl font-bold text-white">500+</div>
                <div className="text-orange-200 text-sm">Properties Managed</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <div className="text-2xl font-bold text-white">4.9★</div>
                <div className="text-orange-200 text-sm">Host Rating</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <div className="text-2xl font-bold text-white">2hr</div>
                <div className="text-orange-200 text-sm">Avg Turnover</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Why Superhosts Choose VIP Cleaning Squad
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Everything you need to maintain 5-star reviews and maximize bookings
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-orange-50 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all">
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cleaning Checklist */}
      <section className="py-20 px-4 bg-gradient-to-br from-orange-50 to-pink-50">
        <div className="container mx-auto">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-slate-900 mb-4">
                Our Comprehensive Airbnb Cleaning Checklist
              </h2>
              <p className="text-xl text-slate-600">
                Every detail matters for 5-star reviews
              </p>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="grid md:grid-cols-2 gap-6">
                {checklist.map((item, index) => (
                  <div key={index} className="flex items-center">
                    <div className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">
                      <span className="text-xs">✓</span>
                    </div>
                    <span className="text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-6 bg-orange-50 rounded-lg">
                <p className="text-orange-800 font-semibold">
                  💡 Pro Tip: We photograph each room after cleaning and send you a complete report,
                  so you always know your property is guest-ready!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Transparent Pricing for Every Property Size
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              No hidden fees, just honest pricing based on your property
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingTiers.map((tier, index) => (
              <div key={index} className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-orange-500 hover:shadow-2xl transition-all">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{tier.type}</h3>
                <div className="text-3xl font-bold text-orange-600 mb-2">{tier.price}</div>
                <div className="text-sm text-slate-500 mb-6">{tier.time}</div>
                <div className="border-t pt-6">
                  <p className="font-semibold text-slate-900 mb-3">Includes:</p>
                  <ul className="space-y-2">
                    {tier.includes.map((item, idx) => (
                      <li key={idx} className="flex items-center text-slate-700">
                        <span className="text-green-500 mr-2">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  onClick={() => onNavigate('get-quote')}
                  className="w-full mt-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-all font-semibold"
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 px-4 bg-gradient-to-br from-slate-50 to-orange-50">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center mb-4">
                {[1,2,3,4,5].map((star) => (
                  <svg key={star} className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-lg text-slate-700 mb-6 italic">
                "I run three Airbnb properties and VIP handles all the turnovers. They're incredibly efficient -
                properties are guest-ready in hours. They even restock supplies and report any maintenance issues.
                Worth every penny!"
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-900">Ahmad Hassan</div>
                  <div className="text-slate-600">Superhost, 3 Properties</div>
                  <div className="text-sm text-slate-500">Niagara Falls</div>
                </div>
                <div className="bg-orange-100 px-4 py-2 rounded-lg">
                  <div className="text-orange-800 font-bold">Superhost</div>
                  <div className="text-orange-600 text-sm">Since 2021</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Serving Vacation Rentals Across Niagara
          </h2>
          <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto">
            Fast, reliable turnover service wherever your property is located
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Niagara Falls', 'Niagara-on-the-Lake', 'St. Catharines', 'Welland', 'Crystal Beach', 'Port Colborne', 'Fort Erie', 'Thorold'].map((city) => (
              <span key={city} className="bg-orange-100 text-orange-800 px-4 py-2 rounded-full font-semibold">
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-orange-600 to-pink-600">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Streamline Your Airbnb Turnovers?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Join 500+ hosts who trust us with their properties. Same-day service available.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('get-quote')}
              className="px-8 py-4 bg-white text-orange-600 rounded-xl hover:bg-orange-50 transition-all font-bold text-lg shadow-lg transform hover:scale-105"
            >
              Get Your Quote Now
            </button>
            <a
              href="tel:+12893027192"
              className="px-8 py-4 border-2 border-white text-white rounded-xl hover:bg-white hover:text-orange-600 transition-all font-bold text-lg"
            >
              Call +1 289 302 7192
            </a>
          </div>
          <p className="text-orange-200 mt-6">
            ⚡ Emergency turnovers available 24/7
          </p>
        </div>
      </section>
    </div>
  );
};

export default AirbnbCleaning;
