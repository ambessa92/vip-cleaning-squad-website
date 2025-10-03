import { useState } from 'react';
import { GetPriceForm } from './GetPriceForm';
import cleanerImage from '../assets/cleaner-image.jpeg';
import bgImage from '../assets/website_background_1920x1080.png';
import CustomerReviews from './CustomerReviews';
import BeforeAfterGallery from './BeforeAfterGallery';
import { sendQuoteToGHL } from '../services/goHighLevel';

// Contact Form Component for top-right corner
const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    cleaningType: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await sendQuoteToGHL({
        firstName: formData.name.split(' ')[0] || formData.name,
        lastName: formData.name.split(' ')[1] || '',
        email: formData.email,
        phone: formData.phone,
        postalCode: '',
        homeSize: '',
        cleaningType: formData.cleaningType,
        estimatedPrice: 0,
        leadSource: 'homepage-contact-form'
      });

      // Reset form
      setFormData({ name: '', email: '', phone: '', cleaningType: '' });
      alert('Thank you! We\'ll contact you soon.');
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Sorry, there was an error. Please try calling us at (289) 697-6559');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl border border-white/20 max-w-sm">
      <div className="mb-4">
        <p className="text-sm text-gray-600 mb-2">• 12% discount for first time users</p>
        <p className="text-sm text-gray-600 mb-4">• 24% discount for repeating clients</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="text"
            placeholder="Your name"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            required
          />
        </div>

        <div>
          <input
            type="email"
            placeholder="Your email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            required
          />
        </div>

        <div>
          <input
            type="tel"
            placeholder="Phone number"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            required
          />
        </div>

        <div>
          <select
            value={formData.cleaningType}
            onChange={(e) => setFormData({...formData, cleaningType: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            required
          >
            <option value="">What cleaning do you need?</option>
            <option value="standard">Standard Cleaning</option>
            <option value="deep">Deep Cleaning</option>
            <option value="movein">Move In/Out Cleaning</option>
            <option value="office">Office Cleaning</option>
            <option value="airbnb">Airbnb Cleaning</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          <span>{isSubmitting ? 'Sending...' : 'Get a free quote'}</span>
          {!isSubmitting && (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7l10 10M7 17L17 7" />
            </svg>
          )}
        </button>
      </form>
    </div>
  );
};

interface HomeProps {
  onNavigate: (page: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  return (
    <div className="min-h-screen">
      <main>
        {/* Hero Section - Reorganized to match screenshot layout */}
        <section
          className="relative py-20 min-h-[80vh] flex items-center"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${bgImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="container mx-auto px-4 relative">
            <div className="flex flex-col lg:flex-row items-start justify-between">
              {/* Left Content */}
              <div className="lg:w-2/3 text-white">
                {/* Trust indicator with avatars */}
                <div className="flex items-center mb-6">
                  <span className="text-white/90 mr-3">Trusted by 500+ customers</span>
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center text-xs font-semibold text-white">JD</div>
                    <div className="w-8 h-8 bg-green-500 rounded-full border-2 border-white flex items-center justify-center text-xs font-semibold text-white">SM</div>
                    <div className="w-8 h-8 bg-purple-500 rounded-full border-2 border-white flex items-center justify-center text-xs font-semibold text-white">AL</div>
                    <div className="w-8 h-8 bg-orange-500 rounded-full border-2 border-white flex items-center justify-center text-xs font-semibold text-white">MR</div>
                  </div>
                </div>

                {/* Main Headline - Adapted from screenshot */}
                <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
                  Clean space<br />
                  starts here
                </h1>

                {/* Subtitle */}
                <p className="text-xl lg:text-2xl mb-8 text-white/90 max-w-2xl">
                  Professional cleaning services for offices, homes,<br />
                  and commercial spaces - done right, every time.
                </p>
              </div>

              {/* Right Content - Contact Form Card */}
              <div className="lg:w-1/3 lg:absolute lg:top-8 lg:right-4">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* Services Section - Cleaned up */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Our Cleaning Service Options
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Choose the perfect cleaning solution for your space
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
              <div className="bg-gray-50 p-8 rounded-2xl">
                <h3 className="text-2xl font-bold mb-4 text-gray-900">1. Cleaning Package</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  <strong>Best for:</strong> Full-home cleanings or detailed service. This option is designed for those who want a
                  <strong> comprehensive cleaning</strong> with clear expectations. Our team follows a standardized
                  checklist tailored to your selection: <strong>Standard, Deep, or Move-In/Out Cleaning</strong>.
                  Pricing is fixed, and you can easily add extras like inside oven & fridge cleaning.
                </p>
                <button
                  onClick={() => onNavigate('services')}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Customize your Cleaning Package
                </button>
              </div>

              <div className="bg-gray-50 p-8 rounded-2xl">
                <h3 className="text-2xl font-bold mb-4 text-gray-900">2. Hourly Cleaning</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  <strong>Best for:</strong> Partial cleanings or targeted areas. This service is based on the duration you book
                  (minimum 3 hours). It's suitable for <strong>light tidying</strong>, <strong>specific rooms</strong>,
                  or situations where a full checklist isn't required. Our team will prioritize the areas or tasks
                  you request within the booked timeframe, using your custom instructions as a guide.
                </p>
                <button
                  onClick={() => onNavigate('services')}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Customize your Hourly Cleaning
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Before & After Gallery Section */}
        <BeforeAfterGallery />

        {/* Customer Reviews Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <CustomerReviews />
          </div>
        </section>

        {/* Trust Badges Section - Reorganized */}
        <section className="py-16 bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose VIP Cleaning Squad?</h2>
              <p className="text-xl text-gray-600">Trusted by hundreds of homes and businesses across Niagara</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
                  <div className="text-gray-600 font-medium">Happy Customers</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="text-4xl font-bold text-green-600 mb-2">5.0★</div>
                  <div className="text-gray-600 font-medium">Google Rating</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="text-4xl font-bold text-purple-600 mb-2">100%</div>
                  <div className="text-gray-600 font-medium">Satisfaction Rate</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="text-4xl font-bold text-orange-600 mb-2">24/7</div>
                  <div className="text-gray-600 font-medium">Customer Support</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
