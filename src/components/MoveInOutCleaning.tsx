import type React from 'react';
import { useEffect, useState } from 'react';

interface MoveInOutCleaningProps {
  onNavigate: (page: string) => void;
}

const MoveInOutCleaning: React.FC<MoveInOutCleaningProps> = ({ onNavigate }) => {
  useEffect(() => {
    document.title = 'Move In/Out Cleaning Services Niagara | End of Lease Cleaning';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Professional move-in/move-out cleaning in Niagara. End of lease deep cleaning, deposit recovery guarantee. Same-day service. Call +1 289 302 7192');
    }
  }, []);

  const [selectedService, setSelectedService] = useState<'move-out' | 'move-in'>('move-out');

  const services = {
    'move-out': {
      title: 'Move-Out Cleaning',
      description: 'Leave your old home spotless for the next occupants',
      features: [
        'Deep clean all rooms',
        'Inside appliances cleaning',
        'Cabinet interior cleaning',
        'Wall washing & spot removal',
        'Light fixture cleaning',
        'Window & blind cleaning',
        'Baseboard detailing',
        'Carpet vacuuming',
        'Deposit recovery guarantee'
      ]
    },
    'move-in': {
      title: 'Move-In Cleaning',
      description: 'Start fresh in your new home with a deep clean',
      features: [
        'Complete sanitization',
        'Kitchen deep clean',
        'Bathroom disinfection',
        'Closet & cabinet cleaning',
        'Air vent cleaning',
        'Window cleaning',
        'Floor deep cleaning',
        'Appliance sanitization',
        'Fresh home guarantee'
      ]
    }
  };

  const processSteps = [
    {
      step: '1',
      title: 'Book Online or Call',
      description: 'Schedule your cleaning for your moving day',
      icon: '📅'
    },
    {
      step: '2',
      title: 'We Deep Clean',
      description: 'Our team performs thorough move cleaning',
      icon: '🧹'
    },
    {
      step: '3',
      title: 'Final Inspection',
      description: 'We ensure everything meets standards',
      icon: '✅'
    },
    {
      step: '4',
      title: 'Get Your Deposit',
      description: 'Pass inspection and recover your deposit',
      icon: '💰'
    }
  ];

  const checklist = {
    kitchen: [
      'Oven interior deep clean',
      'Refrigerator inside & behind',
      'Dishwasher cleaning',
      'Cabinets inside & out',
      'Countertops & backsplash',
      'Sink & fixtures polish'
    ],
    bathrooms: [
      'Toilet complete sanitization',
      'Tub/shower scrubbing',
      'Tile & grout cleaning',
      'Mirror & fixtures polish',
      'Cabinet cleaning',
      'Floor deep clean'
    ],
    bedrooms: [
      'Closet interior cleaning',
      'Window sill & tracks',
      'Baseboard detailing',
      'Light fixture cleaning',
      'Wall spot cleaning',
      'Floor edges & corners'
    ],
    living: [
      'All surface dusting',
      'Window & blind cleaning',
      'Carpet deep vacuuming',
      'Wall washing',
      'Door & frame cleaning',
      'Switch plate cleaning'
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-800 via-blue-800 to-purple-800 opacity-95"></div>
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-white/20">
              <span className="text-white font-semibold">📦 Moving Cleaning Specialists</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
              Professional Move-In & Move-Out Cleaning in Niagara
            </h1>
            <p className="text-xl text-indigo-100 mb-8 leading-relaxed">
              Moving is stressful enough. Let us handle the deep cleaning so you can focus on your move.
              Deposit recovery guarantee for move-out cleaning.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => window.open('/get-quote', '_blank')}
                className="px-8 py-4 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600 transition-all font-bold text-lg shadow-lg transform hover:scale-105"
              >
                Get Instant Quote →
              </button>
              <a
                href="tel:+12893027192"
                className="px-8 py-4 border-2 border-white text-white rounded-xl hover:bg-white hover:text-indigo-800 transition-all font-bold text-lg"
              >
                📞 Emergency Service
              </a>
            </div>
            <div className="mt-12 flex flex-wrap justify-center gap-6 text-white">
              <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <span className="text-green-300 mr-2">✓</span>
                <span>Deposit Recovery Guarantee</span>
              </div>
              <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <span className="text-green-300 mr-2">✓</span>
                <span>Same-Day Service</span>
              </div>
              <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <span className="text-green-300 mr-2">✓</span>
                <span>Landlord Approved</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Toggle */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Choose Your Moving Service
            </h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-center mb-8">
              <div className="bg-gray-100 rounded-xl p-1 inline-flex">
                <button
                  onClick={() => setSelectedService('move-out')}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                    selectedService === 'move-out'
                      ? 'bg-indigo-600 text-white'
                      : 'text-gray-600 hover:text-indigo-600'
                  }`}
                >
                  Move-Out Cleaning
                </button>
                <button
                  onClick={() => setSelectedService('move-in')}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                    selectedService === 'move-in'
                      ? 'bg-indigo-600 text-white'
                      : 'text-gray-600 hover:text-indigo-600'
                  }`}
                >
                  Move-In Cleaning
                </button>
              </div>
            </div>
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                {services[selectedService].title}
              </h3>
              <p className="text-lg text-slate-600 mb-6">
                {services[selectedService].description}
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {services[selectedService].features.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    <span className="text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 px-4 bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Simple 4-Step Process
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              From booking to deposit recovery, we make it easy
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-white rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <span className="text-3xl">{step.icon}</span>
                </div>
                <div className="bg-indigo-600 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-3">
                  {step.step}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Checklist */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Our Complete Move Cleaning Checklist
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Every detail covered to ensure you pass inspection
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {Object.entries(checklist).map(([room, tasks]) => (
              <div key={room} className="bg-gradient-to-br from-white to-indigo-50 rounded-xl p-6 shadow-lg">
                <h3 className="text-xl font-bold text-slate-900 mb-4 capitalize">
                  {room === 'living' ? 'Living Areas' : room}
                </h3>
                <ul className="space-y-2">
                  {tasks.map((task, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-green-500 mr-2 mt-1 text-sm">✓</span>
                      <span className="text-sm text-slate-700">{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-4 bg-gradient-to-br from-slate-50 to-indigo-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Transparent Moving Cleaning Prices
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Fair pricing based on property size, not surprises
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <table className="w-full">
                <thead className="bg-indigo-600 text-white">
                  <tr>
                    <th className="text-left p-4">Property Size</th>
                    <th className="text-center p-4">Move-Out</th>
                    <th className="text-center p-4">Move-In</th>
                    <th className="text-center p-4">Time</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="p-4 font-semibold">Studio/1 BR</td>
                    <td className="text-center p-4">$180-220</td>
                    <td className="text-center p-4">$160-200</td>
                    <td className="text-center p-4">3-4 hrs</td>
                  </tr>
                  <tr className="border-b bg-gray-50">
                    <td className="p-4 font-semibold">2 BR</td>
                    <td className="text-center p-4">$240-300</td>
                    <td className="text-center p-4">$220-280</td>
                    <td className="text-center p-4">4-5 hrs</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4 font-semibold">3 BR</td>
                    <td className="text-center p-4">$320-400</td>
                    <td className="text-center p-4">$300-380</td>
                    <td className="text-center p-4">5-6 hrs</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="p-4 font-semibold">4+ BR</td>
                    <td className="text-center p-4">$400+</td>
                    <td className="text-center p-4">$380+</td>
                    <td className="text-center p-4">6+ hrs</td>
                  </tr>
                </tbody>
              </table>
              <div className="p-6 bg-indigo-50">
                <p className="text-indigo-800 font-semibold">
                  💡 All prices include supplies and equipment. Add carpet cleaning for $50 per room.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto">
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-4">
                {[1,2,3,4,5].map((star) => (
                  <svg key={star} className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-lg text-slate-700 mb-6 italic">
                "As a property manager with 15 rental units, I need reliable cleaning between tenants.
                VIP has never let me down. They're always available, even on short notice, and their
                work passes every inspection. They're my go-to cleaning service."
              </p>
              <div>
                <div className="font-bold text-slate-900">Robert Kim</div>
                <div className="text-slate-600">Property Manager</div>
                <div className="text-sm text-slate-500">St. Catharines</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Moving Soon? Book Your Cleaning Today
          </h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Don't risk losing your deposit. Professional move cleaning that passes every inspection.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('get-quote')}
              className="px-8 py-4 bg-white text-indigo-600 rounded-xl hover:bg-indigo-50 transition-all font-bold text-lg shadow-lg transform hover:scale-105"
            >
              Book Move Cleaning
            </button>
            <a
              href="tel:+12893027192"
              className="px-8 py-4 border-2 border-white text-white rounded-xl hover:bg-white hover:text-indigo-600 transition-all font-bold text-lg"
            >
              Call +1 289 302 7192
            </a>
          </div>
          <p className="text-indigo-200 mt-6">
            🔒 Deposit recovery guarantee on all move-out cleanings
          </p>
        </div>
      </section>
    </div>
  );
};

export default MoveInOutCleaning;
