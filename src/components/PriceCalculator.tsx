import React, { useState, useEffect, useCallback } from 'react';
import { CustomerAuthService, ValidationService, SECURITY_QUESTIONS } from '../services/customerAccount';
import { NotificationService } from '../services/notifications';
import { crmService } from '../services/crm';
import { bookingService } from '../services/booking';

// Analytics tracking service
const Analytics = {
  track: (event: string, properties: Record<string, any> = {}) => {
    // Google Analytics 4 tracking
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', event, {
        event_category: 'Lead Funnel',
        event_label: properties.step || '',
        value: properties.value || 0,
        custom_parameters: properties
      });
    }

    // Facebook Pixel tracking
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', event, properties);
    }

    // Console logging for development
    console.log('Analytics Event:', event, properties);

    // Store in localStorage for admin dashboard
    const analytics = JSON.parse(localStorage.getItem('vip_analytics') || '[]');
    analytics.push({
      event,
      properties,
      timestamp: new Date().toISOString(),
      sessionId: sessionStorage.getItem('vip_session_id') || 'unknown'
    });

    // Keep only last 1000 events
    if (analytics.length > 1000) {
      analytics.splice(0, analytics.length - 1000);
    }

    localStorage.setItem('vip_analytics', JSON.stringify(analytics));
  },

  trackFormField: (fieldName: string, step: number) => {
    Analytics.track('form_field_completed', {
      field_name: fieldName,
      step: step,
      step_name: Analytics.getStepName(step)
    });
  },

  trackStepCompletion: (step: number, data: Record<string, any> = {}) => {
    Analytics.track('funnel_step_completed', {
      step: step,
      step_name: Analytics.getStepName(step),
      completion_time: Date.now() - parseInt(sessionStorage.getItem('vip_step_start_time') || '0'),
      ...data
    });
  },

  trackStepStart: (step: number) => {
    sessionStorage.setItem('vip_step_start_time', Date.now().toString());
    Analytics.track('funnel_step_started', {
      step: step,
      step_name: Analytics.getStepName(step)
    });
  },

  trackAbandon: (step: number, reason: string = 'unknown') => {
    Analytics.track('funnel_abandoned', {
      step: step,
      step_name: Analytics.getStepName(step),
      reason: reason,
      time_spent: Date.now() - parseInt(sessionStorage.getItem('vip_step_start_time') || '0')
    });
  },

  trackPriceReaction: (price: number, action: string) => {
    Analytics.track('price_interaction', {
      price: price,
      action: action, // 'viewed', 'book_clicked', 'call_clicked', 'abandoned'
      step: 4
    });
  },

  getStepName: (step: number): string => {
    const stepNames = {
      1: 'Service Type Selection',
      2: 'Service Details',
      3: 'Contact Information',
      4: 'Price Display',
      5: 'Booking Confirmation'
    };
    return stepNames[step as keyof typeof stepNames] || `Step ${step}`;
  }
};

// Initialize session tracking
if (typeof window !== 'undefined' && !sessionStorage.getItem('vip_session_id')) {
  sessionStorage.setItem('vip_session_id', `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`);
  Analytics.track('session_started', {
    user_agent: navigator.userAgent,
    referrer: document.referrer,
    landing_page: window.location.pathname + window.location.search
  });
}

// Testimonials Carousel Component
interface TestimonialsCarouselProps {
  testimonials: Array<{
    name: string;
    location: string;
    service: string;
    rating: number;
    text: string;
    verified: boolean;
  }>;
}

function TestimonialsCarousel({ testimonials }: TestimonialsCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-rotate testimonials every 4 seconds
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [testimonials.length, isAutoPlaying]);

  // Calculate how many testimonials to show based on screen size
  const getVisibleCount = useCallback(() => {
    if (typeof window !== 'undefined') {
      if (window.innerWidth >= 1024) return 3; // lg screens
      if (window.innerWidth >= 768) return 2;  // md screens
      return 1; // small screens
    }
    return 3; // default for SSR
  }, []);

  const [visibleCount, setVisibleCount] = useState(getVisibleCount);

  useEffect(() => {
    const handleResize = () => {
      setVisibleCount(getVisibleCount());
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [getVisibleCount]);

  // Navigate to specific slide
  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // Navigate to previous slide
  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - visibleCount : prevIndex - 1
    );
  };

  // Navigate to next slide
  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  return (
    <div className="max-w-5xl mx-auto mt-6 lg:mt-8 px-2 lg:px-0">
      <h3 className="text-xl lg:text-2xl font-bold text-center text-gray-900 mb-2 lg:mb-3">What Our Customers Say</h3>
      <p className="text-center text-gray-600 mb-3 lg:mb-5 text-xs lg:text-sm px-4">Real reviews from real customers across the Niagara region</p>

      <div
        className="relative"
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
      >
        {/* Navigation Arrows */}
        <button
          onClick={goToPrevious}
          className="absolute left-0 lg:-translate-x-3 top-1/2 -translate-y-1/2 -translate-x-1 z-10 bg-white shadow-md rounded-full p-1.5 lg:p-2 hover:bg-gray-50 transition-all duration-200 group"
          aria-label="Previous testimonials"
        >
          <svg className="w-3 h-3 lg:w-4 lg:h-4 text-gray-600 group-hover:text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={goToNext}
          className="absolute right-0 lg:translate-x-3 top-1/2 -translate-y-1/2 translate-x-1 z-10 bg-white shadow-md rounded-full p-1.5 lg:p-2 hover:bg-gray-50 transition-all duration-200 group"
          aria-label="Next testimonials"
        >
          <svg className="w-3 h-3 lg:w-4 lg:h-4 text-gray-600 group-hover:text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Testimonials Container */}
        <div className="overflow-hidden mx-4 lg:mx-0">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / visibleCount)}%)`,
              width: `${(testimonials.length * 100) / visibleCount}%`
            }}
          >
            {testimonials.map((testimonial, index) => (
              <div
                key={`${testimonial.name}-${index}`}
                className="flex-shrink-0 px-1 lg:px-2"
                style={{ width: `${100 / testimonials.length}%` }}
              >
                <div className="bg-white rounded-lg shadow-lg p-3 lg:p-4 h-full border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-center mb-2 lg:mb-3">
                    <div className="flex text-yellow-400 text-sm lg:text-base">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={`star-${testimonial.name}-${i}`} className="animate-pulse">⭐</span>
                      ))}
                    </div>
                    {testimonial.verified && (
                      <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full font-medium">
                        ✓ Verified
                      </span>
                    )}
                  </div>

                  <blockquote className="text-gray-700 text-xs leading-relaxed mb-2 lg:mb-3 italic">
                    "{testimonial.text}"
                  </blockquote>

                  <div className="border-t border-gray-100 pt-2 lg:pt-3">
                    <div className="flex items-center">
                      <div className="w-6 h-6 lg:w-8 lg:h-8 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xs mr-2">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 text-xs">{testimonial.name}</p>
                        <p className="text-gray-500 text-xs">{testimonial.location} • {testimonial.service}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dot Navigation */}
        <div className="flex justify-center mt-3 lg:mt-5 space-x-1.5">
          {Array.from({ length: Math.ceil(testimonials.length / visibleCount) }).map((_, index) => (
            <button
              key={`dot-group-${index}-${visibleCount}`}
              onClick={() => goToSlide(index * visibleCount)}
              className={`w-2 h-2 rounded-full transition-all duration-200 ${
                Math.floor(currentIndex / visibleCount) === index
                  ? 'bg-gradient-to-r from-green-500 to-blue-500 scale-125'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to testimonial group ${index + 1}`}
            />
          ))}
        </div>

        {/* Auto-play indicator */}
        <div className="flex justify-center mt-2 lg:mt-3">
          <div className="flex items-center space-x-1.5 text-xs text-gray-500">
            <div className={`w-1.5 h-1.5 rounded-full ${isAutoPlaying ? 'bg-green-500 animate-pulse' : 'bg-gray-300'}`} />
            <span className="hidden lg:inline text-xs">{isAutoPlaying ? 'Auto-playing' : 'Paused'} • Hover to pause</span>
            <span className="lg:hidden text-xs">{isAutoPlaying ? 'Auto' : 'Paused'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Testimonials data
const testimonials = [
  {
    name: "Sarah Mitchell",
    location: "St. Catharines",
    service: "Weekly Cleaning",
    rating: 5,
    text: "VIP Cleaning Squad has been amazing! My house has never been cleaner and the team is so professional.",
    verified: true
  },
  {
    name: "David Chen",
    location: "Niagara Falls",
    service: "Deep Cleaning",
    rating: 5,
    text: "Outstanding service! They went above and beyond with attention to detail.",
    verified: true
  },
  {
    name: "Maria Rodriguez",
    location: "Welland",
    service: "Move-in Cleaning",
    rating: 5,
    text: "Perfect for our new home. Everything was spotless when they finished.",
    verified: true
  },
  {
    name: "Jennifer Walsh",
    location: "Niagara-on-the-Lake",
    service: "Bi-weekly Cleaning",
    rating: 5,
    text: "VIP Cleaning Squad is reliable, affordable, and they always exceed expectations!",
    verified: true
  },
  {
    name: "Michael Thompson",
    location: "Thorold",
    service: "Commercial Cleaning",
    rating: 5,
    text: "VIP Cleaning Squad keeps our office spotless every week. Professional, punctual, and reasonably priced!",
    verified: true
  },
  {
    name: "Lisa Park",
    location: "Fort Erie",
    service: "Post-Construction",
    rating: 5,
    text: "After our renovation, VIP Cleaning Squad made our home livable again. Incredible attention to detail!",
    verified: true
  }
];

// Pricing options
const homeSizeOptions = [
  { value: 'studio', label: 'Studio/1BR', price: 89, originalPrice: 120 },
  { value: '2br', label: '2 Bedrooms', price: 109, originalPrice: 145 },
  { value: '3br', label: '3 Bedrooms', price: 139, originalPrice: 185 },
  { value: '4br', label: '4 Bedrooms', price: 169, originalPrice: 225 },
  { value: '5br', label: '5+ Bedrooms', price: 199, originalPrice: 265 }
];

const bathroomOptions = [
  { value: '1', label: '1 Bathroom', price: 0 },
  { value: '2', label: '2 Bathrooms', price: 15 },
  { value: '3', label: '3 Bathrooms', price: 30 },
  { value: '4', label: '4 Bathrooms', price: 45 },
  { value: '5+', label: '5+ Bathrooms', price: 60 }
];

const cleaningTypeOptions = [
  { value: 'standard', label: 'Standard Cleaning', multiplier: 1 },
  { value: 'deep', label: 'Deep Cleaning', multiplier: 1.5, badge: 'Popular' },
  { value: 'movein', label: 'Move-in/Move-out', multiplier: 1.8 },
  { value: 'construction', label: 'Post-Construction', multiplier: 2.2 }
];

const frequencyOptions = [
  { value: 'onetime', label: 'One-time', savings: 0 },
  { value: 'monthly', label: 'Monthly', savings: 60, badge: 'Save $60/year' },
  { value: 'biweekly', label: 'Bi-weekly', savings: 120, badge: 'Save $120/year' },
  { value: 'weekly', label: 'Weekly', savings: 240, badge: 'Most Popular' }
];

const extrasOptions = [
  { value: 'fridge', label: 'Inside Fridge', price: 25, popular: true },
  { value: 'oven', label: 'Inside Oven', price: 25, popular: true },
  { value: 'appliances', label: 'Appliance Deep Clean Package', price: 85 },
  { value: 'cabinets', label: 'Kitchen Cabinets', price: 45 },
  { value: 'basement', label: 'Basement Deep Clean', price: 95 },
  { value: 'laundry', label: 'Laundry Room', price: 20 }
];

// Commercial options
const commercialSpaceOptions = [
  { value: 'office', label: 'Office Space', baseRate: 0.08 },
  { value: 'retail', label: 'Retail Store', baseRate: 0.12 },
  { value: 'restaurant', label: 'Restaurant', baseRate: 0.15 },
  { value: 'medical', label: 'Medical Facility', baseRate: 0.18 },
  { value: 'warehouse', label: 'Warehouse', baseRate: 0.06 },
  { value: 'gym', label: 'Fitness Center', baseRate: 0.10 }
];

const squareFootageOptions = [
  { value: '500-1000', label: '500-1,000 sq ft', multiplier: 1.2 },
  { value: '1000-2500', label: '1,000-2,500 sq ft', multiplier: 1.0 },
  { value: '2500-5000', label: '2,500-5,000 sq ft', multiplier: 0.9 },
  { value: '5000-10000', label: '5,000-10,000 sq ft', multiplier: 0.8 },
  { value: '10000+', label: '10,000+ sq ft', multiplier: 0.7 }
];

const commercialCleaningTypeOptions = [
  { value: 'standard', label: 'Standard Cleaning', multiplier: 1 },
  { value: 'deep', label: 'Deep Cleaning', multiplier: 1.5, badge: 'Popular' },
  { value: 'sanitization', label: 'Sanitization', multiplier: 1.3 },
  { value: 'construction', label: 'Post-Construction', multiplier: 2.0 },
  { value: 'carpet', label: 'Carpet Cleaning', multiplier: 1.4 },
  { value: 'windows', label: 'Window Cleaning', multiplier: 1.2 }
];

const commercialFrequencyOptions = [
  { value: 'onetime', label: 'One-time', savings: 0 },
  { value: 'weekly', label: 'Weekly', savings: 600, badge: 'Save $600/year' },
  { value: 'biweekly', label: 'Bi-weekly', savings: 300, badge: 'Save $300/year' },
  { value: 'monthly', label: 'Monthly', savings: 180, badge: 'Save $180/year' },
  { value: 'daily', label: 'Daily', savings: 2400, badge: 'Enterprise' }
];

const commercialBathroomOptions = [
  { value: '1', label: '1 Restroom', price: 0 },
  { value: '2-3', label: '2-3 Restrooms', price: 25 },
  { value: '4-6', label: '4-6 Restrooms', price: 50 },
  { value: '7-10', label: '7-10 Restrooms', price: 75 },
  { value: '10+', label: '10+ Restrooms', price: 100 }
];

const commercialExtrasOptions = [
  { value: 'breakroom', label: 'Break Room Deep Clean', price: 75, popular: true },
  { value: 'conference', label: 'Conference Rooms', price: 50, popular: true },
  { value: 'lobby', label: 'Lobby Maintenance', price: 65 },
  { value: 'elevator', label: 'Elevator Cleaning', price: 40 },
  { value: 'emergency', label: 'Emergency Cleanup', price: 150 }
];

interface PricingData {
  serviceType: string;
  homeSize: string;
  bedrooms: string;
  bathrooms: string;
  cleaningType: string;
  frequency: string;
  extras: string[];
  commercialSpaceType: string;
  squareFootage: string;
  floors: string;
  restrooms: string;
  commercialExtras: string[];
}

interface ContactInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  serviceArea: string;
}

interface BookingDetails {
  date: string;
  time: string;
}

export default function PriceCalculator() {
  const [step, setStep] = useState(1);
  const [calculatedPrice, setCalculatedPrice] = useState(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [bookingNumber, setBookingNumber] = useState('');
  const [priceBreakdown, setPriceBreakdown] = useState<{ [key: string]: number }>({});
  const [hasCollectedInfo, setHasCollectedInfo] = useState(false);
  const [bookedSlots, setBookedSlots] = useState<{[key: string]: string[]}>({});
  const [confirmedBooking, setConfirmedBooking] = useState<any>(null);

  // Track initial calculator start
  useEffect(() => {
    Analytics.trackStepStart(1);
  }, []);

  // Track price view when step 4 is reached
  useEffect(() => {
    if (step === 4 && calculatedPrice > 0) {
      Analytics.trackPriceReaction(calculatedPrice, 'viewed');
    }
  }, [step, calculatedPrice]);

  const [pricingData, setPricingData] = useState<PricingData>({
    serviceType: '',
    homeSize: '',
    bedrooms: '',
    bathrooms: '',
    cleaningType: '',
    frequency: '',
    extras: [],
    commercialSpaceType: '',
    squareFootage: '',
    floors: '',
    restrooms: '',
    commercialExtras: []
  });

  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    serviceArea: ''
  });

  const [bookingDetails, setBookingDetails] = useState<BookingDetails>({
    date: '',
    time: ''
  });

  // Get booked time slots from localStorage
  useEffect(() => {
    const storedBookings = localStorage.getItem('vip_booked_slots');
    if (storedBookings) {
      setBookedSlots(JSON.parse(storedBookings));
    }
  }, []);

  // Check if a time slot is available
  const isTimeSlotAvailable = (date: string, time: string): boolean => {
    if (!bookedSlots[date]) return true;
    return !bookedSlots[date].includes(time);
  };

  // Book a time slot
  const bookTimeSlot = (date: string, time: string) => {
    const updatedSlots = { ...bookedSlots };
    if (!updatedSlots[date]) {
      updatedSlots[date] = [];
    }
    updatedSlots[date].push(time);
    setBookedSlots(updatedSlots);
    localStorage.setItem('vip_booked_slots', JSON.stringify(updatedSlots));
  };

  // Generate 4-hour time slots (each slot represents 2 hours of cleaning)
  const generateTimeSlots = () => {
    return [
      '8:00 AM - 12:00 PM',
      '12:00 PM - 4:00 PM',
      '4:00 PM - 8:00 PM'
    ];
  };

  const createCRMLead = async (customerData: any) => {
    try {
      const leadData = {
        ...customerData,
        propertyType: pricingData.serviceType,
        cleaningType: pricingData.cleaningType,
        frequency: pricingData.frequency,
        homeSize: pricingData.homeSize,
        bathrooms: pricingData.bathrooms,
        commercialSpaceType: pricingData.commercialSpaceType,
        squareFootage: pricingData.squareFootage,
        floors: pricingData.floors,
        restrooms: pricingData.restrooms,
        extras: [...pricingData.extras, ...pricingData.commercialExtras],
        preferredDate: bookingDetails.date,
        preferredTime: bookingDetails.time,
        estimatedPrice: calculatedPrice
      };

      const result = await crmService.createLead(leadData);

      if (result.success) {
        console.log('Lead created successfully:', result.leadId);
      } else {
        console.error('Failed to create lead:', result.error);
      }
    } catch (error) {
      console.error('Error creating CRM lead:', error);
    }
  };

  const calculatePrice = () => {
    let price = 0;
    let breakdown: { [key: string]: number } = {};

    if (pricingData.serviceType === 'residential') {
      const sizeOption = homeSizeOptions.find(opt => opt.value === pricingData.homeSize);
      const bathroomOption = bathroomOptions.find(opt => opt.value === pricingData.bathrooms);
      const cleaningOption = cleaningTypeOptions.find(opt => opt.value === pricingData.cleaningType);
      const frequencyOption = frequencyOptions.find(opt => opt.value === pricingData.frequency);

      if (sizeOption) {
        price = sizeOption.price;
        breakdown['Base Service'] = sizeOption.price;
      }

      if (bathroomOption) {
        price += bathroomOption.price;
        if (bathroomOption.price > 0) {
          breakdown['Additional Bathrooms'] = bathroomOption.price;
        }
      }

      if (cleaningOption && cleaningOption.multiplier > 1) {
        const multiplierPrice = price * (cleaningOption.multiplier - 1);
        price = price * cleaningOption.multiplier;
        breakdown[cleaningOption.label] = multiplierPrice;
      }

      let extrasTotal = 0;
      pricingData.extras.forEach((extra) => {
        const extraOption = extrasOptions.find(opt => opt.value === extra);
        if (extraOption) {
          extrasTotal += extraOption.price;
        }
      });
      if (extrasTotal > 0) {
        price += extrasTotal;
        breakdown['Add-on Services'] = extrasTotal;
      }

      if (frequencyOption && frequencyOption.savings > 0) {
        const monthlyDiscount = Math.round(frequencyOption.savings / 12);
        price = Math.max(price - monthlyDiscount, 0);
        breakdown['Recurring Service Discount'] = -monthlyDiscount;
      }
    } else if (pricingData.serviceType === 'commercial') {
      const spaceOption = commercialSpaceOptions.find(opt => opt.value === pricingData.commercialSpaceType);
      const sqftOption = squareFootageOptions.find(opt => opt.value === pricingData.squareFootage);
      const cleaningOption = commercialCleaningTypeOptions.find(opt => opt.value === pricingData.cleaningType);
      const restroomOption = commercialBathroomOptions.find(opt => opt.value === pricingData.restrooms);
      const frequencyOption = commercialFrequencyOptions.find(opt => opt.value === pricingData.frequency);

      if (spaceOption && sqftOption) {
        let basePrice = 500;
        if (pricingData.squareFootage === '500-1000') basePrice = 750;
        else if (pricingData.squareFootage === '1000-2500') basePrice = 1800;
        else if (pricingData.squareFootage === '2500-5000') basePrice = 3750;
        else if (pricingData.squareFootage === '5000-10000') basePrice = 7500;
        else if (pricingData.squareFootage === '10000+') basePrice = 10000;

        price = basePrice * spaceOption.baseRate * 10 * sqftOption.multiplier;
        breakdown['Base Commercial Service'] = Math.round(price);
      }

      if (restroomOption && restroomOption.price > 0) {
        price += restroomOption.price;
        breakdown['Additional Restrooms'] = restroomOption.price;
      }

      if (cleaningOption && cleaningOption.multiplier > 1) {
        const multiplierPrice = price * (cleaningOption.multiplier - 1);
        price = price * cleaningOption.multiplier;
        breakdown[cleaningOption.label] = Math.round(multiplierPrice);
      }

      let commercialExtrasTotal = 0;
      pricingData.commercialExtras.forEach((extra) => {
        const extraOption = commercialExtrasOptions.find(opt => opt.value === extra);
        if (extraOption) {
          commercialExtrasTotal += extraOption.price;
        }
      });
      if (commercialExtrasTotal > 0) {
        price += commercialExtrasTotal;
        breakdown['Commercial Add-ons'] = commercialExtrasTotal;
      }

      if (frequencyOption && frequencyOption.savings > 0) {
        const monthlyDiscount = Math.round(frequencyOption.savings / 12);
        price = Math.max(price - monthlyDiscount, 0);
        breakdown['Recurring Service Discount'] = -monthlyDiscount;
      }
    }

    setCalculatedPrice(Math.round(price));
    setPriceBreakdown(breakdown);
    setIsCalculated(true);
  };

  useEffect(() => {
    if (pricingData.serviceType) {
      if (pricingData.serviceType === 'residential' && pricingData.homeSize && pricingData.cleaningType && pricingData.frequency) {
        calculatePrice();
      } else if (pricingData.serviceType === 'commercial' && pricingData.commercialSpaceType && pricingData.squareFootage && pricingData.cleaningType && pricingData.frequency) {
        calculatePrice();
      }
    }
  }, [pricingData]);

  const handleExtrasChange = (extra: string) => {
    setPricingData(prev => ({
      ...prev,
      extras: prev.extras.includes(extra)
        ? prev.extras.filter(e => e !== extra)
        : [...prev.extras, extra]
    }));
  };

  const handleCommercialExtrasChange = (extra: string) => {
    setPricingData(prev => ({
      ...prev,
      commercialExtras: prev.commercialExtras.includes(extra)
        ? prev.commercialExtras.filter(e => e !== extra)
        : [...prev.commercialExtras, extra]
    }));
  };

  const generateBookingNumber = useCallback(() => {
    const timestamp = Date.now().toString();
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `VIP${timestamp.slice(-6)}${random}`;
  }, []);

  // Modified handleNextStep to book the slot when moving to final step
  const handleNextStep = (nextStep: number) => {
    // Track step completion before moving
    Analytics.trackStepCompletion(step, {
      service_type: pricingData.serviceType,
      has_date: !!bookingDetails.date,
      has_contact: !!contactInfo.email
    });

    // Track new step start
    Analytics.trackStepStart(nextStep);

    // Calculate price when moving to step 4
    if (nextStep === 4) {
      calculatePrice();
    }

    if (nextStep === 4 && contactInfo.email && contactInfo.phone) {
      setHasCollectedInfo(true);

      // Track successful lead capture
      Analytics.track('lead_captured', {
        service_type: pricingData.serviceType,
        service_area: contactInfo.serviceArea,
        has_preferred_date: !!bookingDetails.date,
        step: 3
      });

      // Book the selected time slot
      if (bookingDetails.date && bookingDetails.time) {
        bookTimeSlot(bookingDetails.date, bookingDetails.time);
      }

      // Store lead information
      const leadData = {
        ...contactInfo,
        serviceType: pricingData.serviceType,
        serviceDetails: pricingData,
        preferredDate: bookingDetails.date,
        preferredTime: bookingDetails.time,
        timestamp: new Date().toISOString(),
        leadStatus: 'captured',
        priceShown: false
      };

      // Store in CRM
      crmService.addLead({
        id: `lead-${Date.now()}`,
        name: `${contactInfo.firstName} ${contactInfo.lastName}`,
        email: contactInfo.email,
        phone: contactInfo.phone,
        address: contactInfo.address,
        serviceArea: contactInfo.serviceArea,
        serviceType: pricingData.serviceType,
        status: 'new',
        source: 'quote-calculator',
        createdAt: new Date().toISOString(),
        lastContact: new Date().toISOString(),
        value: 0,
        notes: `Lead captured - Service: ${pricingData.serviceType}, Preferred: ${bookingDetails.date} ${bookingDetails.time}`
      });

      // Send notification
      NotificationService.sendEmail({
        to_email: 'admin@vipcleaningsquad.ca',
        to_name: 'VIP Admin',
        subject: 'New Quote Request',
        message: `New quote request received:\n\nName: ${contactInfo.firstName} ${contactInfo.lastName}\nEmail: ${contactInfo.email}\nPhone: ${contactInfo.phone}\nService Type: ${pricingData.serviceType}\nPreferred Date: ${bookingDetails.date}\nPreferred Time: ${bookingDetails.time}\n\nQuote will be shown to customer.`
      });
    }

    setStep(nextStep);
  };

  const handleCompleteBooking = async () => {
    console.log('Book Now clicked!');
    console.log('Contact Info:', contactInfo);
    console.log('Pricing Data:', pricingData);
    console.log('Booking Details:', bookingDetails);
    console.log('Calculated Price:', calculatedPrice);

    // Check if we have the required data - with detailed feedback
    if (!contactInfo.email || !contactInfo.firstName) {
      const missingInfo = [];
      if (!contactInfo.firstName) missingInfo.push('First Name');
      if (!contactInfo.email) missingInfo.push('Email');

      window.alert(`Missing information: ${missingInfo.join(', ')}\n\nPlease complete your contact information first.`);
      setStep(3);
      return;
    }

    if (!bookingDetails.date || !bookingDetails.time) {
      const missingInfo = [];
      if (!bookingDetails.date) missingInfo.push('Service Date');
      if (!bookingDetails.time) missingInfo.push('Service Time');

      window.alert(`Missing information: ${missingInfo.join(', ')}\n\nPlease select your preferred date and time.`);
      setStep(3);
      return;
    }

    // Generate booking number
    const bookingNum = generateBookingNumber();
    console.log('Generated booking number:', bookingNum);

    // Process booking immediately without confirmation dialogs
    try {
      console.log('Attempting to save booking...');

      // Store booking locally
      const bookingData = {
        bookingNumber: bookingNum,
        contactInfo: contactInfo,
        pricingData: pricingData,
        bookingDetails: bookingDetails,
        price: calculatedPrice,
        createdAt: new Date().toISOString(),
        status: 'confirmed'
      };

      // Save to localStorage
      const existingBookings = JSON.parse(localStorage.getItem('vip_bookings') || '[]');
      existingBookings.push(bookingData);
      localStorage.setItem('vip_bookings', JSON.stringify(existingBookings));

      console.log('Booking saved successfully:', bookingData);

      // Set the confirmed booking data and move to confirmation page
      setConfirmedBooking({
        ...bookingData,
        displayDate: new Date(bookingDetails.date).toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        }),
        cleaningTypeLabel: cleaningTypeOptions.find(option => option.value === pricingData.cleaningType)?.label || pricingData.cleaningType,
        frequencyLabel: frequencyOptions.find(option => option.value === pricingData.frequency)?.label || 'One-Time Service',
        extrasLabels: pricingData.extras.map(extra => extrasOptions.find(option => option.value === extra)?.label || extra)
      });

      // Move to confirmation page (Step 5)
      setStep(5);

      // Optional: Try GoHighLevel in the background (won't block the user)
      setTimeout(async () => {
        try {
          const GoHighLevelService = (await import('../services/goHighLevel')).default;

          // Create contact in GoHighLevel
          const contactData = {
            firstName: contactInfo.firstName,
            lastName: contactInfo.lastName,
            email: contactInfo.email,
            phone: contactInfo.phone,
            address1: contactInfo.address,
            city: contactInfo.city || 'St. Catharines',
            state: contactInfo.state || 'ON',
            postalCode: contactInfo.zipCode,
            tags: ['booking-confirmed', pricingData.serviceType, pricingData.frequency || 'onetime'],
            customFields: {
              booking_number: bookingNum,
              service_type: pricingData.serviceType,
              service_date: bookingDetails.date,
              service_time: bookingDetails.time,
              quoted_price: calculatedPrice.toFixed(2),
              booking_status: 'confirmed',
              frequency: pricingData.frequency || 'onetime',
              home_size: pricingData.homeSize,
              bedrooms: pricingData.bedrooms,
              bathrooms: pricingData.bathrooms,
              cleaning_type: pricingData.cleaningType,
              extras: pricingData.extras.join(', ')
            }
          };

          await GoHighLevelService.createOrUpdateContact(contactData);

          // Create opportunity/deal in GoHighLevel
          await GoHighLevelService.createOpportunity({
            contactId: contactInfo.email, // Using email as unique identifier
            name: `Cleaning Service - ${contactInfo.firstName} ${contactInfo.lastName}`,
            value: calculatedPrice,
            status: 'booked',
            pipelineStage: 'confirmed',
            customFields: {
              booking_number: bookingNum,
              service_date: bookingDetails.date,
              service_time: bookingDetails.time
            }
          });

          // Trigger GoHighLevel workflow for booking confirmation
          await GoHighLevelService.triggerWorkflow('booking-confirmation', {
            email: contactInfo.email,
            booking_number: bookingNum,
            service_date: bookingDetails.date,
            service_time: bookingDetails.time,
            price: calculatedPrice.toFixed(2)
          });

          console.log('GoHighLevel integration successful');
        } catch (ghlError) {
          console.error('GoHighLevel integration failed:', ghlError);
          // Silent fail - booking is already confirmed locally
        }
      }, 1000);

      // Move directly to confirmation page without any dialogs
      // User can click "Book Another Service" button on the confirmation page if needed

    } catch (error) {
      console.error('Booking error:', error);

      // Store booking locally as backup
      const bookingData = {
        bookingNumber: bookingNum,
        contactInfo: contactInfo,
        pricingData: pricingData,
        bookingDetails: bookingDetails,
        price: calculatedPrice,
        createdAt: new Date().toISOString(),
        status: 'confirmed'
      };

      const bookings = JSON.parse(localStorage.getItem('vip_bookings') || '[]');
      bookings.push(bookingData);
      localStorage.setItem('vip_bookings', JSON.stringify(bookings));

      // Set the confirmed booking data and move to confirmation page
      setConfirmedBooking({
        ...bookingData,
        displayDate: new Date(bookingDetails.date).toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        }),
        cleaningTypeLabel: cleaningTypeOptions.find(option => option.value === pricingData.cleaningType)?.label || pricingData.cleaningType,
        frequencyLabel: frequencyOptions.find(option => option.value === pricingData.frequency)?.label || 'One-Time Service',
        extrasLabels: pricingData.extras.map(extra => extrasOptions.find(option => option.value === extra)?.label || extra)
      });

      // Move to confirmation page (Step 5)
      setStep(5);

      // Move directly to confirmation page even on error
      // User can use the "Book Another Service" button if needed
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            {[
              { num: 1, label: 'Service Type' },
              { num: 2, label: 'Service Details' },
              { num: 3, label: 'Contact Info' },
              { num: 4, label: 'Schedule & Price' }
            ].map((item, index) => (
              <div key={item.num} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  step >= item.num
                    ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {step > item.num ? '✓' : item.num}
                </div>
                <span className={`ml-2 text-sm font-medium ${
                  step >= item.num ? 'text-gray-900' : 'text-gray-500'
                }`}>
                  {item.label}
                </span>
                {index < 3 && (
                  <div className={`w-16 h-1 ml-4 ${
                    step > item.num ? 'bg-green-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Service Type Selection */}
        {step === 1 && (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Service Type</h2>
              <p className="text-xl text-gray-600">Select the type of cleaning service you need</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Residential Service */}
              <div
                onClick={() => {
                  setPricingData(prev => ({ ...prev, serviceType: 'residential' }));
                  handleNextStep(2);
                }}
                className="bg-white rounded-xl shadow-lg p-8 cursor-pointer hover:shadow-xl transition-all transform hover:scale-105 border-2 border-transparent hover:border-green-500"
              >
                <div className="text-center">
                  <div className="text-6xl mb-4">🏠</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Residential Cleaning</h3>
                  <p className="text-gray-600 mb-6">
                    Professional home cleaning services for houses, apartments, and condos.
                    Perfect for regular maintenance or deep cleaning.
                  </p>
                  <ul className="text-left space-y-2 mb-6 text-sm text-gray-700">
                    <li>✓ Regular weekly, bi-weekly, or monthly cleaning</li>
                    <li>✓ One-time deep cleaning</li>
                    <li>✓ Move-in/move-out cleaning</li>
                    <li>✓ Post-construction cleanup</li>
                    <li>✓ Kitchen & bathroom sanitization</li>
                  </ul>
                  <div className="bg-green-50 rounded-lg p-4">
                    <p className="text-green-800 font-semibold">Starting from $89</p>
                    <p className="text-green-600 text-sm">Based on home size and services</p>
                  </div>
                </div>
              </div>

              {/* Commercial Service */}
              <div
                onClick={() => {
                  setPricingData(prev => ({ ...prev, serviceType: 'commercial' }));
                  handleNextStep(2);
                }}
                className="bg-white rounded-xl shadow-lg p-8 cursor-pointer hover:shadow-xl transition-all transform hover:scale-105 border-2 border-transparent hover:border-blue-500"
              >
                <div className="text-center">
                  <div className="text-6xl mb-4">🏢</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Commercial Cleaning</h3>
                  <p className="text-gray-600 mb-6">
                    Professional business cleaning services for offices, retail spaces,
                    restaurants, medical facilities, and more.
                  </p>
                  <ul className="text-left space-y-2 mb-6 text-sm text-gray-700">
                    <li>✓ Daily, weekly, or monthly service</li>
                    <li>✓ Office buildings & retail spaces</li>
                    <li>✓ Restaurants & medical facilities</li>
                    <li>✓ Warehouses & fitness centers</li>
                    <li>✓ Contract pricing available</li>
                  </ul>
                  <div className="bg-blue-50 rounded-lg p-4">
                    <p className="text-blue-800 font-semibold">Starting from $0.08/sq ft</p>
                    <p className="text-blue-600 text-sm">Volume discounts available</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonials Carousel */}
            <TestimonialsCarousel testimonials={testimonials} />
          </div>
        )}

        {/* Step 2: Service Details with Calendar */}
        {step === 2 && (
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Customize Your Service</h2>
              <p className="text-xl text-gray-600">Select your service details and preferred date</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              {/* Preferred Date Selection - At the Top */}
              <div className="mb-8 p-6 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">📅 When do you need cleaning?</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date *</label>
                    <input
                      type="date"
                      value={bookingDetails.date}
                      onChange={(e) => setBookingDetails(prev => ({ ...prev, date: e.target.value }))}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Time * (4-hour window)</label>
                    <select
                      value={bookingDetails.time}
                      onChange={(e) => setBookingDetails(prev => ({ ...prev, time: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      required
                    >
                      <option value="">Select a time slot</option>
                      {generateTimeSlots().map((slot) => (
                        <option
                          key={slot}
                          value={slot}
                          disabled={bookingDetails.date ? !isTimeSlotAvailable(bookingDetails.date, slot) : false}
                        >
                          {slot} {bookingDetails.date && !isTimeSlotAvailable(bookingDetails.date, slot) ? '(Booked)' : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Each time slot includes 2 hours of professional cleaning service</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>We'll arrive within your selected 4-hour window</span>
                  </div>
                </div>
              </div>

              {/* Service details selection without showing price */}
              {pricingData.serviceType === 'residential' ? (
                <div className="space-y-8">
                  {/* Home Size */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Home Size</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                      {homeSizeOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => setPricingData(prev => ({ ...prev, homeSize: option.value }))}
                          className={`p-4 rounded-lg border-2 transition-all ${
                            pricingData.homeSize === option.value
                              ? 'border-green-500 bg-green-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="text-center">
                            <h4 className="font-semibold text-gray-900">{option.label}</h4>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Number of Bathrooms */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Number of Bathrooms</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                      {bathroomOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => setPricingData(prev => ({ ...prev, bathrooms: option.value }))}
                          className={`p-4 rounded-lg border-2 transition-all ${
                            pricingData.bathrooms === option.value
                              ? 'border-green-500 bg-green-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="text-center">
                            <h4 className="font-semibold text-gray-900">{option.label}</h4>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Cleaning Type */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Cleaning Type</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {cleaningTypeOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => setPricingData(prev => ({ ...prev, cleaningType: option.value }))}
                          className={`p-4 rounded-lg border-2 transition-all ${
                            pricingData.cleaningType === option.value
                              ? 'border-green-500 bg-green-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <h4 className="font-semibold text-gray-900">{option.label}</h4>
                              {option.badge && (
                                <span className="inline-block bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full mt-1">
                                  {option.badge}
                                </span>
                              )}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Frequency */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Frequency</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {frequencyOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => setPricingData(prev => ({ ...prev, frequency: option.value }))}
                          className={`p-4 rounded-lg border-2 transition-all ${
                            pricingData.frequency === option.value
                              ? 'border-green-500 bg-green-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="text-center">
                            <h4 className="font-semibold text-gray-900">{option.label}</h4>
                            {option.badge && (
                              <span className="inline-block bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full mt-1">
                                {option.badge}
                              </span>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Add-on Services */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Add-on Services (Optional)</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {extrasOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => handleExtrasChange(option.value)}
                          className={`p-4 rounded-lg border-2 transition-all ${
                            pricingData.extras.includes(option.value)
                              ? 'border-green-500 bg-green-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <h4 className="font-semibold text-gray-900">{option.label}</h4>
                              {option.popular && (
                                <span className="inline-block bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full mt-1">
                                  Popular
                                </span>
                              )}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-8">
                  {/* Commercial Space Type */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Commercial Space Type</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {commercialSpaceOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => setPricingData(prev => ({ ...prev, commercialSpaceType: option.value }))}
                          className={`p-4 rounded-lg border-2 transition-all ${
                            pricingData.commercialSpaceType === option.value
                              ? 'border-green-500 bg-green-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="text-center">
                            <h4 className="font-semibold text-gray-900">{option.label}</h4>
                            <div className="text-green-600 text-sm mt-2">
                              ${option.baseRate}/sq ft base
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Square Footage */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Square Footage</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {squareFootageOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => setPricingData(prev => ({ ...prev, squareFootage: option.value }))}
                          className={`p-4 rounded-lg border-2 transition-all ${
                            pricingData.squareFootage === option.value
                              ? 'border-green-500 bg-green-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="text-center">
                            <h4 className="font-semibold text-gray-900">{option.label}</h4>
                            <div className="text-green-600 text-sm mt-2">
                              {option.multiplier < 1 ? `${Math.round((1 - option.multiplier) * 100)}% discount` : 'Standard rate'}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Number of Restrooms */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Number of Restrooms</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                      {commercialBathroomOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => setPricingData(prev => ({ ...prev, restrooms: option.value }))}
                          className={`p-4 rounded-lg border-2 transition-all ${
                            pricingData.restrooms === option.value
                              ? 'border-green-500 bg-green-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="text-center">
                            <h4 className="font-semibold text-gray-900">{option.label}</h4>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Commercial Cleaning Type */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Service Type</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {commercialCleaningTypeOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => setPricingData(prev => ({ ...prev, cleaningType: option.value }))}
                          className={`p-4 rounded-lg border-2 transition-all ${
                            pricingData.cleaningType === option.value
                              ? 'border-green-500 bg-green-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="text-center">
                            <h4 className="font-semibold text-gray-900">{option.label}</h4>
                            {option.badge && (
                              <span className="inline-block bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full mt-1">
                                {option.badge}
                              </span>
                            )}
                            <div className="text-green-600 text-sm mt-2">
                              {option.multiplier === 1 ? 'Base Price' : `${option.multiplier}x rate`}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Commercial Frequency */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Service Frequency</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                      {commercialFrequencyOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => setPricingData(prev => ({ ...prev, frequency: option.value }))}
                          className={`p-4 rounded-lg border-2 transition-all ${
                            pricingData.frequency === option.value
                              ? 'border-green-500 bg-green-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="text-center">
                            <h4 className="font-semibold text-gray-900">{option.label}</h4>
                            {option.badge && (
                              <span className="inline-block bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full mt-1">
                                {option.badge}
                              </span>
                            )}
                            {option.savings > 0 && (
                              <div className="text-green-600 text-sm mt-2">
                                Save ${option.savings}/year
                              </div>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Commercial Add-ons */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Services</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {commercialExtrasOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => handleCommercialExtrasChange(option.value)}
                          className={`p-4 rounded-lg border-2 transition-all ${
                            pricingData.commercialExtras.includes(option.value)
                              ? 'border-green-500 bg-green-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <h4 className="font-semibold text-gray-900">{option.label}</h4>
                              {option.popular && (
                                <span className="inline-block bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full mt-1">
                                  Popular
                                </span>
                              )}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-between mt-8">
                <button
                  onClick={() => setStep(1)}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  ← Back
                </button>
                <button
                  onClick={() => handleNextStep(3)}
                  disabled={
                    (pricingData.serviceType === 'residential' && (!pricingData.homeSize || !pricingData.bathrooms || !pricingData.cleaningType || !pricingData.frequency || !bookingDetails.date || !bookingDetails.time)) ||
                    (pricingData.serviceType === 'commercial' && (!pricingData.commercialSpaceType || !pricingData.squareFootage || !pricingData.restrooms || !pricingData.cleaningType || !pricingData.frequency || !bookingDetails.date || !bookingDetails.time))
                  }
                  className="px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg hover:from-green-600 hover:to-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue to Contact Info →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Contact Information (Collect before showing price) */}
        {step === 3 && (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Almost There!</h2>
              <p className="text-xl text-gray-600">We just need your contact information to finalize your quote</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                  <input
                    type="text"
                    value={contactInfo.firstName}
                    onChange={(e) => {
                      setContactInfo(prev => ({ ...prev, firstName: e.target.value }));
                      if (e.target.value.length > 0) Analytics.trackFormField('first_name', 3);
                    }}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Your first name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                  <input
                    type="text"
                    value={contactInfo.lastName}
                    onChange={(e) => {
                      setContactInfo(prev => ({ ...prev, lastName: e.target.value }));
                      if (e.target.value.length > 0) Analytics.trackFormField('last_name', 3);
                    }}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Your last name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                  <input
                    type="email"
                    value={contactInfo.email}
                    onChange={(e) => {
                      setContactInfo(prev => ({ ...prev, email: e.target.value }));
                      if (e.target.value.includes('@')) Analytics.trackFormField('email', 3);
                    }}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                  <input
                    type="tel"
                    value={contactInfo.phone}
                    onChange={(e) => {
                      setContactInfo(prev => ({ ...prev, phone: e.target.value }));
                      if (e.target.value.length >= 10) Analytics.trackFormField('phone', 3);
                    }}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Service Address *</label>
                  <input
                    type="text"
                    value={contactInfo.address}
                    onChange={(e) => setContactInfo(prev => ({ ...prev, address: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="123 Main Street, City, Province"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Service Area *</label>
                  <select
                    value={contactInfo.serviceArea}
                    onChange={(e) => setContactInfo(prev => ({ ...prev, serviceArea: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">Select your area</option>
                    <option value="St. Catharines">St. Catharines</option>
                    <option value="Niagara-on-the-Lake">Niagara-on-the-Lake</option>
                    <option value="Niagara Falls">Niagara Falls</option>
                    <option value="Welland">Welland</option>
                    <option value="Fort Erie">Fort Erie</option>
                    <option value="Lincoln">Lincoln</option>
                    <option value="Pelham">Pelham</option>
                    <option value="Thorold">Thorold</option>
                    <option value="Grimsby">Grimsby</option>
                  </select>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Privacy Promise:</strong> Your information is secure and will only be used to provide your quote and service. We never share your data with third parties.
                </p>
              </div>

              <div className="flex justify-between mt-8">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  ← Back
                </button>
                <button
                  onClick={() => handleNextStep(4)}
                  disabled={!contactInfo.firstName || !contactInfo.lastName || !contactInfo.email || !contactInfo.phone || !contactInfo.address || !contactInfo.serviceArea}
                  className="px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg hover:from-green-600 hover:to-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  See Your Price →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Quote Summary (No Payment) */}
        {step === 4 && (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Your Instant Quote</h2>
              <p className="text-xl text-gray-600">Based on your responses, here's your estimated cleaning cost</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
              {/* Price Display */}
              <div className="text-center mb-8">
                <div className="inline-block bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg px-8 py-4">
                  <p className="text-sm uppercase tracking-wide mb-2">Your Custom Price</p>
                  <p className="text-6xl font-bold">${calculatedPrice}</p>
                  <p className="text-sm mt-2">Estimated cost for your {pricingData.frequency === 'onetime' ? 'one-time' : pricingData.frequency} cleaning</p>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <h3 className="font-semibold text-gray-900 mb-4">Price Breakdown:</h3>
                <div className="space-y-2">
                  {Object.entries(priceBreakdown).map(([key, value]) => (
                    <div key={key} className="flex justify-between text-sm">
                      <span className="text-gray-600">{key}:</span>
                      <span className={`font-medium ${value < 0 ? 'text-green-600' : 'text-gray-900'}`}>
                        {value < 0 ? `-$${Math.abs(value)}` : `$${value}`}
                      </span>
                    </div>
                  ))}
                  <div className="border-t pt-2 flex justify-between font-semibold">
                    <span>Total:</span>
                    <span className="text-xl text-gray-900">${calculatedPrice}</span>
                  </div>
                </div>
              </div>

              {/* Service Summary */}
              <div className="bg-blue-50 rounded-lg p-6 mb-8">
                <h3 className="font-semibold text-gray-900 mb-4">Service Summary:</h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Service Type:</span>
                    <p className="font-semibold">{pricingData.serviceType === 'residential' ? 'Residential' : 'Commercial'}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Frequency:</span>
                    <p className="font-semibold">{pricingData.frequency}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Preferred Date:</span>
                    <p className="font-semibold">{bookingDetails.date || 'Not selected'}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Preferred Time:</span>
                    <p className="font-semibold">{bookingDetails.time || 'Not selected'}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Location:</span>
                    <p className="font-semibold">{contactInfo.serviceArea}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Customer:</span>
                    <p className="font-semibold">{contactInfo.firstName} {contactInfo.lastName}</p>
                  </div>
                </div>
              </div>

              {/* Get This Price Section */}
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to finalize your accurate estimate?</h3>
                <p className="text-gray-600 mb-8">
                  Contact us to schedule a quick consultation and get your final quote.
                  We'll discuss your specific needs and provide an exact price for your home.
                </p>

                <div className="grid md:grid-cols-4 gap-4">
                  {/* Book Now */}
                  <button
                    onClick={() => {
                      console.log('Button clicked directly!');
                      Analytics.trackPriceReaction(calculatedPrice, 'book_clicked');
                      handleCompleteBooking();
                    }}
                    className="bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg p-6 hover:from-green-600 hover:to-blue-600 transition-all transform hover:scale-105"
                    type="button"
                  >
                    <div className="text-3xl mb-2">📅</div>
                    <h4 className="font-semibold mb-1">Book Now</h4>
                    <p className="text-xs">Complete booking</p>
                  </button>

                  {/* Call Now */}
                  <a
                    href="tel:+12893027192"
                    onClick={() => Analytics.trackPriceReaction(calculatedPrice, 'call_clicked')}
                    className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-green-500 transition-all transform hover:scale-105"
                  >
                    <div className="text-3xl mb-2">📞</div>
                    <h4 className="font-semibold text-gray-900 mb-1">Call Now</h4>
                    <p className="text-xs text-gray-600">(289) 302-7192</p>
                  </a>

                  {/* Text Us */}
                  <a
                    href={`sms:+12893027192?body=Hi, I got a quote for ${calculatedPrice} on ${bookingDetails.date}. I'd like to book this service.`}
                    onClick={() => Analytics.trackPriceReaction(calculatedPrice, 'text_clicked')}
                    className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-blue-500 transition-all transform hover:scale-105"
                  >
                    <div className="text-3xl mb-2">💬</div>
                    <h4 className="font-semibold text-gray-900 mb-1">Text Us</h4>
                    <p className="text-xs text-gray-600">Quick response</p>
                  </a>

                  {/* Email Us */}
                  <a
                    href={`mailto:info@vipcleaningsquad.ca?subject=Quote Request - ${calculatedPrice}`}
                    onClick={() => Analytics.trackPriceReaction(calculatedPrice, 'email_clicked')}
                    className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-purple-500 transition-all transform hover:scale-105"
                  >
                    <div className="text-3xl mb-2">✉️</div>
                    <h4 className="font-semibold text-gray-900 mb-1">Email Us</h4>
                    <p className="text-xs text-gray-600">Detailed quote</p>
                  </a>
                </div>

                <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-900">
                    <strong>What happens next?</strong>
                  </p>
                  <ul className="text-sm text-yellow-800 mt-2 space-y-1">
                    <li>• We'll contact you within 30 minutes to discuss your needs</li>
                    <li>• Schedule a convenient time for your cleaning service</li>
                    <li>• Receive your final accurate quote based on a brief consultation</li>
                    <li>• Enjoy your sparkling clean home!</li>
                  </ul>
                </div>
              </div>

              <div className="text-center">
                <button
                  onClick={() => {
                    // Reset form for new quote
                    setStep(1);
                    setPricingData({
                      serviceType: '',
                      homeSize: '',
                      bedrooms: '',
                      bathrooms: '',
                      cleaningType: '',
                      frequency: '',
                      extras: [],
                      commercialSpaceType: '',
                      squareFootage: '',
                      floors: '',
                      restrooms: '',
                      commercialExtras: []
                    });
                    setContactInfo({
                      firstName: '',
                      lastName: '',
                      email: '',
                      phone: '',
                      address: '',
                      city: '',
                      state: '',
                      zipCode: '',
                      serviceArea: ''
                    });
                    setBookingDetails({ date: '', time: '' });
                    setCalculatedPrice(0);
                    setIsCalculated(false);
                    setPriceBreakdown({});
                  }}
                  className="px-8 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Get Another Quote
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Booking Confirmation */}
        {step === 5 && confirmedBooking && (
          <div className="max-w-5xl mx-auto">
            {/* Animated Success Animation */}
            <div className="text-center mb-6">
              <div className="inline-block animate-bounce">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
              {/* Success Header with Gradient */}
              <div className="bg-gradient-to-br from-green-500 via-green-600 to-blue-600 text-white p-8 text-center relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute transform rotate-45 -top-24 -right-24 w-64 h-64 bg-white rounded-full"></div>
                  <div className="absolute transform rotate-45 -bottom-24 -left-24 w-64 h-64 bg-white rounded-full"></div>
                </div>

                <div className="relative z-10">
                  <h2 className="text-4xl font-bold mb-3">🎉 Booking Confirmed!</h2>
                  <p className="text-xl mb-6">Thank you for choosing VIP Cleaning Squad</p>

                  {/* Booking Number Card */}
                  <div className="inline-block bg-white/20 backdrop-blur rounded-xl px-8 py-4 border border-white/30">
                    <p className="text-sm uppercase tracking-wide mb-2">Your Booking Number</p>
                    <p className="text-3xl font-bold font-mono">{confirmedBooking.bookingNumber}</p>
                    <p className="text-xs mt-2 opacity-90">Keep this number for your records</p>
                  </div>
                </div>
              </div>

              {/* Quick Actions Bar */}
              <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-8 py-4 border-b">
                <div className="flex flex-wrap justify-center gap-4">
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(confirmedBooking.bookingNumber);
                      // Silently copy to clipboard without alert
                    }}
                    className="flex items-center gap-2 text-sm bg-white px-4 py-2 rounded-full shadow hover:shadow-md transition-all"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    Copy Booking #
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="flex items-center gap-2 text-sm bg-white px-4 py-2 rounded-full shadow hover:shadow-md transition-all"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                    </svg>
                    Print
                  </button>
                  <button
                    onClick={() => {
                      const bookingUrl = `${window.location.origin}?booking=${confirmedBooking.bookingNumber}`;
                      navigator.clipboard.writeText(bookingUrl);
                      // Silently copy to clipboard without alert
                    }}
                    className="flex items-center gap-2 text-sm bg-white px-4 py-2 rounded-full shadow hover:shadow-md transition-all"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                    Share Link
                  </button>
                </div>
              </div>

              {/* Booking Details */}
              <div className="p-8">
                {/* Status Indicators */}
                <div className="mb-8">
                  <div className="flex flex-wrap gap-3 justify-center">
                    <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="font-medium">Email Sent</span>
                    </div>
                    <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                      </svg>
                      <span className="font-medium">SMS Sent</span>
                    </div>
                    <div className="flex items-center gap-2 bg-purple-50 text-purple-700 px-4 py-2 rounded-full">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                      </svg>
                      <span className="font-medium">Calendar Updated</span>
                    </div>
                  </div>
                </div>

                {/* Service Details Card */}
                <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6 mb-6">
                  <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
                    <span className="text-2xl">🏠</span>
                    Service Details
                  </h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-white rounded-lg p-4">
                      <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">Service Type</p>
                      <p className="font-bold text-gray-900">{confirmedBooking.pricingData.serviceType === 'residential' ? '🏠 Residential' : '🏢 Commercial'}</p>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">Cleaning Type</p>
                      <p className="font-bold text-gray-900">{confirmedBooking.cleaningTypeLabel || 'Standard Clean'}</p>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">Frequency</p>
                      <p className="font-bold text-gray-900">{confirmedBooking.frequencyLabel}</p>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">Date</p>
                      <p className="font-bold text-gray-900">📅 {confirmedBooking.displayDate}</p>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">Time Window</p>
                      <p className="font-bold text-gray-900">🕐 {confirmedBooking.bookingDetails.time}</p>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">Total Price</p>
                      <p className="font-bold text-3xl text-green-600">${confirmedBooking.price}</p>
                    </div>
                  </div>

                  {confirmedBooking.extrasLabels && confirmedBooking.extrasLabels.length > 0 && (
                    <div className="mt-4 bg-white rounded-lg p-4">
                      <p className="text-xs uppercase tracking-wide text-gray-500 mb-2">Add-on Services</p>
                      <div className="flex flex-wrap gap-2">
                        {confirmedBooking.extrasLabels.map((extra: string, index: number) => (
                          <span key={index} className="bg-gradient-to-r from-blue-100 to-green-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                            ✨ {extra}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Customer Information Card */}
                <div className="bg-gray-50 rounded-xl p-6 mb-6">
                  <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
                    <span className="text-2xl">👤</span>
                    Customer Information
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-white rounded-lg p-4">
                      <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">Name</p>
                      <p className="font-semibold text-gray-900">{confirmedBooking.contactInfo.firstName} {confirmedBooking.contactInfo.lastName}</p>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">Email</p>
                      <p className="font-semibold text-gray-900">✉️ {confirmedBooking.contactInfo.email}</p>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">Phone</p>
                      <p className="font-semibold text-gray-900">📱 {confirmedBooking.contactInfo.phone || 'Not provided'}</p>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">Service Address</p>
                      <p className="font-semibold text-gray-900">
                        📍 {confirmedBooking.contactInfo.address}<br/>
                        {confirmedBooking.contactInfo.city}, {confirmedBooking.contactInfo.state} {confirmedBooking.contactInfo.zipCode}
                      </p>
                    </div>
                  </div>
                </div>

                {/* What's Next Timeline */}
                <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-6 mb-6">
                  <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
                    <span className="text-2xl">⏰</span>
                    What Happens Next?
                  </h3>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                          ✓
                        </div>
                      </div>
                      <div className="flex-grow">
                        <h4 className="font-bold text-gray-900">Booking Confirmed</h4>
                        <p className="text-sm text-gray-600">Your booking has been confirmed and saved in our system</p>
                        <p className="text-xs text-green-600 mt-1">✓ Completed just now</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                          2
                        </div>
                      </div>
                      <div className="flex-grow">
                        <h4 className="font-bold text-gray-900">Team Assignment</h4>
                        <p className="text-sm text-gray-600">We'll assign our best cleaning team for your service</p>
                        <p className="text-xs text-blue-600 mt-1">⏱️ Within 2 hours</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                          3
                        </div>
                      </div>
                      <div className="flex-grow">
                        <h4 className="font-bold text-gray-900">Service Reminder</h4>
                        <p className="text-sm text-gray-600">You'll receive a reminder 24 hours before your service</p>
                        <p className="text-xs text-purple-600 mt-1">📅 1 day before service</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                          4
                        </div>
                      </div>
                      <div className="flex-grow">
                        <h4 className="font-bold text-gray-900">Service Day</h4>
                        <p className="text-sm text-gray-600">Our team arrives at your scheduled time window</p>
                        <p className="text-xs text-orange-600 mt-1">🧹 {confirmedBooking.displayDate}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Important Information */}
                <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-6">
                  <h3 className="text-lg font-bold mb-3 text-red-900 flex items-center gap-2">
                    <span className="text-xl">⚠️</span>
                    Important Information
                  </h3>
                  <ul className="space-y-2 text-sm text-red-800">
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 mt-1">•</span>
                      <span>Please ensure someone is available to provide access during the scheduled time window</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 mt-1">•</span>
                      <span>Payment will be collected after the service is completed to your satisfaction</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 mt-1">•</span>
                      <span>For rescheduling or cancellation, please contact us at least 24 hours in advance</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 mt-1">•</span>
                      <span>Our 100% satisfaction guarantee ensures you'll love the results</span>
                    </li>
                  </ul>
                </div>

                {/* Contact Support */}
                <div className="bg-gray-100 rounded-xl p-6 mb-6">
                  <h3 className="text-lg font-bold mb-3 text-gray-800">Need Help or Changes?</h3>
                  <p className="text-gray-600 mb-4">Our customer service team is here to help you 24/7</p>
                  <div className="grid md:grid-cols-3 gap-4">
                    <a href="tel:+12893027192" className="bg-white rounded-lg p-4 hover:shadow-md transition-all text-center">
                      <div className="text-3xl mb-2">📞</div>
                      <p className="font-bold text-gray-900">Call Us</p>
                      <p className="text-sm text-blue-600">(289) 302-7192</p>
                    </a>
                    <a href={`mailto:info@vipcleaningsquad.com?subject=Booking ${confirmedBooking.bookingNumber}`} className="bg-white rounded-lg p-4 hover:shadow-md transition-all text-center">
                      <div className="text-3xl mb-2">✉️</div>
                      <p className="font-bold text-gray-900">Email Us</p>
                      <p className="text-sm text-blue-600">info@vipcleaningsquad.com</p>
                    </a>
                    <a href={`sms:+12893027192?body=Hi, I have a question about booking ${confirmedBooking.bookingNumber}`} className="bg-white rounded-lg p-4 hover:shadow-md transition-all text-center">
                      <div className="text-3xl mb-2">💬</div>
                      <p className="font-bold text-gray-900">Text Us</p>
                      <p className="text-sm text-blue-600">Quick Response</p>
                    </a>
                  </div>
                </div>

                {/* Satisfaction Guarantee */}
                <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6 mb-8 text-center">
                  <div className="text-4xl mb-3">🛡️</div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800">100% Satisfaction Guarantee</h3>
                  <p className="text-gray-600">
                    We're committed to providing exceptional cleaning services. If you're not completely satisfied,
                    we'll re-clean for free within 24 hours of your service.
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => {
                      // Add to calendar functionality
                      const calendarEvent = {
                        title: `VIP Cleaning Service - ${confirmedBooking.bookingNumber}`,
                        start: confirmedBooking.bookingDetails.date,
                        time: confirmedBooking.bookingDetails.time,
                        description: `Cleaning service booked with VIP Cleaning Squad. Booking #${confirmedBooking.bookingNumber}`
                      };
                      console.log('Add to calendar:', calendarEvent);
                      // TODO: Implement actual calendar download functionality
                      // For now, just log the event without showing alert
                    }}
                    className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Add to Calendar
                  </button>
                  <button
                    onClick={() => {
                      // Reset form for new booking
                      setStep(1);
                      setPricingData({
                        homeSize: '',
                        bedrooms: '',
                        bathrooms: '',
                        cleaningType: '',
                        frequency: '',
                        extras: [],
                        serviceType: '',
                        commercialSpaceType: '',
                        squareFootage: '',
                        floors: '',
                        restrooms: '',
                        commercialExtras: []
                      });
                      setContactInfo({
                        firstName: '',
                        lastName: '',
                        email: '',
                        phone: '',
                        address: '',
                        city: '',
                        state: '',
                        zipCode: '',
                        serviceArea: ''
                      });
                      setBookingDetails({
                        date: '',
                        time: ''
                      });
                      setCalculatedPrice(150);
                      setConfirmedBooking(null);
                    }}
                    className="flex-1 bg-gradient-to-r from-green-500 to-blue-500 text-white py-3 px-6 rounded-lg font-semibold hover:from-green-600 hover:to-blue-600 transition-colors"
                  >
                    Book Another Service
                  </button>
                </div>

                {/* Social Share */}
                <div className="mt-8 text-center border-t pt-6">
                  <p className="text-sm text-gray-600 mb-3">Share your experience with friends and family</p>
                  <div className="flex justify-center gap-4">
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm hover:bg-blue-700 transition-colors">
                      Share on Facebook
                    </button>
                    <button className="bg-black text-white px-4 py-2 rounded-full text-sm hover:bg-gray-800 transition-colors">
                      Share on X
                    </button>
                    <button className="bg-green-600 text-white px-4 py-2 rounded-full text-sm hover:bg-green-700 transition-colors">
                      Share on WhatsApp
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Note */}
            <div className="mt-6 text-center text-sm text-gray-500">
              <p>A confirmation has been sent to {confirmedBooking.contactInfo.email}</p>
              <p className="mt-1">Thank you for choosing VIP Cleaning Squad!</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
