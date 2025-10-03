import type React from 'react';
import { useState } from 'react';

interface FAQProps {
  onNavigate: (page: string) => void;
}

interface FAQItem {
  question: string;
  answer: string;
  category: 'general' | 'pricing' | 'booking' | 'services' | 'policies';
}

const faqData: FAQItem[] = [
  // General Questions
  {
    category: 'general',
    question: 'What areas do you serve?',
    answer: 'We serve the entire Niagara region including St. Catharines, Niagara Falls, Welland, Grimsby, Lincoln, Thorold, Pelham, and Niagara-on-the-Lake. We typically service within a 50km radius of St. Catharines.'
  },
  {
    category: 'general',
    question: 'Are you insured and bonded?',
    answer: 'Yes, VIP Cleaning Squad is fully insured and bonded. We carry comprehensive liability insurance and all our team members are background checked for your peace of mind.'
  },
  {
    category: 'general',
    question: 'Do I need to be home during the cleaning?',
    answer: 'No, you don\'t need to be home. Many of our clients provide us with keys or garage codes. We\'re fully insured and bonded, and our team is thoroughly background-checked and trained.'
  },
  {
    category: 'general',
    question: 'What if I\'m not satisfied with the cleaning?',
    answer: 'We offer a 100% satisfaction guarantee. If you\'re not completely happy with our service, we\'ll return within 24 hours to make it right at no additional cost.'
  },

  // Pricing Questions
  {
    category: 'pricing',
    question: 'How much does cleaning cost?',
    answer: 'Our residential cleaning starts at $89 for smaller homes and varies based on size, cleaning type, and frequency. Commercial cleaning starts at $0.08 per square foot. Use our instant quote calculator for accurate pricing.'
  },
  {
    category: 'pricing',
    question: 'Do you offer discounts?',
    answer: 'Yes! We offer 12% discount for first-time customers and 24% discount for repeat clients. We also have special rates for weekly and bi-weekly recurring services.'
  },
  {
    category: 'pricing',
    question: 'What payment methods do you accept?',
    answer: 'We accept cash, all major credit cards (Visa, MasterCard, Amex), e-transfer, and online payments through our secure booking system.'
  },
  {
    category: 'pricing',
    question: 'Is there a cancellation fee?',
    answer: 'We require 24-hour notice for cancellations to avoid a cancellation fee. Same-day cancellations may incur a $25 fee.'
  },

  // Booking Questions
  {
    category: 'booking',
    question: 'How far in advance should I book?',
    answer: 'We recommend booking at least 48 hours in advance, though we often accommodate same-day requests. During busy periods (spring cleaning season), book 1-2 weeks ahead.'
  },
  {
    category: 'booking',
    question: 'How long does a cleaning take?',
    answer: 'Cleaning time varies by home size and service type. Typical times: 1-2 bedroom (2-3 hours), 3-4 bedroom (3-4 hours), 5+ bedroom (4-6 hours). Deep cleaning takes 50% longer.'
  },
  {
    category: 'booking',
    question: 'What time do you start cleaning?',
    answer: 'We offer flexible scheduling between 8:00 AM and 6:00 PM, Monday through Saturday. Sunday service is available upon request for an additional fee.'
  },
  {
    category: 'booking',
    question: 'Can I schedule recurring cleaning?',
    answer: 'Absolutely! We offer weekly, bi-weekly, and monthly recurring services with discounted rates. You can modify or pause your schedule anytime.'
  },

  // Services Questions
  {
    category: 'services',
    question: 'What\'s included in standard cleaning?',
    answer: 'Standard cleaning includes: dusting surfaces, vacuuming carpets, mopping floors, cleaning bathrooms (toilet, sink, tub/shower, mirrors), kitchen (counters, sink, stovetop, outside appliances), and general tidying.'
  },
  {
    category: 'services',
    question: 'What\'s the difference between standard and deep cleaning?',
    answer: 'Deep cleaning includes everything in standard cleaning PLUS: inside appliances (oven, fridge), baseboards, light fixtures, window sills, cabinet faces, and detailed bathroom scrubbing. Perfect for first-time service or spring cleaning.'
  },
  {
    category: 'services',
    question: 'Do you clean inside appliances?',
    answer: 'Inside oven and refrigerator cleaning is available as an add-on service for $25 each, or included in our deep cleaning and move-in/out packages.'
  },
  {
    category: 'services',
    question: 'Do you bring your own supplies?',
    answer: 'Yes, we bring all necessary cleaning supplies and equipment. We use eco-friendly, professional-grade products. If you prefer specific products, just let us know in advance.'
  },
  {
    category: 'services',
    question: 'Do you clean commercial properties?',
    answer: 'Yes! We provide commercial cleaning for offices, retail stores, medical facilities, restaurants, and warehouses. We offer daily, weekly, and monthly service schedules.'
  },

  // Policies Questions
  {
    category: 'policies',
    question: 'What is your COVID-19 safety protocol?',
    answer: 'Our team follows strict health protocols including mask wearing, frequent hand sanitizing, and disinfection of high-touch surfaces. We can provide contactless service upon request.'
  },
  {
    category: 'policies',
    question: 'What if something gets damaged?',
    answer: 'While rare, if damage occurs, we\'re fully insured and will take full responsibility. Report any issues within 24 hours and we\'ll work with you to resolve it promptly.'
  },
  {
    category: 'policies',
    question: 'Do you have a minimum service charge?',
    answer: 'Yes, we have a $89 minimum charge for residential cleaning and 3-hour minimum for hourly services. This ensures our team can provide quality service while covering travel costs.'
  },
  {
    category: 'policies',
    question: 'Can I request specific team members?',
    answer: 'Yes, if you develop a preference for specific team members, we\'ll do our best to accommodate requests for future cleanings, subject to scheduling availability.'
  }
];

const categories = [
  { id: 'all', label: 'All Questions', icon: '❓' },
  { id: 'general', label: 'General', icon: '🏠' },
  { id: 'pricing', label: 'Pricing', icon: '💰' },
  { id: 'booking', label: 'Booking', icon: '📅' },
  { id: 'services', label: 'Services', icon: '🧹' },
  { id: 'policies', label: 'Policies', icon: '📋' }
];

export default function FAQ({ onNavigate }: FAQProps) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [openItems, setOpenItems] = useState<Set<number>>(new Set());

  const toggleItem = (index: number) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index);
    } else {
      newOpenItems.add(index);
    }
    setOpenItems(newOpenItems);
  };

  const filteredFAQs = activeCategory === 'all'
    ? faqData
    : faqData.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Frequently Asked Questions</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
            Get instant answers to common questions about our cleaning services, pricing, and policies
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('get-quote')}
              className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition-colors"
            >
              Get Instant Quote
            </button>
            <a
              href="tel:+12893027192"
              className="bg-white/10 backdrop-blur text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors"
            >
              Call (289) 302-7192
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  activeCategory === category.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-50 shadow-md'
                }`}
              >
                <span className="mr-2">{category.icon}</span>
                {category.label}
              </button>
            ))}
          </div>

          {/* FAQ Items */}
          <div className="max-w-4xl mx-auto">
            <div className="space-y-4">
              {filteredFAQs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden"
                >
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 pr-4">
                      {faq.question}
                    </h3>
                    <svg
                      className={`w-5 h-5 text-gray-500 transition-transform ${
                        openItems.has(index) ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {openItems.has(index) && (
                    <div className="px-6 pb-4 border-t border-gray-100">
                      <p className="text-gray-700 leading-relaxed pt-4">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Still Have Questions CTA */}
          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Still Have Questions?</h2>
              <p className="text-gray-600 mb-6">
                Can't find what you're looking for? Our friendly customer service team is here to help!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:+12893027192"
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-flex items-center justify-center"
                >
                  📞 Call (289) 302-7192
                </a>
                <button
                  onClick={() => onNavigate('contact')}
                  className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                >
                  💬 Contact Us
                </button>
                <a
                  href="sms:+12893027192"
                  className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors inline-flex items-center justify-center"
                >
                  📱 Text Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
