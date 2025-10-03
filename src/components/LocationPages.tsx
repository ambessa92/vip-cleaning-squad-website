import type React from 'react';
import { useState, useEffect } from 'react';

interface LocationPageProps {
  location: string;
  onNavigate: (page: string) => void;
}

interface LocationData {
  name: string;
  slug: string;
  title: string;
  description: string;
  population: string;
  landmarks: string[];
  serviceTypes: {
    residential: { basePrice: number; description: string };
    commercial: { basePrice: number; description: string };
    specialized: string[];
  };
  responseTime: string;
  coverage: 'primary' | 'secondary' | 'extended';
  testimonials: {
    name: string;
    service: string;
    quote: string;
    rating: number;
  }[];
  localKeywords: string[];
  nearbyAreas: string[];
}

const locationData: { [key: string]: LocationData } = {
  'st-catharines': {
    name: 'St. Catharines',
    slug: 'st-catharines',
    title: 'Professional Cleaning Services St. Catharines | VIP Cleaning Squad',
    description: 'Top-rated cleaning company in St. Catharines. Residential & commercial cleaning services. Same-day availability. Call +1 289 302 7192 for free quote.',
    population: '133,113',
    landmarks: ['Brock University', 'Port Dalhousie', 'Welland Canal', 'Lakeside Park', 'FirstOntario Performing Arts Centre'],
    serviceTypes: {
      residential: {
        basePrice: 89,
        description: 'Professional house cleaning services for St. Catharines homes. Weekly, bi-weekly, and monthly cleaning schedules available.'
      },
      commercial: {
        basePrice: 0.08,
        description: 'Office cleaning services for St. Catharines businesses. Medical facilities, retail spaces, and corporate offices.'
      },
      specialized: ['Brock University Student Housing', 'Port Dalhousie Vacation Rentals', 'Downtown Condo Cleaning', 'Post-Construction Cleanup']
    },
    responseTime: '24 hours',
    coverage: 'primary',
    testimonials: [
      {
        name: 'Sarah M.',
        service: 'Weekly House Cleaning',
        quote: 'VIP Cleaning Squad has been cleaning our St. Catharines home for over a year. They\'re always on time and do an amazing job!',
        rating: 5
      },
      {
        name: 'Dr. James L.',
        service: 'Medical Office Cleaning',
        quote: 'Professional, reliable, and thorough. Perfect for our medical practice near Brock University.',
        rating: 5
      }
    ],
    localKeywords: [
      'house cleaning St. Catharines', 'office cleaning St. Catharines', 'maid service St. Catharines',
      'residential cleaning St. Catharines', 'commercial cleaning St. Catharines', 'cleaning company St. Catharines',
      'Brock University cleaning', 'Port Dalhousie cleaning services', 'downtown St. Catharines cleaning'
    ],
    nearbyAreas: ['Niagara-on-the-Lake', 'Thorold', 'Niagara Falls', 'Grimsby']
  },
  'niagara-falls': {
    name: 'Niagara Falls',
    slug: 'niagara-falls',
    title: 'Cleaning Services Niagara Falls Ontario | VIP Cleaning Squad',
    description: 'Premier cleaning services in Niagara Falls. Airbnb cleaning, residential & commercial. Tourist area specialists. Call +1 289 302 7192 today.',
    population: '88,071',
    landmarks: ['Niagara Falls', 'Rainbow Bridge', 'Skylon Tower', 'Queen Victoria Park', 'Fallsview Casino'],
    serviceTypes: {
      residential: {
        basePrice: 89,
        description: 'Home cleaning services for Niagara Falls residents. Specializing in tourist area properties and vacation rentals.'
      },
      commercial: {
        basePrice: 0.08,
        description: 'Commercial cleaning for Niagara Falls tourism businesses, hotels, restaurants, and retail establishments.'
      },
      specialized: ['Airbnb Turnover Cleaning', 'Hotel Room Deep Cleaning', 'Restaurant Kitchen Cleaning', 'Tourist Area Properties']
    },
    responseTime: '24 hours',
    coverage: 'primary',
    testimonials: [
      {
        name: 'Mike T.',
        service: 'Airbnb Cleaning',
        quote: 'Perfect for our Fallsview Airbnb! Quick turnovers and always spotless for our guests.',
        rating: 5
      },
      {
        name: 'Restaurant Manager',
        service: 'Commercial Cleaning',
        quote: 'Reliable cleaning service for our tourist district restaurant. They understand our busy schedule.',
        rating: 5
      }
    ],
    localKeywords: [
      'cleaning services Niagara Falls', 'Airbnb cleaning Niagara Falls', 'hotel cleaning Niagara Falls',
      'tourist area cleaning', 'Fallsview cleaning services', 'vacation rental cleaning Niagara Falls',
      'restaurant cleaning Niagara Falls', 'commercial cleaning Niagara Falls Ontario'
    ],
    nearbyAreas: ['St. Catharines', 'Niagara-on-the-Lake', 'Thorold', 'Lewiston NY']
  },
  'welland': {
    name: 'Welland',
    slug: 'welland',
    title: 'Welland Cleaning Services | Residential & Commercial | VIP Cleaning Squad',
    description: 'Professional cleaning services in Welland Ontario. House cleaning, office cleaning, move-in/out services. Call +1 289 302 7192 for free estimate.',
    population: '52,293',
    landmarks: ['Welland Canal', 'Merritt Park', 'Welland Recreational Waterway', 'Welland Museum', 'Chippawa Creek'],
    serviceTypes: {
      residential: {
        basePrice: 95,
        description: 'Reliable house cleaning services for Welland families. Regular maintenance and deep cleaning options available.'
      },
      commercial: {
        basePrice: 0.09,
        description: 'Office and retail cleaning services for Welland businesses. Flexible scheduling to meet your needs.'
      },
      specialized: ['Canal District Properties', 'Industrial Facility Cleaning', 'Move-in/Move-out Services', 'Seasonal Property Maintenance']
    },
    responseTime: '48 hours',
    coverage: 'primary',
    testimonials: [
      {
        name: 'Jennifer K.',
        service: 'Bi-weekly House Cleaning',
        quote: 'Great service in Welland! They always leave our house sparkling clean.',
        rating: 5
      },
      {
        name: 'Business Owner',
        service: 'Office Cleaning',
        quote: 'Professional and affordable office cleaning for our Welland business. Highly recommend!',
        rating: 5
      }
    ],
    localKeywords: [
      'house cleaning Welland', 'office cleaning Welland', 'cleaning services Welland Ontario',
      'maid service Welland', 'commercial cleaning Welland', 'residential cleaning Welland',
      'move out cleaning Welland', 'deep cleaning Welland', 'Welland Canal cleaning services'
    ],
    nearbyAreas: ['Niagara Falls', 'Port Colborne', 'Fonthill', 'Pelham']
  },
  'grimsby': {
    name: 'Grimsby',
    slug: 'grimsby',
    title: 'Grimsby Cleaning Services | Eco-Friendly House & Office Cleaning',
    description: 'Eco-friendly cleaning services in Grimsby Ontario. Green cleaning products, residential & commercial. Schedule online or call +1 289 302 7192.',
    population: '27,314',
    landmarks: ['Beamer Memorial Conservation Area', 'Grimsby Beach', 'Forty Mile Creek', 'Casablanca Winery', 'Lake Ontario Waterfront'],
    serviceTypes: {
      residential: {
        basePrice: 99,
        description: 'Eco-friendly house cleaning for Grimsby homes. Green cleaning products safe for families and pets.'
      },
      commercial: {
        basePrice: 0.09,
        description: 'Sustainable commercial cleaning for Grimsby businesses. Environmentally responsible cleaning solutions.'
      },
      specialized: ['Beachfront Property Cleaning', 'Winery Facility Cleaning', 'Eco-Friendly Deep Cleaning', 'Green Commercial Services']
    },
    responseTime: '48 hours',
    coverage: 'secondary',
    testimonials: [
      {
        name: 'Lisa R.',
        service: 'Green House Cleaning',
        quote: 'Love that they use eco-friendly products! Perfect for our family with young children.',
        rating: 5
      },
      {
        name: 'Winery Manager',
        service: 'Commercial Cleaning',
        quote: 'Excellent service for our Grimsby winery. They understand our need for spotless facilities.',
        rating: 5
      }
    ],
    localKeywords: [
      'eco-friendly cleaning Grimsby', 'green cleaning Grimsby', 'house cleaning Grimsby Ontario',
      'office cleaning Grimsby', 'cleaning services Grimsby', 'Grimsby Beach cleaning',
      'winery cleaning services', 'beachfront property cleaning', 'environmentally friendly cleaning Grimsby'
    ],
    nearbyAreas: ['St. Catharines', 'Hamilton', 'Stoney Creek', 'Lincoln']
  },
  'lincoln': {
    name: 'Lincoln',
    slug: 'lincoln',
    title: 'Lincoln Ontario Cleaning Services | Rural & Residential Cleaning',
    description: 'Professional cleaning services in Lincoln Ontario. Rural properties, residential homes, and commercial spaces. Call +1 289 302 7192 for personalized service.',
    population: '24,834',
    landmarks: ['Beamsville Conservation Area', 'Jordan Harbour', 'Vineland Estates Winery', 'Twenty Valley', 'Lincoln County Museum'],
    serviceTypes: {
      residential: {
        basePrice: 99,
        description: 'Specialized house cleaning for Lincoln rural properties and residential homes. Custom service plans for larger properties.'
      },
      commercial: {
        basePrice: 0.09,
        description: 'Commercial cleaning for Lincoln wineries, rural businesses, and agricultural facilities.'
      },
      specialized: ['Rural Property Cleaning', 'Winery Facility Services', 'Agricultural Building Cleaning', 'Seasonal Property Maintenance']
    },
    responseTime: '48 hours',
    coverage: 'secondary',
    testimonials: [
      {
        name: 'Robert K.',
        service: 'Rural Property Cleaning',
        quote: 'Perfect for our large Lincoln property. They understand the unique needs of rural homes.',
        rating: 5
      },
      {
        name: 'Vineyard Owner',
        service: 'Winery Cleaning',
        quote: 'Excellent service for our Lincoln winery. Professional and reliable.',
        rating: 5
      }
    ],
    localKeywords: [
      'house cleaning Lincoln Ontario', 'rural property cleaning Lincoln', 'cleaning services Lincoln',
      'winery cleaning Lincoln', 'Lincoln cleaning company', 'residential cleaning Lincoln',
      'Twenty Valley cleaning services', 'Beamsville cleaning', 'commercial cleaning Lincoln'
    ],
    nearbyAreas: ['St. Catharines', 'Grimsby', 'Pelham', 'Vineland']
  },
  'thorold': {
    name: 'Thorold',
    slug: 'thorold',
    title: 'Thorold Cleaning Services | Professional House & Office Cleaning',
    description: 'Reliable cleaning services in Thorold Ontario. Residential homes, commercial offices, and post-construction cleanup. Call +1 289 302 7192 today.',
    population: '18,801',
    landmarks: ['Thorold Tunnel', 'Short Hills Provincial Park', 'Welland Canal Lock 7', 'Beaverdams Park', 'Thorold Community Centre'],
    serviceTypes: {
      residential: {
        basePrice: 105,
        description: 'Professional house cleaning services for Thorold residents. Regular maintenance and deep cleaning options.'
      },
      commercial: {
        basePrice: 0.10,
        description: 'Office and commercial cleaning for Thorold businesses. Flexible scheduling and competitive rates.'
      },
      specialized: ['Post-Construction Cleanup', 'Lock Area Properties', 'Provincial Park Facilities', 'Tunnel District Cleaning']
    },
    responseTime: '72 hours',
    coverage: 'extended',
    testimonials: [
      {
        name: 'Amanda R.',
        service: 'House Cleaning',
        quote: 'Great service in Thorold! Always thorough and professional.',
        rating: 5
      },
      {
        name: 'Office Manager',
        service: 'Commercial Cleaning',
        quote: 'Reliable office cleaning for our Thorold business. Highly recommend!',
        rating: 5
      }
    ],
    localKeywords: [
      'house cleaning Thorold', 'office cleaning Thorold', 'cleaning services Thorold Ontario',
      'maid service Thorold', 'commercial cleaning Thorold', 'post construction cleaning Thorold',
      'Thorold cleaning company', 'residential cleaning Thorold', 'Short Hills cleaning services'
    ],
    nearbyAreas: ['St. Catharines', 'Niagara Falls', 'Fonthill', 'Allanburg']
  },
  'pelham': {
    name: 'Pelham',
    slug: 'pelham',
    title: 'Pelham Ontario Cleaning Services | Custom Home & Business Cleaning',
    description: 'Professional cleaning services in Pelham Ontario. Custom solutions for homes and businesses. On-request service. Call +1 289 302 7192 for consultation.',
    population: '17,110',
    landmarks: ['Fonthill', 'Ridgeville', 'Fenwick', 'Pelham Town Hall', 'Comfort Maple Conservation Area'],
    serviceTypes: {
      residential: {
        basePrice: 109,
        description: 'Custom residential cleaning services for Pelham homes. Tailored cleaning plans for unique properties.'
      },
      commercial: {
        basePrice: 0.11,
        description: 'Professional commercial cleaning for Pelham businesses. Custom service agreements available.'
      },
      specialized: ['Custom Home Cleaning', 'Rural Estate Services', 'Seasonal Property Care', 'Move-in/Move-out Pelham']
    },
    responseTime: '72 hours',
    coverage: 'extended',
    testimonials: [
      {
        name: 'Catherine B.',
        service: 'Custom Home Cleaning',
        quote: 'Excellent custom cleaning service for our Pelham home. They work around our schedule perfectly.',
        rating: 5
      },
      {
        name: 'Small Business Owner',
        service: 'Commercial Cleaning',
        quote: 'Professional service for our Fonthill business. Great attention to detail.',
        rating: 5
      }
    ],
    localKeywords: [
      'house cleaning Pelham Ontario', 'cleaning services Pelham', 'Fonthill cleaning services',
      'custom cleaning Pelham', 'maid service Pelham', 'commercial cleaning Pelham',
      'Ridgeville cleaning', 'Fenwick cleaning services', 'Pelham cleaning company'
    ],
    nearbyAreas: ['Welland', 'Fonthill', 'Ridgeville', 'Port Colborne']
  },
  'niagara-on-the-lake': {
    name: 'Niagara-on-the-Lake',
    slug: 'niagara-on-the-lake',
    title: 'Niagara-on-the-Lake Luxury Cleaning Services | Premium Property Care',
    description: 'Premium luxury cleaning services in Niagara-on-the-Lake. Historic homes, wineries, and upscale properties. Call +1 289 302 7192 for elite service.',
    population: '17,511',
    landmarks: ['Shaw Festival Theatre', 'Old Town Niagara-on-the-Lake', 'Fort George', 'Peller Estates Winery', 'Prince of Wales Hotel'],
    serviceTypes: {
      residential: {
        basePrice: 129,
        description: 'Luxury residential cleaning for Niagara-on-the-Lake historic homes and premium properties.'
      },
      commercial: {
        basePrice: 0.12,
        description: 'Premium commercial cleaning for wineries, hotels, restaurants, and tourist attractions in Niagara-on-the-Lake.'
      },
      specialized: ['Historic Home Cleaning', 'Luxury Property Care', 'Winery & Tasting Room Cleaning', 'Shaw Festival Venue Services']
    },
    responseTime: '48 hours',
    coverage: 'secondary',
    testimonials: [
      {
        name: 'Elizabeth H.',
        service: 'Historic Home Cleaning',
        quote: 'Exceptional service for our heritage home in Old Town. They understand the care these properties need.',
        rating: 5
      },
      {
        name: 'Winery Manager',
        service: 'Winery Cleaning',
        quote: 'Premium cleaning service for our Niagara-on-the-Lake winery. Perfect for our high standards.',
        rating: 5
      }
    ],
    localKeywords: [
      'luxury cleaning Niagara-on-the-Lake', 'historic home cleaning NOTL', 'winery cleaning Niagara-on-the-Lake',
      'premium cleaning services NOTL', 'Shaw Festival cleaning', 'Old Town cleaning services',
      'heritage home cleaning', 'Niagara-on-the-Lake cleaning company', 'upscale property cleaning'
    ],
    nearbyAreas: ['St. Catharines', 'Niagara Falls', 'Youngstown NY', 'Newark']
  }
};

const LocationPage: React.FC<LocationPageProps> = ({ location, onNavigate }) => {
  const [data, setData] = useState<LocationData | null>(null);

  useEffect(() => {
    const locationInfo = locationData[location];
    if (locationInfo) {
      setData(locationInfo);

      // Update page title and meta description
      document.title = locationInfo.title;
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', locationInfo.description);
      }

      // Track page view
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'page_view', {
          page_title: locationInfo.title,
          page_location: window.location.href,
          custom_parameter_1: locationInfo.name,
          custom_parameter_2: 'location_page'
        });
      }
    }
  }, [location]);

  if (!data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Location Not Found</h1>
          <button
            onClick={() => onNavigate('home')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse mr-3" />
              <span>🏆 #1 Rated Cleaning Service in {data.name}</span>
            </div>

            <h1 className="text-4xl lg:text-6xl font-bold mb-8 leading-tight">
              Professional Cleaning Services
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-green-300 to-blue-300">
                {data.name}, Ontario
              </span>
            </h1>

            <p className="text-xl lg:text-2xl mb-12 text-blue-100 max-w-3xl mx-auto">
              VIP Cleaning Squad provides premier residential and commercial cleaning services in {data.name}.
              Same-day availability • 100% satisfaction guarantee • Fully insured
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <button
                onClick={() => onNavigate('quote')}
                className="px-10 py-5 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 text-white rounded-2xl font-bold text-xl shadow-2xl hover:shadow-green-500/25 transition-all duration-300 transform hover:scale-105"
              >
                Get Free {data.name} Quote →
              </button>
              <a
                href="tel:+12893027192"
                onClick={() => {
                  if (typeof window !== 'undefined' && (window as any).trackPhoneCall) {
                    (window as any).trackPhoneCall();
                  }
                }}
                className="flex items-center space-x-3 text-white hover:text-yellow-300 transition-colors group"
              >
                <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                </div>
                <div className="text-left">
                  <div className="text-sm text-blue-200">Call Now</div>
                  <div className="text-xl font-bold">+1 289 302 7192</div>
                </div>
              </a>
            </div>

            {/* Quick Stats */}
            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-green-300">{data.responseTime}</div>
                <div className="text-blue-100 text-sm">Response Time</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-yellow-300">${data.serviceTypes.residential.basePrice}+</div>
                <div className="text-blue-100 text-sm">Starting Price</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-purple-300">5.0 ⭐</div>
                <div className="text-blue-100 text-sm">Customer Rating</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-blue-300">100%</div>
                <div className="text-blue-100 text-sm">Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local Services Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-blue-600 mb-6">
              {data.name} Cleaning Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Serving {data.population} residents and businesses in {data.name} with professional cleaning services tailored to your local needs.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Residential Services */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-100">
              <h3 className="text-2xl font-bold text-blue-600 mb-6 flex items-center">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                  🏠
                </div>
                Residential Cleaning {data.name}
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                {data.serviceTypes.residential.description}
              </p>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white rounded-lg border">
                  <span className="font-semibold text-gray-800">Starting Price</span>
                  <span className="text-green-600 font-bold text-xl">${data.serviceTypes.residential.basePrice}</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white rounded-lg border">
                  <span className="font-semibold text-gray-800">Service Area</span>
                  <span className="text-blue-600 font-semibold">{data.name} & Surrounding Areas</span>
                </div>
              </div>
            </div>

            {/* Commercial Services */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-100">
              <h3 className="text-2xl font-bold text-green-600 mb-6 flex items-center">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                  🏢
                </div>
                Commercial Cleaning {data.name}
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                {data.serviceTypes.commercial.description}
              </p>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white rounded-lg border">
                  <span className="font-semibold text-gray-800">Starting Price</span>
                  <span className="text-green-600 font-bold text-xl">${data.serviceTypes.commercial.basePrice}/sq ft</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white rounded-lg border">
                  <span className="font-semibold text-gray-800">Response Time</span>
                  <span className="text-green-600 font-semibold">{data.responseTime}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Specialized Services */}
          <div className="mt-12">
            <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
              Specialized {data.name} Cleaning Services
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {data.serviceTypes.specialized.map((service, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center border border-gray-100 hover:shadow-xl transition-shadow">
                  <div className="text-4xl mb-4">✨</div>
                  <h4 className="font-bold text-gray-800 mb-2">{service}</h4>
                  <p className="text-gray-600 text-sm">Professional service tailored for {data.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Local Landmarks & Coverage */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Proudly Serving {data.name} Landmarks & Neighborhoods
            </h2>
            <p className="text-xl text-gray-600">
              We know {data.name} inside and out, providing cleaning services to all major areas and landmarks.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Landmarks */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6">Popular {data.name} Locations We Service</h3>
              <div className="space-y-3">
                {data.landmarks.map((landmark, index) => (
                  <div key={index} className="flex items-center p-3 bg-white rounded-lg border border-gray-200">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3" />
                    <span className="text-gray-800">{landmark}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Nearby Areas */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6">We Also Serve Nearby Areas</h3>
              <div className="space-y-3">
                {data.nearbyAreas.map((area, index) => (
                  <div key={index} className="flex items-center p-3 bg-white rounded-lg border border-gray-200">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3" />
                    <span className="text-gray-800">{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              What {data.name} Customers Say
            </h2>
            <p className="text-xl text-gray-600">
              Real reviews from satisfied {data.name} customers
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {data.testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-100">
                <div className="flex items-center mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">⭐</span>
                  ))}
                </div>
                <p className="text-gray-700 italic mb-4">"{testimonial.quote}"</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-3">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">{testimonial.name}</div>
                    <div className="text-gray-600 text-sm">{testimonial.service}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local SEO Keywords Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Complete {data.name} Cleaning Solutions
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Professional cleaning services throughout {data.name}, Ontario
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-lg font-bold text-blue-600 mb-4">Residential Services</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• House cleaning {data.name}</li>
                  <li>• Maid service {data.name}</li>
                  <li>• Deep cleaning {data.name}</li>
                  <li>• Move-in/out cleaning</li>
                  <li>• Post-construction cleanup</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-green-600 mb-4">Commercial Services</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Office cleaning {data.name}</li>
                  <li>• Medical facility cleaning</li>
                  <li>• Retail space cleaning</li>
                  <li>• Restaurant cleaning</li>
                  <li>• Industrial cleaning</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-purple-600 mb-4">Specialized Services</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Eco-friendly cleaning</li>
                  <li>• Airbnb cleaning</li>
                  <li>• Emergency cleaning</li>
                  <li>• Carpet cleaning</li>
                  <li>• Window cleaning</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready for Professional {data.name} Cleaning?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Get your free quote today and experience the VIP difference in {data.name}!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => {
                if (typeof window !== 'undefined' && (window as any).trackQuoteRequest) {
                  (window as any).trackQuoteRequest('location_page', data.name);
                }
                onNavigate('quote');
              }}
              className="px-8 py-4 bg-white text-blue-600 rounded-xl hover:bg-gray-100 transition-all font-semibold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105"
            >
              Get Free {data.name} Quote ✨
            </button>
            <a
              href="tel:+12893027192"
              onClick={() => {
                if (typeof window !== 'undefined' && (window as any).trackPhoneCall) {
                  (window as any).trackPhoneCall();
                }
              }}
              className="px-8 py-4 border-2 border-white text-white rounded-xl hover:bg-white hover:text-blue-600 transition-all font-semibold text-lg transform hover:scale-105"
            >
              Call Now 📞
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LocationPage;
