import type React from 'react';

interface ServiceAreasProps {
  onNavigate: (page: string) => void;
}

interface ServiceLocation {
  name: string;
  slug: string;
  population: string;
  responseTime: string;
  coverage: 'primary' | 'secondary' | 'extended';
  landmarks: string[];
  image: string;
  description: string;
}

const serviceLocations: ServiceLocation[] = [
  {
    name: 'St. Catharines',
    slug: 'st-catharines',
    population: '133,113',
    responseTime: '30 minutes',
    coverage: 'primary',
    landmarks: ['Brock University', 'Port Dalhousie', 'Welland Canal'],
    image: '/api/placeholder/400/250',
    description: 'Our headquarters location with fastest response times and full service availability.'
  },
  {
    name: 'Niagara Falls',
    slug: 'niagara-falls',
    population: '88,071',
    responseTime: '45 minutes',
    coverage: 'primary',
    landmarks: ['Niagara Falls', 'Rainbow Bridge', 'Fallsview Casino'],
    image: '/api/placeholder/400/250',
    description: 'Full cleaning services for this world-famous tourist destination.'
  },
  {
    name: 'Welland',
    slug: 'welland',
    population: '52,293',
    responseTime: '35 minutes',
    coverage: 'primary',
    landmarks: ['Welland Canal', 'Merritt Park', 'Welland Hospital'],
    image: '/api/placeholder/400/250',
    description: 'Comprehensive residential and commercial cleaning services.'
  },
  {
    name: 'Grimsby',
    slug: 'grimsby',
    population: '27,314',
    responseTime: '40 minutes',
    coverage: 'secondary',
    landmarks: ['Grimsby Beach', 'Forty Creek Distillery', 'Beamer Memorial'],
    image: '/api/placeholder/400/250',
    description: 'Quality cleaning services for this charming lakeside community.'
  },
  {
    name: 'Lincoln',
    slug: 'lincoln',
    population: '24,834',
    responseTime: '45 minutes',
    coverage: 'secondary',
    landmarks: ['Jordan Village', 'Cave Spring Cellars', 'Ball\'s Falls'],
    image: '/api/placeholder/400/250',
    description: 'Serving rural and suburban properties with professional care.'
  },
  {
    name: 'Thorold',
    slug: 'thorold',
    population: '19,043',
    responseTime: '25 minutes',
    coverage: 'primary',
    landmarks: ['Thorold Tunnel', 'Lock 7 Viewing Centre', 'Battle of Beaverdams Park'],
    image: '/api/placeholder/400/250',
    description: 'Close to our base with quick response times for all services.'
  },
  {
    name: 'Pelham',
    slug: 'pelham',
    population: '17,110',
    responseTime: '50 minutes',
    coverage: 'secondary',
    landmarks: ['Short Hills Provincial Park', 'Fonthill', 'Ridgeville'],
    image: '/api/placeholder/400/250',
    description: 'Specialized cleaning for rural properties and country homes.'
  },
  {
    name: 'Niagara-on-the-Lake',
    slug: 'niagara-on-the-lake',
    population: '17,511',
    responseTime: '55 minutes',
    coverage: 'extended',
    landmarks: ['Shaw Festival Theatre', 'Fort George', 'Historic Old Town'],
    image: '/api/placeholder/400/250',
    description: 'Premium cleaning services for historic homes and luxury properties.'
  }
];

const getCoverageColor = (coverage: string) => {
  switch (coverage) {
    case 'primary': return 'bg-green-100 text-green-800';
    case 'secondary': return 'bg-blue-100 text-blue-800';
    case 'extended': return 'bg-purple-100 text-purple-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getCoverageBadge = (coverage: string) => {
  switch (coverage) {
    case 'primary': return '⭐ Primary';
    case 'secondary': return '🎯 Secondary';
    case 'extended': return '📍 Extended';
    default: return coverage;
  }
};

export default function ServiceAreas({ onNavigate }: ServiceAreasProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-green-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">Service Areas</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
            Professional cleaning services across the entire Niagara region.
            We're proud to serve 8 communities with fast, reliable service.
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

      {/* Coverage Map Info */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Coverage Areas</h2>
            <p className="text-lg text-gray-600 mb-8">
              We provide different levels of service coverage throughout the Niagara region,
              ensuring every community gets the attention it deserves.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                <div className="text-2xl mb-2">⭐</div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Primary Coverage</h3>
                <p className="text-green-700 text-sm">
                  Same-day service available, fastest response times, all services offered
                </p>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                <div className="text-2xl mb-2">🎯</div>
                <h3 className="text-lg font-semibold text-blue-800 mb-2">Secondary Coverage</h3>
                <p className="text-blue-700 text-sm">
                  Next-day service, comprehensive cleaning options, regular scheduling
                </p>
              </div>

              <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
                <div className="text-2xl mb-2">📍</div>
                <h3 className="text-lg font-semibold text-purple-800 mb-2">Extended Coverage</h3>
                <p className="text-purple-700 text-sm">
                  Advance booking required, premium services for special properties
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {serviceLocations.map((location) => (
              <div
                key={location.slug}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group"
                onClick={() => onNavigate(location.slug)}
              >
                <div className="relative">
                  <img
                    src={location.image}
                    alt={`Cleaning services in ${location.name}`}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 text-xs font-medium rounded-full ${getCoverageColor(location.coverage)}`}>
                      {getCoverageBadge(location.coverage)}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{location.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{location.description}</p>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Population:</span>
                      <span className="font-medium">{location.population}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Response Time:</span>
                      <span className="font-medium text-green-600">{location.responseTime}</span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <p className="text-xs text-gray-500 mb-2">Key Landmarks:</p>
                    <div className="flex flex-wrap gap-1">
                      {location.landmarks.slice(0, 2).map((landmark, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                        >
                          {landmark}
                        </span>
                      ))}
                      {location.landmarks.length > 2 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          +{location.landmarks.length - 2} more
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate(location.slug);
                    }}
                    className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    View Details →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Guarantee */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Service Guarantee</h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
            No matter which area you're in, you get the same VIP treatment:
            professional service, eco-friendly products, and 100% satisfaction guarantee.
          </p>

          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl mb-2">🏆</div>
              <h3 className="font-semibold mb-1">Quality Promise</h3>
              <p className="text-blue-200 text-sm">Same high standards everywhere</p>
            </div>

            <div className="text-center">
              <div className="text-3xl mb-2">🚗</div>
              <h3 className="font-semibold mb-1">Reliable Service</h3>
              <p className="text-blue-200 text-sm">On-time, every time</p>
            </div>

            <div className="text-center">
              <div className="text-3xl mb-2">🌿</div>
              <h3 className="font-semibold mb-1">Eco-Friendly</h3>
              <p className="text-blue-200 text-sm">Safe for your family & pets</p>
            </div>

            <div className="text-center">
              <div className="text-3xl mb-2">💯</div>
              <h3 className="font-semibold mb-1">Satisfaction</h3>
              <p className="text-blue-200 text-sm">100% guaranteed</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-50 to-blue-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Choose your location above or get an instant quote for any area we serve
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('get-quote')}
              className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors text-lg"
            >
              Get Instant Quote 💰
            </button>

            <a
              href="tel:+12893027192"
              className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-lg"
            >
              Call (289) 302-7192 📞
            </a>
          </div>

          <p className="text-gray-500 mt-4 text-sm">
            Don't see your area? Call us! We're expanding and may serve your location.
          </p>
        </div>
      </section>
    </div>
  );
}
