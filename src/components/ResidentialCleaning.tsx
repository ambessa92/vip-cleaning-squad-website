import type React from 'react';
import { useState, useEffect } from 'react';

interface ResidentialCleaningProps {
  onNavigate: (page: string) => void;
}

const ResidentialCleaning: React.FC<ResidentialCleaningProps> = ({ onNavigate }) => {
  useEffect(() => {
    document.title = 'Residential House Cleaning Services Niagara | VIP Cleaning Squad';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Professional house cleaning services in Niagara. Weekly, bi-weekly, monthly cleaning. Eco-friendly products. Bonded & insured. Call +1 289 302 7192');
    }
  }, []);

  const [selectedPackage, setSelectedPackage] = useState('standard');

  const packages = [
    {
      id: 'basic',
      name: 'Basic Clean',
      price: 'From $80',
      duration: '2-3 hours',
      features: [
        'Living areas dusting & vacuuming',
        'Kitchen surfaces & appliances',
        'Bathroom cleaning & sanitization',
        'Floor mopping',
        'Trash removal'
      ],
      best: false
    },
    {
      id: 'standard',
      name: 'Standard Clean',
      price: 'From $120',
      duration: '3-4 hours',
      features: [
        'Everything in Basic Clean',
        'Bedroom cleaning & bed making',
        'Window sills & baseboards',
        'Mirror & glass cleaning',
        'Light switches & door handles',
        'Inside microwave & oven exterior'
      ],
      best: true
    },
    {
      id: 'deep',
      name: 'Deep Clean',
      price: 'From $200',
      duration: '4-6 hours',
      features: [
        'Everything in Standard Clean',
        'Inside oven & refrigerator',
        'Cabinet fronts & interiors',
        'Light fixture cleaning',
        'Wall washing',
        'Detailed baseboard cleaning',
        'Under furniture cleaning'
      ],
      best: false
    }
  ];

  const frequencies = [
    { type: 'Weekly', discount: '20% off', description: 'Perfect for busy families' },
    { type: 'Bi-Weekly', discount: '15% off', description: 'Most popular choice' },
    { type: 'Monthly', discount: '10% off', description: 'Great for maintenance' },
    { type: 'One-Time', discount: 'No contract', description: 'Spring cleaning or special events' }
  ];

  const roomTypes = [
    { name: 'Kitchen', icon: '🍳', tasks: ['Countertops', 'Appliances', 'Sink', 'Floor', 'Cabinet fronts'] },
    { name: 'Bathrooms', icon: '🚿', tasks: ['Toilet', 'Shower/Tub', 'Sink', 'Mirror', 'Floor'] },
    { name: 'Bedrooms', icon: '🛏️', tasks: ['Dusting', 'Vacuuming', 'Bed making', 'Surface cleaning'] },
    { name: 'Living Areas', icon: '🛋️', tasks: ['Dusting', 'Vacuuming', 'Surface cleaning', 'Cushion fluffing'] }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-800 via-teal-800 to-blue-800 opacity-95"></div>
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-white/20">
              <span className="text-white font-semibold">🏠 Residential Cleaning Experts</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
              Professional House Cleaning Services in Niagara
            </h1>
            <p className="text-xl text-green-100 mb-8 leading-relaxed">
              Come home to a spotless house every time. Our professional cleaners deliver
              consistent, reliable residential cleaning services you can trust.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('get-quote')}
                className="px-8 py-4 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-all font-bold text-lg shadow-lg transform hover:scale-105"
              >
                Get Your Free Quote →
              </button>
              <a
                href="tel:+12893027192"
                className="px-8 py-4 border-2 border-white text-white rounded-xl hover:bg-white hover:text-green-800 transition-all font-bold text-lg"
              >
                📞 +1 289 302 7192
              </a>
            </div>
            <div className="mt-12 flex flex-wrap justify-center gap-8 text-white">
              <div className="flex items-center">
                <span className="text-green-300 mr-2">✓</span>
                <span>Eco-Friendly Products</span>
              </div>
              <div className="flex items-center">
                <span className="text-green-300 mr-2">✓</span>
                <span>Bonded & Insured</span>
              </div>
              <div className="flex items-center">
                <span className="text-green-300 mr-2">✓</span>
                <span>Satisfaction Guaranteed</span>
              </div>
              <div className="flex items-center">
                <span className="text-green-300 mr-2">✓</span>
                <span>Trusted Since 2019</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cleaning Packages */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Choose Your Cleaning Package
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Flexible packages designed to fit your needs and budget
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative rounded-2xl p-8 transition-all transform hover:scale-105 ${
                  pkg.best
                    ? 'bg-gradient-to-br from-green-500 to-teal-600 text-white shadow-2xl'
                    : 'bg-white border-2 border-gray-200 hover:border-green-500 shadow-lg'
                }`}
              >
                {pkg.best && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-yellow-400 text-green-900 px-4 py-1 rounded-full text-sm font-bold">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                <h3 className={`text-2xl font-bold mb-2 ${pkg.best ? 'text-white' : 'text-slate-900'}`}>
                  {pkg.name}
                </h3>
                <div className={`text-3xl font-bold mb-2 ${pkg.best ? 'text-white' : 'text-green-600'}`}>
                  {pkg.price}
                </div>
                <div className={`text-sm mb-6 ${pkg.best ? 'text-green-100' : 'text-slate-500'}`}>
                  {pkg.duration}
                </div>
                <ul className="space-y-3">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className={`flex items-start ${pkg.best ? 'text-white' : 'text-slate-700'}`}>
                      <span className={`mr-2 ${pkg.best ? 'text-green-200' : 'text-green-500'}`}>✓</span>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => {
                    setSelectedPackage(pkg.id);
                    onNavigate('get-quote');
                  }}
                  className={`w-full mt-8 py-3 rounded-lg font-semibold transition-all ${
                    pkg.best
                      ? 'bg-white text-green-600 hover:bg-green-50'
                      : 'bg-green-500 text-white hover:bg-green-600'
                  }`}
                >
                  Select Package
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frequency Options */}
      <section className="py-20 px-4 bg-gradient-to-br from-green-50 to-teal-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Save with Regular Cleaning
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              The more frequently we clean, the more you save
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {frequencies.map((freq, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all">
                <div className="text-2xl font-bold text-slate-900 mb-2">{freq.type}</div>
                <div className="text-green-600 font-semibold mb-3">{freq.discount}</div>
                <p className="text-slate-600">{freq.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Clean */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              What We Clean in Your Home
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Comprehensive cleaning for every room in your house
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {roomTypes.map((room, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-green-50 rounded-xl p-6 shadow-lg">
                <div className="text-4xl mb-4">{room.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{room.name}</h3>
                <ul className="space-y-2">
                  {room.tasks.map((task, idx) => (
                    <li key={idx} className="flex items-center text-slate-700">
                      <span className="text-green-500 mr-2 text-sm">✓</span>
                      <span className="text-sm">{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 bg-gradient-to-br from-slate-50 to-green-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Why Families Trust VIP Cleaning Squad
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🌿</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Eco-Friendly</h3>
              <p className="text-slate-600">Safe, non-toxic products that protect your family and pets</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🛡️</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Trusted & Insured</h3>
              <p className="text-slate-600">Fully bonded, insured, and background-checked cleaners</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⭐</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Satisfaction Guaranteed</h3>
              <p className="text-slate-600">Not happy? We'll return and make it right, free of charge</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl p-8 shadow-lg">
            <div className="flex items-center mb-4">
              {[1,2,3,4,5].map((star) => (
                <svg key={star} className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-lg text-slate-700 mb-6 italic">
              "I'm a busy single mom and VIP has been a lifesaver. They work around my chaotic schedule
              and always accommodate last-minute changes. The same team comes each time, so my kids are
              comfortable with them. Truly grateful!"
            </p>
            <div>
              <div className="font-bold text-slate-900">Nicole Chang</div>
              <div className="text-slate-600">Weekly Cleaning Client</div>
              <div className="text-sm text-slate-500">Grimsby, ON</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-green-600 to-teal-600">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready for a Cleaner, Healthier Home?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of happy families across Niagara. Get your free quote in 60 seconds.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('get-quote')}
              className="px-8 py-4 bg-white text-green-600 rounded-xl hover:bg-green-50 transition-all font-bold text-lg shadow-lg transform hover:scale-105"
            >
              Get Your Free Quote
            </button>
            <a
              href="tel:+12893027192"
              className="px-8 py-4 border-2 border-white text-white rounded-xl hover:bg-white hover:text-green-600 transition-all font-bold text-lg"
            >
              Call +1 289 302 7192
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResidentialCleaning;
