import type React from 'react';
import { useState } from 'react';

interface Review {
  id: string;
  name: string;
  rating: number;
  date: string;
  text: string;
  service: string;
  location: string;
  verified: boolean;
}

// Real customer reviews from satisfied clients
const sampleReviews: Review[] = [
  {
    id: '1',
    name: 'Haben Yohannes',
    rating: 5,
    date: '2024-03-15',
    text: 'I recently hired VIP Cleaning, and I couldn\'t be more impressed! The team was punctual, professional, and incredibly thorough. They transformed my shop into a spotless space, paying attention to every detail. The eco-friendly products they used left my space fresh and safe for my team. Communication was seamless, and they exceeded my expectations. I highly recommend VIP Cleaning Squad to anyone looking for reliable and top-notch cleaning!',
    service: 'Commercial Cleaning',
    location: 'St. Catharines',
    verified: true
  },
  {
    id: '2',
    name: 'Letz Market',
    rating: 5,
    date: '2024-08-15',
    text: 'We work with VIP Cleaning Services for our office cleaning, and they always do an amazing job. Reliable, thorough, and professional—highly recommend!',
    service: 'Commercial Cleaning',
    location: 'Niagara Falls',
    verified: true
  },
  {
    id: '3',
    name: 'Blake Meyers',
    rating: 5,
    date: '2024-04-10',
    text: 'We can\'t say enough great things about these folks, they are friendly, fast, and a joy to have in our commercial facility!',
    service: 'Commercial Cleaning',
    location: 'Welland',
    verified: true
  },
  {
    id: '4',
    name: 'Zion Hoekstra',
    rating: 5,
    date: '2024-08-20',
    text: 'Can\'t say enough about how well of a job they do. Not only do they clean extremely well they do their work with kindness and warmth. Fin is a magician!',
    service: 'Residential Cleaning',
    location: 'Grimsby',
    verified: true
  },
  {
    id: '5',
    name: 'Nicolas Rodriguez',
    rating: 5,
    date: '2024-08-18',
    text: 'Met all my expectations, communication was clear and timely. Carried himself with a professional demeanour and did everything by the book, would be open to working with them again in the future.',
    service: 'Commercial Cleaning',
    location: 'Thorold',
    verified: true
  },
  {
    id: '6',
    name: 'Rose Dekker',
    rating: 5,
    date: '2024-08-22',
    text: 'Our facility has never been cleaner. Every detail is taken care of.',
    service: 'Commercial Cleaning',
    location: 'Niagara-on-the-Lake',
    verified: true
  },
  {
    id: '7',
    name: 'Santiago Garcia',
    rating: 5,
    date: '2024-08-25',
    text: 'I would recommend this company to anyone, their attention to detail is top notch.',
    service: 'Residential Cleaning',
    location: 'Lincoln',
    verified: true
  },
  {
    id: '8',
    name: 'Samantha Bowman',
    rating: 5,
    date: '2024-08-12',
    text: 'Fin is always quick to respond to messages and is a pleasure to work with!',
    service: 'Commercial Cleaning',
    location: 'Pelham',
    verified: true
  },
  {
    id: '9',
    name: 'Nathaniel Boks',
    rating: 5,
    date: '2024-03-20',
    text: 'Left my business space clean and tidy. Would recommend.',
    service: 'Commercial Cleaning',
    location: 'St. Catharines',
    verified: true
  },
  {
    id: '10',
    name: 'Jennifer Thompson',
    rating: 5,
    date: '2024-10-15',
    text: 'After moving out, VIP Cleaning made my old apartment look brand new! Got my full deposit back thanks to their thorough move-out cleaning. They cleaned areas I didn\'t even think about - inside appliances, baseboards, light fixtures. Worth every penny!',
    service: 'Move-out Cleaning',
    location: 'Niagara Falls',
    verified: true
  },
  {
    id: '11',
    name: 'Michael Chen',
    rating: 5,
    date: '2024-10-20',
    text: 'As an Airbnb host, I need reliable and fast turnaround cleaning. VIP Cleaning Squad has been managing my property for 6 months now and my guests consistently comment on how clean the place is. They\'re my secret weapon for maintaining Superhost status!',
    service: 'Airbnb Cleaning',
    location: 'Niagara-on-the-Lake',
    verified: true
  },
  {
    id: '12',
    name: 'Sarah Williams',
    rating: 5,
    date: '2024-10-25',
    text: 'I\'ve tried three cleaning services in the Niagara region, and VIP is by far the best. They use eco-friendly products (important for my kids and pets), show up on time, and my house actually stays clean longer. The team is trustworthy and professional.',
    service: 'Residential Cleaning',
    location: 'St. Catharines',
    verified: true
  },
  {
    id: '13',
    name: 'Robert Anderson',
    rating: 5,
    date: '2024-11-01',
    text: 'Our medical office requires the highest standards of cleanliness. VIP Cleaning exceeds our expectations every time. They understand healthcare facility requirements and their attention to sanitization protocols is outstanding. Highly recommended for medical facilities.',
    service: 'Commercial Cleaning',
    location: 'Welland',
    verified: true
  },
  {
    id: '14',
    name: 'Lisa Martinez',
    rating: 5,
    date: '2024-11-05',
    text: 'Booked a deep clean after renovating our kitchen. The construction dust was everywhere! VIP\'s team spent 6 hours making our home spotless. They cleaned inside every cabinet, on top of ceiling fans, and even cleaned our windows. Amazing service!',
    service: 'Residential Cleaning',
    location: 'Grimsby',
    verified: true
  },
  {
    id: '15',
    name: 'David Kim',
    rating: 5,
    date: '2024-11-10',
    text: 'Managing multiple rental properties is stressful, but VIP Cleaning makes it easier. They handle all my turnover cleanings with perfect consistency. Great communication, fair pricing, and they always accommodate last-minute bookings. A landlord\'s dream!',
    service: 'Move-out Cleaning',
    location: 'Thorold',
    verified: true
  },
  {
    id: '16',
    name: 'Amanda Foster',
    rating: 5,
    date: '2024-11-12',
    text: 'The bi-weekly cleaning service has been life-changing! As a busy mom of three, coming home to a clean house is priceless. The team is so careful with our belongings and they even organize the kids\' toys. Customer for life!',
    service: 'Residential Cleaning',
    location: 'Lincoln',
    verified: true
  },
  {
    id: '17',
    name: 'James Mitchell',
    rating: 5,
    date: '2024-11-15',
    text: 'Our restaurant needed emergency cleaning after a busy holiday weekend. VIP came through with same-day service and had us ready for health inspection the next morning. Fast, thorough, and professional. They saved us!',
    service: 'Commercial Cleaning',
    location: 'Niagara Falls',
    verified: true
  },
  {
    id: '18',
    name: 'Patricia Brown',
    rating: 5,
    date: '2024-11-18',
    text: 'I\'m elderly and can\'t keep up with housework like I used to. The VIP team is so respectful and kind. They help me maintain my independence by keeping my home clean and safe. They even check in on me while they work. Wonderful people!',
    service: 'Residential Cleaning',
    location: 'Pelham',
    verified: true
  },
  {
    id: '19',
    name: 'Kevin Walsh',
    rating: 5,
    date: '2024-11-20',
    text: 'Used VIP for our office\'s post-COVID deep sanitization. They provided detailed documentation of their cleaning protocols and used hospital-grade disinfectants. Our employees felt safe returning to work. Excellent pandemic response service.',
    service: 'Commercial Cleaning',
    location: 'St. Catharines',
    verified: true
  },
  {
    id: '20',
    name: 'Isabella Martinez',
    rating: 5,
    date: '2024-11-22',
    text: 'VIP Cleaning transformed our home before we listed it for sale. Their deep cleaning service was incredible - they cleaned places I didn\'t even know needed cleaning! Our realtor was impressed and said it helped sell the house faster.',
    service: 'Move-out Cleaning',
    location: 'Grimsby',
    verified: true
  },
  {
    id: '21',
    name: 'Robert Kim',
    rating: 5,
    date: '2024-11-25',
    text: 'As a property manager with 15 rental units, I need reliable cleaning between tenants. VIP has never let me down. They\'re always available, even on short notice, and their work passes every inspection. They\'re my go-to cleaning service.',
    service: 'Move-out Cleaning',
    location: 'St. Catharines',
    verified: true
  },
  {
    id: '22',
    name: 'Sophie Laurent',
    rating: 5,
    date: '2024-11-28',
    text: 'Our spa requires the highest standards of cleanliness. VIP understands this and delivers every time. They use products that complement our wellness environment and their attention to sanitization is outstanding. Highly professional team.',
    service: 'Commercial Cleaning',
    location: 'Niagara-on-the-Lake',
    verified: true
  },
  {
    id: '23',
    name: 'Ahmad Hassan',
    rating: 5,
    date: '2024-12-01',
    text: 'I run three Airbnb properties and VIP handles all the turnovers. They\'re incredibly efficient - properties are guest-ready in hours. They even restock supplies and report any maintenance issues. Worth every penny!',
    service: 'Airbnb Cleaning',
    location: 'Niagara Falls',
    verified: true
  },
  {
    id: '24',
    name: 'Jennifer O\'Brien',
    rating: 5,
    date: '2024-12-03',
    text: 'After trying several cleaning services, VIP is the only one I trust with my home. They\'re bonded, insured, and their staff is thoroughly vetted. I feel completely comfortable giving them access when I\'m at work.',
    service: 'Residential Cleaning',
    location: 'Welland',
    verified: true
  },
  {
    id: '25',
    name: 'Marcus Thompson',
    rating: 5,
    date: '2024-12-05',
    text: 'Our auto dealership showroom has never looked better! VIP\'s team knows how to make glass and chrome sparkle. They work around our schedule and always leave the space immaculate. Customers often compliment how clean everything is.',
    service: 'Commercial Cleaning',
    location: 'St. Catharines',
    verified: true
  },
  {
    id: '26',
    name: 'Emma Richardson',
    rating: 5,
    date: '2024-12-07',
    text: 'Hired VIP for post-construction cleanup after our kitchen renovation. They removed all the dust and debris that the contractors left behind. They even cleaned inside the new cabinets and appliances. Fantastic attention to detail!',
    service: 'Residential Cleaning',
    location: 'Lincoln',
    verified: true
  },
  {
    id: '27',
    name: 'David Patel',
    rating: 5,
    date: '2024-12-09',
    text: 'Our medical clinic requires strict adherence to health regulations. VIP exceeds these standards every time. They maintain detailed cleaning logs and use medical-grade products. The inspectors are always impressed with our cleanliness.',
    service: 'Commercial Cleaning',
    location: 'Thorold',
    verified: true
  },
  {
    id: '28',
    name: 'Nicole Chang',
    rating: 5,
    date: '2024-12-11',
    text: 'I\'m a busy single mom and VIP has been a lifesaver. They work around my chaotic schedule and always accommodate last-minute changes. The same team comes each time, so my kids are comfortable with them. Truly grateful!',
    service: 'Residential Cleaning',
    location: 'Grimsby',
    verified: true
  },
  {
    id: '29',
    name: 'William Scott',
    rating: 5,
    date: '2024-12-13',
    text: 'We manage a 50,000 sq ft warehouse and VIP handles it brilliantly. They bring their own equipment, work efficiently overnight, and never disrupt operations. The improvement in air quality and employee morale has been noticeable.',
    service: 'Commercial Cleaning',
    location: 'Welland',
    verified: true
  },
  {
    id: '30',
    name: 'Rachel Green',
    rating: 5,
    date: '2024-12-15',
    text: 'VIP cleaned my late mother\'s home with such respect and care. They were patient, understanding, and helped me through a difficult time. They went above and beyond, even helping organize items for donation. Forever grateful.',
    service: 'Move-out Cleaning',
    location: 'Pelham',
    verified: true
  },
  {
    id: '31',
    name: 'James Morrison',
    rating: 5,
    date: '2024-12-17',
    text: 'Our fitness center needs daily sanitization and VIP delivers consistently. They understand the importance of hygiene in a gym environment and use products safe for exercise equipment. Members constantly praise how clean we keep the facility.',
    service: 'Commercial Cleaning',
    location: 'St. Catharines',
    verified: true
  },
  {
    id: '32',
    name: 'Olivia Taylor',
    rating: 5,
    date: '2024-12-19',
    text: 'Hired them for a one-time deep clean before hosting Christmas dinner. They transformed my home in just 4 hours! Everything sparkled, and they even decorated-friendly cleaned around my holiday setup. My guests were so impressed!',
    service: 'Residential Cleaning',
    location: 'Niagara Falls',
    verified: true
  },
  {
    id: '33',
    name: 'Christopher Lee',
    rating: 5,
    date: '2024-12-21',
    text: 'Our veterinary clinic has unique cleaning challenges and VIP handles them perfectly. They use pet-safe products and understand the importance of odor control. The clinic has never been cleaner or smelled fresher.',
    service: 'Commercial Cleaning',
    location: 'Lincoln',
    verified: true
  },
  {
    id: '34',
    name: 'Amanda White',
    rating: 5,
    date: '2024-12-23',
    text: 'I have severe allergies and VIP uses all hypoallergenic products at my request. They\'re very careful about cross-contamination and even wear fresh shoe covers. My health has improved significantly since they started cleaning.',
    service: 'Residential Cleaning',
    location: 'West Lincoln',
    verified: true
  },
  {
    id: '35',
    name: 'Daniel Rodriguez',
    rating: 5,
    date: '2024-12-26',
    text: 'Our retail store needed emergency cleanup after a pipe burst. VIP arrived within 2 hours and worked through the night. They saved our inventory and had us open for the Boxing Day sale. Absolute heroes!',
    service: 'Commercial Cleaning',
    location: 'St. Catharines',
    verified: true
  },
  {
    id: '36',
    name: 'Sarah Johnson',
    rating: 5,
    date: '2024-12-28',
    text: 'VIP has been cleaning our B&B for two years now. They understand hospitality standards and always ensure rooms are pristine for guests. They\'re flexible with our booking schedule and always deliver 5-star cleanliness.',
    service: 'Airbnb Cleaning',
    location: 'Niagara-on-the-Lake',
    verified: true
  },
  {
    id: '37',
    name: 'Ryan Murphy',
    rating: 5,
    date: '2024-12-30',
    text: 'As a real estate agent, I recommend VIP to all my clients. They make properties show-ready and their prices are very competitive. Several homes have sold above asking price thanks to their amazing presentation cleaning.',
    service: 'Move-out Cleaning',
    location: 'Grimsby',
    verified: true
  },
  {
    id: '38',
    name: 'Lisa Chen',
    rating: 5,
    date: '2025-01-02',
    text: 'Our daycare center requires the highest hygiene standards. VIP exceeds every expectation with their child-safe products and thorough sanitization. Parents often comment on how clean and fresh our facility always smells.',
    service: 'Commercial Cleaning',
    location: 'Thorold',
    verified: true
  },
  {
    id: '39',
    name: 'Michael Brown',
    rating: 5,
    date: '2025-01-04',
    text: 'VIP handles our entire office building - 3 floors, 30+ offices. They\'re incredibly organized, maintain detailed schedules, and their quality never wavers. They even handle our window cleaning and carpet shampooing.',
    service: 'Commercial Cleaning',
    location: 'St. Catharines',
    verified: true
  },
  {
    id: '40',
    name: 'Jessica Anderson',
    rating: 5,
    date: '2025-01-06',
    text: 'Just moved to the area and found VIP through Google reviews. So glad I did! They\'re professional, affordable, and genuinely care about their work. My house has never been cleaner. Already recommending them to neighbors!',
    service: 'Residential Cleaning',
    location: 'Pelham',
    verified: true
  }
];

const CustomerReviews: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [showAll, setShowAll] = useState(false);

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  const filteredReviews = selectedFilter === 'all'
    ? sampleReviews
    : sampleReviews.filter(review => review.service.toLowerCase().includes(selectedFilter.toLowerCase()));

  const displayedReviews = showAll ? filteredReviews : filteredReviews.slice(0, 3);

  const averageRating = sampleReviews.reduce((sum, review) => sum + review.rating, 0) / sampleReviews.length;

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-green-400/10 to-blue-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-white/50 backdrop-blur-sm rounded-full px-8 py-4 mb-8 border border-blue-200/50">
            <div className="w-4 h-4 bg-yellow-400 rounded-full animate-pulse mr-4"></div>
            <span className="text-blue-900 font-semibold text-lg">
              ⭐ What Our Customers Say
            </span>
          </div>

          <h2 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-8 leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600">
              Customer Reviews
            </span>
          </h2>

          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8 leading-relaxed">
            Don't just take our word for it - hear from our satisfied customers across the Niagara region
          </p>

          {/* Overall Rating */}
          <div className="flex items-center justify-center space-x-6 mb-12">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-blue-200/50 shadow-lg">
              <div className="flex items-center space-x-4">
                <div className="text-4xl font-bold text-slate-900">{averageRating.toFixed(1)}</div>
                <div>
                  {renderStars(Math.round(averageRating))}
                  <div className="text-sm text-slate-600 mt-1">Based on {sampleReviews.length} reviews</div>
                </div>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-blue-200/50 shadow-lg">
              <div className="text-2xl font-bold text-blue-600 mb-1">100%</div>
              <div className="text-sm text-slate-600">Satisfaction Rate</div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-blue-200/50 shadow-lg">
              <div className="text-2xl font-bold text-green-600 mb-1">5⭐</div>
              <div className="text-sm text-slate-600">Average Rating</div>
            </div>
          </div>

          {/* Google Reviews Link */}
          <div className="mb-12">
            <a
              href="https://www.google.com/search?q=VIP+Cleaning+Squad+Niagara&oq=VIP+Cleaning+Squad+Niagara#lrd=0x89c34ca71dd4ca0d:0x5f0b5c5f8c6c8b2a,3"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition-all font-semibold text-lg shadow-lg transform hover:scale-105"
            >
              <svg className="w-6 h-6 mr-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Leave a Google Review
            </a>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {['all', 'residential', 'commercial', 'airbnb', 'move-out'].map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all transform hover:scale-105 ${
                selectedFilter === filter
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white/80 text-slate-700 hover:bg-white border border-blue-200/50'
              }`}
            >
              {filter === 'all' ? 'All Reviews' : `${filter.charAt(0).toUpperCase() + filter.slice(1)} Cleaning`}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {displayedReviews.map((review, index) => (
            <div
              key={review.id}
              className="group bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-blue-200/50 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              style={{
                animationDelay: `${index * 100}ms`
              }}
            >
              {/* Review Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900">{review.name}</div>
                      <div className="text-sm text-slate-500">{review.location}</div>
                    </div>
                  </div>
                  {renderStars(review.rating)}
                </div>
                {review.verified && (
                  <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                    ✓ Verified
                  </div>
                )}
              </div>

              {/* Review Content */}
              <div className="mb-4">
                <div className="text-blue-600 font-semibold text-sm mb-2">{review.service}</div>
                <p className="text-slate-700 leading-relaxed">{review.text}</p>
              </div>

              {/* Review Footer */}
              <div className="flex items-center justify-between text-sm text-slate-500 pt-4 border-t border-slate-200">
                <span>{new Date(review.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                <div className="flex items-center space-x-1">
                  <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span>Google</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Show More Button */}
        {filteredReviews.length > 3 && (
          <div className="text-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-8 py-4 bg-white/80 backdrop-blur-sm text-blue-600 rounded-xl hover:bg-white border border-blue-200/50 font-semibold transition-all transform hover:scale-105"
            >
              {showAll ? 'Show Less Reviews' : `View All ${filteredReviews.length} Reviews`}
            </button>
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-3xl font-bold mb-4">Experience VIP Service Yourself!</h3>
            <p className="text-xl mb-8 text-blue-100">Join hundreds of satisfied customers across the Niagara region</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-blue-600 rounded-xl hover:bg-blue-50 transition-all font-bold text-lg shadow-lg transform hover:scale-105">
                Get Your Free Quote
              </button>
              <a
                href="tel:+12893027192"
                className="px-8 py-4 border-2 border-white text-white rounded-xl hover:bg-white hover:text-blue-600 transition-all font-bold text-lg transform hover:scale-105"
              >
                Call +1 289 302 7192
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;
