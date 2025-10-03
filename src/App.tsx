import type React from 'react';
import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { Home } from './components/Home';

// Lazy load non-critical components for better performance
const PriceCalculator = lazy(() => import('./components/PriceCalculator'));
const AdminDashboard = lazy(() => import('./components/AdminDashboard'));
const CustomerDashboard = lazy(() => import('./components/CustomerDashboard'));
const CustomerPortal = lazy(() => import('./components/CustomerPortal'));
const CRMDashboard = lazy(() => import('./components/CRMDashboard'));
const ServicesPage = lazy(() => import('./components/ServicesPage'));
const Blog = lazy(() => import('./components/Blog'));
const BlogPost = lazy(() => import('./components/BlogPost'));
const Partnerships = lazy(() => import('./components/Partnerships'));
const LocationPage = lazy(() => import('./components/LocationPages'));
const Contact = lazy(() => import('./components/Contact'));
const CustomerReviews = lazy(() => import('./components/CustomerReviews'));
const AnalyticsDashboard = lazy(() => import('./components/AnalyticsDashboard').then(module => ({ default: module.AnalyticsDashboard })));
const FAQ = lazy(() => import('./components/FAQ'));
const ServiceAreas = lazy(() => import('./components/ServiceAreas'));

// Service-specific pages for SEO
const CommercialCleaning = lazy(() => import('./components/CommercialCleaning'));
const ResidentialCleaning = lazy(() => import('./components/ResidentialCleaning'));
const AirbnbCleaning = lazy(() => import('./components/AirbnbCleaning'));
const MoveInOutCleaning = lazy(() => import('./components/MoveInOutCleaning'));

// Lazy load map component as well for better initial performance
const ServiceAreaMap = lazy(() => import('./components/ServiceAreaMap'));

// Performance Loading Component
const LoadingSpinner: React.FC = () => (
  <div className="flex items-center justify-center min-h-screen bg-gray-50">
    <div className="flex flex-col items-center space-y-4">
      <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      <div className="text-blue-600 font-medium text-sm">Loading...</div>
    </div>
  </div>
);

// Performance optimization hooks
const usePreloadCriticalResources = () => {
  useEffect(() => {
    // Preload critical fonts
    const fontLink = document.createElement('link');
    fontLink.rel = 'preconnect';
    fontLink.href = 'https://fonts.googleapis.com';
    document.head.appendChild(fontLink);

    // Preload critical images
    const heroImage = new Image();
    heroImage.src = '/api/placeholder/1200/600';

    // DNS prefetch for external services
    const dnsPrefetch = document.createElement('link');
    dnsPrefetch.rel = 'dns-prefetch';
    dnsPrefetch.href = 'https://www.google.com';
    document.head.appendChild(dnsPrefetch);

    return () => {
      document.head.removeChild(fontLink);
      document.head.removeChild(dnsPrefetch);
    };
  }, []);
};

// Performance monitoring
const usePerformanceMetrics = () => {
  useEffect(() => {
    if ('performance' in window) {
      // Monitor page load performance
      window.addEventListener('load', () => {
        const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
        const loadTime = navigation.loadEventEnd - navigation.loadEventStart;

        // Log performance metrics (in production, send to analytics)
        console.log('Page Load Time:', `${loadTime}ms`);

        // Optimize images after load
        const images = document.querySelectorAll('img');
        for (const img of images) {
          if (!img.loading) {
            img.loading = 'lazy';
          }
        }
      });
    }
  }, []);
};

// Enhanced Header Component with URL-aware navigation
const Header: React.FC<{ currentPage: string; onNavigate: (page: string) => void }> = ({ currentPage, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-black/80 backdrop-blur-md shadow-md transition-all duration-300" role="banner">
      <div className="container mx-auto px-4">


        <div className="flex justify-between items-center py-3 bg-[transparent]">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-3 cursor-pointer group bg-transparent border-none"
            aria-label="VIP Cleaning Squad Home"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
              <span className="text-white font-bold text-lg">VIP</span>
            </div>
            <div>
              <div className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">VIP Cleaning Squad</div>
              <p className="text-xs text-gray-200">
                <span className="hover:text-blue-400 transition-colors cursor-pointer" onClick={() => onNavigate('services')} aria-label="Professional Cleaning Services">
                  Professional Cleaning Services
                </span>
              </p>
            </div>
          </button>

          <nav className="hidden lg:flex items-center space-x-6 bg-[Transparent]" aria-label="Main navigation">
            <button
              onClick={() => onNavigate('home')}
              className={`px-3 py-2 rounded-md font-medium transition-all duration-300 ${
                currentPage === 'home'
                  ? 'bg-blue-500/80 text-white'
                  : 'text-gray-100 hover:text-white hover:bg-white/10'
              }`}
              aria-current={currentPage === 'home' ? 'page' : undefined}
            >
              Home
            </button>

            {/* Services Dropdown */}
            <div className="relative group">
              <button
                onClick={() => onNavigate('services')}
                className={`px-3 py-2 rounded-md font-medium transition-all duration-300 flex items-center ${
                  currentPage === 'services' ||
                  currentPage === 'commercial-cleaning' ||
                  currentPage === 'residential-cleaning' ||
                  currentPage === 'airbnb-cleaning' ||
                  currentPage === 'move-cleaning'
                    ? 'bg-blue-500/80 text-white'
                    : 'text-gray-100 hover:text-white hover:bg-white/10'
                }`}
              >
                Services
                <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute left-0 mt-2 w-56 bg-black/40 backdrop-blur-md rounded-lg border border-white/20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <button
                  onClick={() => onNavigate('commercial-cleaning')}
                  className="w-full text-left px-4 py-3 text-white/90 hover:bg-white/10 hover:text-white rounded-t-lg transition-colors flex items-center"
                >
                  <span className="mr-2">🏢</span> Commercial Cleaning
                </button>
                <button
                  onClick={() => onNavigate('residential-cleaning')}
                  className="w-full text-left px-4 py-3 text-white/90 hover:bg-white/10 hover:text-white transition-colors flex items-center"
                >
                  <span className="mr-2">🏠</span> Residential Cleaning
                </button>
                <button
                  onClick={() => onNavigate('airbnb-cleaning')}
                  className="w-full text-left px-4 py-3 text-white/90 hover:bg-white/10 hover:text-white transition-colors flex items-center"
                >
                  <span className="mr-2">🏘️</span> Airbnb Cleaning
                </button>
                <button
                  onClick={() => onNavigate('move-cleaning')}
                  className="w-full text-left px-4 py-3 text-white/90 hover:bg-white/10 hover:text-white transition-colors flex items-center"
                >
                  <span className="mr-2">📦</span> Move In/Out Cleaning
                </button>
                <div className="border-t border-white/20">
                  <button
                    onClick={() => onNavigate('services')}
                    className="w-full text-left px-4 py-3 text-white hover:bg-white/10 rounded-b-lg transition-colors font-semibold"
                  >
                    View All Services →
                  </button>
                </div>
              </div>
            </div>

            <button
              onClick={() => onNavigate('partnerships')}
              className={`px-3 py-2 rounded-md font-medium transition-all duration-300 ${
                currentPage === 'partnerships'
                  ? 'bg-blue-500/80 text-white'
                  : 'text-gray-100 hover:text-white hover:bg-white/10'
              }`}
              aria-current={currentPage === 'partnerships' ? 'page' : undefined}
            >
              Partners
            </button>

            <button
              onClick={() => onNavigate('blog')}
              className={`px-3 py-2 rounded-md font-medium transition-all duration-300 ${
                currentPage === 'blog' || currentPage.startsWith('blog')
                  ? 'bg-blue-500/80 text-white'
                  : 'text-gray-100 hover:text-white hover:bg-white/10'
              }`}
              aria-current={currentPage === 'blog' ? 'page' : undefined}
            >
              Blog
            </button>

            <button
              onClick={() => onNavigate('service-areas')}
              className={`px-3 py-2 rounded-md font-medium transition-all duration-300 ${
                currentPage === 'service-areas' || currentPage === 'locations'
                  ? 'bg-blue-500/80 text-white'
                  : 'text-gray-100 hover:text-white hover:bg-white/10'
              }`}
              aria-current={currentPage === 'service-areas' ? 'page' : undefined}
            >
              Service Areas
            </button>

            <button
              onClick={() => onNavigate('faq')}
              className={`px-3 py-2 rounded-md font-medium transition-all duration-300 ${
                currentPage === 'faq'
                  ? 'bg-blue-500/80 text-white'
                  : 'text-gray-100 hover:text-white hover:bg-white/10'
              }`}
              aria-current={currentPage === 'faq' ? 'page' : undefined}
            >
              FAQ
            </button>

            <button
              onClick={() => onNavigate('contact')}
              className={`px-3 py-2 rounded-md font-medium transition-all duration-300 ${
                currentPage === 'contact'
                  ? 'bg-blue-500/80 text-white'
                  : 'text-gray-100 hover:text-white hover:bg-white/10'
              }`}
              aria-current={currentPage === 'contact' ? 'page' : undefined}
            >
              Contact
            </button>
          </nav>

          <div className="hidden lg:flex items-center space-x-3">
            <button
              onClick={() => window.open('/get-quote', '_blank')}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-medium"
              aria-label="Get Free Quote"
            >
              Get Quote
            </button>
            <a
              href="tel:+12893027192"
              className="px-4 py-2 border border-white text-white rounded-lg hover:bg-white hover:text-black transition-all font-medium"
              aria-label="Call VIP Cleaning Squad"
            >
              Call Now
            </a>

            <div className="relative group">
              <button className="p-2 text-white hover:text-blue-400 transition-colors" aria-label="Access customer portals">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-black/40 backdrop-blur-md rounded-lg border border-white/20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <button onClick={() => onNavigate('customer-portal')} className="w-full text-left px-4 py-2 text-white/90 hover:bg-white/10 rounded-t-lg transition-colors" aria-label="Customer Portal">
                  Customer Portal
                </button>
                <button onClick={() => onNavigate('dashboard')} className="w-full text-left px-4 py-2 text-white/90 hover:bg-white/10 transition-colors" aria-label="Customer Dashboard">
                  Customer Dashboard
                </button>
                <button onClick={() => onNavigate('crm')} className="w-full text-left px-4 py-2 text-white/90 hover:bg-white/10 transition-colors" aria-label="CRM Dashboard">
                  CRM Dashboard
                </button>
                <button onClick={() => onNavigate('analytics')} className="w-full text-left px-4 py-2 text-white/90 hover:bg-white/10 transition-colors" aria-label="Analytics Dashboard">
                  Analytics Dashboard
                </button>
                <button onClick={() => onNavigate('admin')} className="w-full text-left px-4 py-2 text-white/90 hover:bg-white/10 rounded-b-lg transition-colors" aria-label="Admin Portal">
                  Admin Portal
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-md text-white hover:text-blue-400 hover:bg-white/10 transition-colors"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden py-3 border-t border-white/20 bg-black/90 animate-fade-in" id="mobile-menu">
            <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
              <button
                onClick={() => {
                  onNavigate('home');
                  setIsMenuOpen(false);
                }}
                className={`px-3 py-2 rounded-md font-medium text-left transition-all duration-300 ${
                  currentPage === 'home'
                    ? 'bg-blue-500 text-white'
                    : 'text-white hover:text-blue-400 hover:bg-white/10'
                }`}
                aria-current={currentPage === 'home' ? 'page' : undefined}
              >
                Home
              </button>

              <button
                onClick={() => {
                  window.open('/get-quote', '_blank');
                  setIsMenuOpen(false);
                }}
                className={`px-3 py-2 rounded-md font-medium text-left transition-all duration-300 ${
                  currentPage === 'get-quote'
                    ? 'bg-blue-500 text-white'
                    : 'text-white hover:text-blue-400 hover:bg-white/10'
                }`}
              >
                Get Quote
              </button>

              <button
                onClick={() => {
                  onNavigate('service-areas');
                  setIsMenuOpen(false);
                }}
                className={`px-3 py-2 rounded-md font-medium text-left transition-all duration-300 ${
                  currentPage === 'service-areas' || currentPage === 'locations'
                    ? 'bg-blue-500 text-white'
                    : 'text-white hover:text-blue-400 hover:bg-white/10'
                }`}
              >
                Service Areas
              </button>

              <button
                onClick={() => {
                  onNavigate('faq');
                  setIsMenuOpen(false);
                }}
                className={`px-3 py-2 rounded-md font-medium text-left transition-all duration-300 ${
                  currentPage === 'faq'
                    ? 'bg-blue-500 text-white'
                    : 'text-white hover:text-blue-400 hover:bg-white/10'
                }`}
              >
                FAQ
              </button>

              <button
                onClick={() => {
                  onNavigate('contact');
                  setIsMenuOpen(false);
                }}
                className={`px-3 py-2 rounded-md font-medium text-left transition-all duration-300 ${
                  currentPage === 'contact'
                    ? 'bg-blue-500 text-white'
                    : 'text-white hover:text-blue-400 hover:bg-white/10'
                }`}
              >
                Contact
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

// HomePage Component with reorganized layout to match screenshot
const HomePage: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  // Performance hooks
  usePreloadCriticalResources();
  usePerformanceMetrics();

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
        // You can integrate with your existing GoHighLevel service here
        console.log('Form submitted:', formData);

        // Reset form
        setFormData({ name: '', email: '', phone: '', cleaningType: '' });
        alert('Thank you! We\'ll contact you soon.');
      } catch (error) {
        console.error('Error submitting form:', error);
        alert('Sorry, there was an error. Please try calling us at (289) 302-7192');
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            )}
          </button>
        </form>
      </div>
    );
  };

  useEffect(() => {
    document.title = 'VIP Cleaning Squad - Professional Cleaning Niagara';
  }, []);

  return (
    <main>
      {/* Hero Section - Reorganized to match screenshot layout */}
      <section
        className="relative py-20 min-h-[80vh] flex items-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(/hero-bg.png)`,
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
            <div className="lg:w-1/3 lg:absolute lg:top-8 lg:right-4 mt-8 lg:mt-0">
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
                View All Services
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
                onClick={() => onNavigate('get-quote')}
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                Get Instant Quote
              </button>
            </div>
          </div>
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

      {/* Customer Reviews Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600">Don't just take our word for it - hear from our satisfied customers</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">H</div>
                <div className="ml-3">
                  <h4 className="font-semibold">Haben Yohannes</h4>
                  <p className="text-gray-600 text-sm">St. Catharines</p>
                </div>
              </div>
              <div className="text-yellow-400 mb-2">★★★★★</div>
              <p className="text-gray-700">
                "VIP Cleaning transformed my shop into a spotless space. The team was punctual, professional, and incredibly thorough. Highly recommend!"
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">L</div>
                <div className="ml-3">
                  <h4 className="font-semibold">Letz Market</h4>
                  <p className="text-gray-600 text-sm">Niagara Falls</p>
                </div>
              </div>
              <div className="text-yellow-400 mb-2">★★★★★</div>
              <p className="text-gray-700">
                "We work with VIP Cleaning for our office cleaning, and they always do an amazing job. Reliable, thorough, and professional!"
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">B</div>
                <div className="ml-3">
                  <h4 className="font-semibold">Blake Meyers</h4>
                  <p className="text-gray-600 text-sm">Welland</p>
                </div>
              </div>
              <div className="text-yellow-400 mb-2">★★★★★</div>
              <p className="text-gray-700">
                "Can't say enough great things about these folks. They are friendly, fast, and a joy to have in our commercial facility!"
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

// Footer Component
const Footer: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <footer className="bg-gradient-to-r from-blue-800 to-green-700 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-4 gap-8">
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-4">VIP Cleaning Squad</h3>
            <p className="text-blue-200 mb-4 leading-relaxed">
              The trusted Niagara cleaning company, serving residential and commercial properties with professional excellence since 2019.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <nav className="space-y-2">
              <button onClick={() => onNavigate('services')} className="block text-blue-200 hover:text-white transition-colors text-left text-sm">
                Commercial Cleaning
              </button>
              <button onClick={() => onNavigate('services')} className="block text-blue-200 hover:text-white transition-colors text-left text-sm">
                Residential Cleaning
              </button>
              <button onClick={() => onNavigate('services')} className="block text-blue-200 hover:text-white transition-colors text-left text-sm">
                Airbnb Cleaning
              </button>
              <button onClick={() => onNavigate('services')} className="block text-blue-200 hover:text-white transition-colors text-left text-sm">
                Move-In/Move-Out
              </button>
              <button onClick={() => onNavigate('partnerships')} className="block text-blue-200 hover:text-white transition-colors text-left text-sm">
                Business Partnerships
              </button>
            </nav>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <nav className="space-y-2">
              <button onClick={() => onNavigate('home')} className="block text-blue-200 hover:text-white transition-colors text-left text-sm">
                Home
              </button>
              <button onClick={() => onNavigate('partnerships')} className="block text-blue-200 hover:text-white transition-colors text-left text-sm">
                Business Partners
              </button>
              <button onClick={() => onNavigate('blog')} className="block text-blue-200 hover:text-white transition-colors text-left text-sm">
                Cleaning Tips Blog
              </button>
              <button onClick={() => onNavigate('service-areas')} className="block text-blue-200 hover:text-white transition-colors text-left text-sm">
                Service Areas
              </button>
              <button onClick={() => onNavigate('faq')} className="block text-blue-200 hover:text-white transition-colors text-left text-sm">
                FAQ
              </button>
              <button onClick={() => onNavigate('contact')} className="block text-blue-200 hover:text-white transition-colors text-left text-sm">
                Contact
              </button>
              <button onClick={() => window.open('/get-quote', '_blank')} className="block text-blue-200 hover:text-white transition-colors text-left text-sm">
                Get Quote
              </button>
            </nav>
          </div>
        </div>

        <div className="border-t border-blue-600 mt-8 pt-8 text-center">
          <p className="text-blue-200 text-sm">
            © 2024 VIP Cleaning Squad. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

// URL Management Utility Functions
const updateURL = (page: string) => {
  const path = page === 'home' ? '/' : `/${page}`;
  if (window.location.pathname !== path) {
    window.history.pushState({ page }, '', path);
  }
};

const getPageFromURL = () => {
  const path = window.location.pathname;
  if (path === '/' || path === '') return 'home';
  return path.substring(1);
};

// Main App Component with URL-aware state management
function App() {
  const [currentPage, setCurrentPage] = useState(() => getPageFromURL());
  const [currentBlogPost, setCurrentBlogPost] = useState<string | null>(null);
  const isQuotePage = currentPage === 'get-quote' || currentPage === 'quote';

  // Update URL when page changes
  useEffect(() => {
    updateURL(currentPage);
  }, [currentPage]);

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getPageFromURL());
      setCurrentBlogPost(null);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    setCurrentBlogPost(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBlogPostSelect = (postId: string) => {
    setCurrentBlogPost(postId);
    setCurrentPage('blog-post');
    updateURL(`blog/${postId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToBlog = () => {
    setCurrentBlogPost(null);
    setCurrentPage('blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    // Handle location-specific pages
    const locationPages = ['st-catharines', 'niagara-falls', 'welland', 'grimsby', 'lincoln', 'thorold', 'pelham', 'niagara-on-the-lake'];
    if (locationPages.includes(currentPage)) {
      return (
        <Suspense fallback={<LoadingSpinner />}>
          <LocationPage location={currentPage} onNavigate={handleNavigate} />
        </Suspense>
      );
    }

    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'services':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <ServicesPage onNavigate={handleNavigate} />
          </Suspense>
        );
      case 'partnerships':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <Partnerships onNavigate={handleNavigate} />
          </Suspense>
        );
      case 'blog':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <Blog onNavigate={handleNavigate} onPostSelect={handleBlogPostSelect} />
          </Suspense>
        );
      case 'blog-post':
        return currentBlogPost ? (
          <Suspense fallback={<LoadingSpinner />}>
            <BlogPost
              postId={currentBlogPost}
              onNavigate={handleNavigate}
              onBackToBlog={handleBackToBlog}
            />
          </Suspense>
        ) : (
          <Suspense fallback={<LoadingSpinner />}>
            <Blog onNavigate={handleNavigate} onPostSelect={handleBlogPostSelect} />
          </Suspense>
        );
      case 'get-quote':
      case 'quote':
        return (
          <div className="min-h-screen bg-gray-50">
            <Suspense fallback={<LoadingSpinner />}>
              <PriceCalculator />
            </Suspense>
          </div>
        );
      case 'customer-portal':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <CustomerPortal onNavigate={handleNavigate} />
          </Suspense>
        );
      case 'dashboard':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <CustomerDashboard />
          </Suspense>
        );
      case 'crm':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <CRMDashboard />
          </Suspense>
        );
      case 'admin':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <AdminDashboard />
          </Suspense>
        );
      case 'analytics':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <AnalyticsDashboard />
          </Suspense>
        );
      case 'faq':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <FAQ onNavigate={handleNavigate} />
          </Suspense>
        );
      case 'service-areas':
      case 'locations':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <ServiceAreas onNavigate={handleNavigate} />
          </Suspense>
        );
      case 'contact':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <Contact onNavigate={handleNavigate} />
          </Suspense>
        );
      case 'commercial-cleaning':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <CommercialCleaning onNavigate={handleNavigate} />
          </Suspense>
        );
      case 'residential-cleaning':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <ResidentialCleaning onNavigate={handleNavigate} />
          </Suspense>
        );
      case 'airbnb-cleaning':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <AirbnbCleaning onNavigate={handleNavigate} />
          </Suspense>
        );
      case 'move-cleaning':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <MoveInOutCleaning onNavigate={handleNavigate} />
          </Suspense>
        );
      case 'about':
        // For now, redirect to home but maintain URL for Google Ads
        return <HomePage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="App">
      {!isQuotePage && <Header currentPage={currentPage} onNavigate={handleNavigate} />}
      <main>
        {renderPage()}
      </main>
      {!isQuotePage && <Footer onNavigate={handleNavigate} />}
    </div>
  );
}

export default App;
