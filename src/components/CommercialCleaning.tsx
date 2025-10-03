import type React from 'react';
import { useState, useEffect } from 'react';

interface CommercialCleaningProps {
  onNavigate: (page: string) => void;
}

const CommercialCleaning: React.FC<CommercialCleaningProps> = ({ onNavigate }) => {
  useEffect(() => {
    document.title = 'Commercial Cleaning Services Niagara | VIP Cleaning Squad';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Professional commercial cleaning services in Niagara. Office cleaning, retail stores, medical facilities, warehouses. Licensed & insured. Call +1 289 302 7192');
    }
  }, []);

  const [selectedTestimonial, setSelectedTestimonial] = useState(0);

  const commercialTestimonials = [
    {
      name: 'Marcus Thompson',
      business: 'Auto Dealership',
      text: 'Our auto dealership showroom has never looked better! VIP\'s team knows how to make glass and chrome sparkle.',
      location: 'St. Catharines'
    },
    {
      name: 'David Patel',
      business: 'Medical Clinic',
      text: 'Our medical clinic requires strict adherence to health regulations. VIP exceeds these standards every time.',
      location: 'Thorold'
    },
    {
      name: 'William Scott',
      business: 'Warehouse Manager',
      text: 'We manage a 50,000 sq ft warehouse and VIP handles it brilliantly. They work efficiently overnight.',
      location: 'Welland'
    }
  ];

  const services = [
    {
      icon: '🏢',
      title: 'Office Cleaning',
      description: 'Daily, weekly, or monthly office cleaning tailored to your schedule',
      features: ['Workspace sanitization', 'Trash removal', 'Kitchen cleaning', 'Restroom maintenance']
    },
    {
      icon: '🏬',
      title: 'Retail Cleaning',
      description: 'Keep your retail space spotless and inviting for customers',
      features: ['Floor maintenance', 'Window cleaning', 'Display cleaning', 'After-hours service']
    },
    {
      icon: '🏥',
      title: 'Medical Facility',
      description: 'Specialized cleaning meeting healthcare standards',
      features: ['Hospital-grade disinfection', 'Biohazard disposal', 'HIPAA compliance', 'CDC guidelines']
    },
    {
      icon: '🏭',
      title: 'Industrial Cleaning',
      description: 'Heavy-duty cleaning for warehouses and factories',
      features: ['Equipment cleaning', 'High-ceiling dusting', 'Floor scrubbing', 'Safety compliance']
    },
    {
      icon: '🍽️',
      title: 'Restaurant Cleaning',
      description: 'Keep your restaurant pristine and health-code compliant',
      features: ['Kitchen deep cleaning', 'Dining area sanitization', 'Grease trap cleaning', 'Hood cleaning']
    },
    {
      icon: '🏫',
      title: 'Educational Facilities',
      description: 'Safe, clean environments for students and staff',
      features: ['Classroom sanitization', 'Gymnasium cleaning', 'Cafeteria maintenance', 'Safe products']
    }
  ];

  const benefits = [
    {
      title: 'Increase Productivity',
      description: 'A clean workspace boosts employee morale and productivity by up to 15%',
      stat: '15%',
      label: 'Productivity Boost'
    },
    {
      title: 'Reduce Sick Days',
      description: 'Regular sanitization reduces employee sick days by 30%',
      stat: '30%',
      label: 'Fewer Sick Days'
    },
    {
      title: 'Save Money',
      description: 'Professional cleaning extends equipment and furniture life by 50%',
      stat: '50%',
      label: 'Longer Asset Life'
    },
    {
      title: 'Impress Clients',
      description: '95% of customers judge businesses by cleanliness',
      stat: '95%',
      label: 'Customer Impression'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 opacity-95"></div>
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-white/20">
              <span className="text-white font-semibold">🏢 Commercial Cleaning Experts</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
              Professional Commercial Cleaning Services in Niagara
            </h1>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Keep your business spotless with our reliable, professional commercial cleaning services.
              Serving offices, retail stores, medical facilities, and more across the Niagara region.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('get-quote')}
                className="px-8 py-4 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-all font-bold text-lg shadow-lg transform hover:scale-105"
              >
                Get Free Commercial Quote →
              </button>
              <a
                href="tel:+12893027192"
                className="px-8 py-4 border-2 border-white text-white rounded-xl hover:bg-white hover:text-blue-900 transition-all font-bold text-lg"
              >
                📞 +1 289 302 7192
              </a>
            </div>
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <div className="text-3xl font-bold text-white">500+</div>
                <div className="text-blue-200">Businesses Served</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <div className="text-3xl font-bold text-white">24/7</div>
                <div className="text-blue-200">Available Service</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <div className="text-3xl font-bold text-white">100%</div>
                <div className="text-blue-200">Satisfaction Rate</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <div className="text-3xl font-bold text-white">5★</div>
                <div className="text-blue-200">Google Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Our Commercial Cleaning Services
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Tailored cleaning solutions for every type of commercial space
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-blue-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-slate-700">
                      <span className="text-green-500 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Why Businesses Choose VIP Cleaning Squad
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Investing in professional commercial cleaning delivers measurable results
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all">
                  <div className="text-5xl font-bold text-blue-600 mb-2">{benefit.stat}</div>
                  <div className="text-sm text-slate-500 mb-4">{benefit.label}</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{benefit.title}</h3>
                  <p className="text-slate-600">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              What Our Commercial Clients Say
            </h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                {[1,2,3,4,5].map((star) => (
                  <svg key={star} className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-lg text-slate-700 mb-6 italic">
                "{commercialTestimonials[selectedTestimonial].text}"
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-900">{commercialTestimonials[selectedTestimonial].name}</div>
                  <div className="text-slate-600">{commercialTestimonials[selectedTestimonial].business}</div>
                  <div className="text-sm text-slate-500">{commercialTestimonials[selectedTestimonial].location}</div>
                </div>
                <div className="flex space-x-2">
                  {commercialTestimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedTestimonial(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === selectedTestimonial ? 'bg-blue-600 w-8' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 px-4 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Commercial Cleaning Across Niagara
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Serving businesses throughout the entire Niagara region
            </p>
          </div>
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {['St. Catharines', 'Niagara Falls', 'Welland', 'Thorold', 'Lincoln', 'Grimsby', 'Pelham', 'Niagara-on-the-Lake'].map((city) => (
              <div key={city} className="bg-white rounded-lg p-4 text-center shadow hover:shadow-lg transition-all">
                <div className="font-semibold text-slate-900">{city}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Business Space?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Get a free commercial cleaning quote today. No obligations, just honest pricing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('get-quote')}
              className="px-8 py-4 bg-white text-blue-600 rounded-xl hover:bg-blue-50 transition-all font-bold text-lg shadow-lg transform hover:scale-105"
            >
              Get Your Free Quote
            </button>
            <a
              href="tel:+12893027192"
              className="px-8 py-4 border-2 border-white text-white rounded-xl hover:bg-white hover:text-blue-600 transition-all font-bold text-lg"
            >
              Call +1 289 302 7192
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CommercialCleaning;
