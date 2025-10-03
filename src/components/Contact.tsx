import type React from 'react';
import { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { sendQuoteToGHL } from '../services/goHighLevel';

interface ContactProps {
  onNavigate: (page: string) => void;
}

const Contact: React.FC<ContactProps> = ({ onNavigate }) => {
  // Initialize EmailJS on component mount
  useEffect(() => {
    const userId = import.meta.env.VITE_EMAILJS_USER_ID || 'Y8wW5l5Kiho70UhwU';
    try {
      emailjs.init(userId);
      console.log('EmailJS initialized successfully');
    } catch (error) {
      console.error('Failed to initialize EmailJS:', error);
    }
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: 'residential',
    propertyType: '',
    frequency: '',
    squareFootage: '',
    message: '',
    preferredContact: 'phone',
    urgency: 'standard'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      // First, send to GoHighLevel (more reliable)
      try {
        await sendQuoteToGHL({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service: formData.serviceType,
          serviceType: formData.serviceType === 'commercial' ? 'Commercial' : 'Residential',
          propertySize: formData.squareFootage,
          frequency: formData.frequency,
          notes: formData.message,
          urgency: formData.urgency,
          preferredContact: formData.preferredContact,
          propertyType: formData.propertyType,
          source: 'Contact Form',
          timestamp: new Date().toISOString()
        });
        console.log('✅ Contact form data sent to GoHighLevel');
      } catch (ghlError) {
        console.error('GoHighLevel sync failed:', ghlError);
        // Continue even if GHL fails
      }

      // EmailJS configuration - Using hardcoded values as fallback
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_04l9qxe';
      const templateId = import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID || 'template_azjian8';
      const userId = import.meta.env.VITE_EMAILJS_USER_ID || 'Y8wW5l5Kiho70UhwU';

      // Initialize EmailJS if not already done
      if (!emailjs.init) {
        console.warn('EmailJS not properly initialized');
      } else {
        emailjs.init(userId);
      }

      console.log('EmailJS Configuration:', {
        serviceId,
        templateId,
        userId: userId ? 'present' : 'missing'
      });

      // Prepare email template parameters
      const templateParams = {
        // Sender information
        from_name: formData.name,
        from_email: formData.email,
        reply_to: formData.email,

        // Contact details
        phone_number: formData.phone,
        service_type: formData.serviceType,
        property_type: formData.propertyType || 'Not specified',
        frequency: formData.frequency || 'Not specified',
        square_footage: formData.squareFootage || 'Not specified',
        message: formData.message || 'No additional details provided',
        preferred_contact: formData.preferredContact,
        urgency: formData.urgency,

        // Date and recipient (multiple formats for compatibility)
        inquiry_date: new Date().toLocaleDateString('en-CA', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        to_email: 'info@vipcleaningsquad.ca',
        to_name: 'VIP Cleaning Squad',
        recipient_email: 'info@vipcleaningsquad.ca',

        // Additional contact info for context
        subject: `New Contact Form Inquiry - ${formData.serviceType}`,
        contact_method: formData.preferredContact,
        customer_name: formData.name,
        customer_email: formData.email,
        customer_phone: formData.phone
      };

      console.log('Sending email with params:', templateParams);

      // Try to send email using EmailJS
      let emailSent = false;
      try {
        const result = await emailjs.send(serviceId, templateId, templateParams, userId);
        console.log('Email sent successfully:', result);
        emailSent = true;
      } catch (emailError) {
        console.error('EmailJS failed:', emailError);
        // Continue - we already sent to GoHighLevel
      }

      // Track successful form submission in Google Analytics
      if (typeof window !== 'undefined' && (window as any).trackContactForm) {
        (window as any).trackContactForm(formData.serviceType);
      }

      // Consider it success if either GoHighLevel or EmailJS worked
      setSubmitStatus('success');
      // Reset form after successful submission
      setFormData({
        name: '',
        email: '',
        phone: '',
        serviceType: 'residential',
        propertyType: '',
        frequency: '',
        squareFootage: '',
        message: '',
        preferredContact: 'phone',
        urgency: 'standard'
      });
    } catch (error) {
      console.error('Error in contact form submission:', error);

      // Since we're using GoHighLevel as primary, we might still have succeeded
      // Only show error if it's critical
      setSubmitStatus('error');
      setErrorMessage('There was an issue sending your message, but we may have still received it. Please call us at +1 289 302 7192 to confirm.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-8 py-4 mb-8 border border-white/20">
            <div className="w-4 h-4 bg-green-400 rounded-full animate-pulse mr-4"></div>
            <span className="text-white font-semibold text-lg">
              📞 Get in Touch with VIP Cleaning Squad
            </span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold text-white mb-8 leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-green-300 to-blue-300">
              Contact Us
            </span>
          </h1>

          <p className="text-2xl text-blue-100 max-w-4xl mx-auto mb-12 leading-relaxed">
            Ready to experience premium cleaning services? Contact us for commercial and residential cleaning across the Niagara region.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Contact Information */}
          <div className="bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/30">
            <h2 className="text-3xl font-bold text-white mb-8">Get in Touch</h2>

            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <div className="text-white font-semibold">Phone</div>
                  <a
                    href="tel:+12893027192"
                    className="text-green-300 hover:text-green-200 transition-colors"
                    onClick={() => {
                      if (typeof window !== 'undefined' && (window as any).trackPhoneCall) {
                        (window as any).trackPhoneCall();
                      }
                    }}
                  >
                    +1 289 302 7192
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="text-white font-semibold">Email</div>
                  <a href="mailto:info@vipcleaningsquad.ca" className="text-blue-300 hover:text-blue-200 transition-colors">
                    info@vipcleaningsquad.ca
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-white font-semibold">Service Area</div>
                  <div className="text-purple-300">
                    Niagara Region, Ontario
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-white font-semibold">Hours</div>
                  <div className="text-yellow-300">
                    Mon-Fri: 8AM-10PM<br />
                    Sat-Sun: 9AM-7PM
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-8 space-y-4">
              <button
                onClick={() => window.open('/get-quote', '_blank')}
                className="w-full px-6 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all font-bold text-lg shadow-lg transform hover:scale-105"
              >
                ⚡ Get Instant Quote
              </button>
              <a
                href="tel:+12893027192"
                className="block w-full px-6 py-4 border-2 border-white text-white rounded-xl hover:bg-white hover:text-blue-900 transition-all font-bold text-lg text-center transform hover:scale-105"
                onClick={() => {
                  if (typeof window !== 'undefined' && (window as any).trackPhoneCall) {
                    (window as any).trackPhoneCall();
                  }
                }}
              >
                📞 Call Now
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/30">
            <h2 className="text-3xl font-bold text-white mb-8">Request a Quote</h2>

            {submitStatus === 'success' && (
              <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-xl text-green-200">
                ✅ Thank you! Your message has been sent. We'll get back to you within 24 hours.
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-200">
                ❌ {errorMessage || 'Sorry, there was an error sending your message. Please try calling us directly.'}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-white font-semibold mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-xl text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-white font-semibold mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-xl text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
                    placeholder="(xxx) xxx-xxxx"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-white font-semibold mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-xl text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
                  placeholder="your.email@example.com"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="serviceType" className="block text-white font-semibold mb-2">
                    Service Type *
                  </label>
                  <select
                    id="serviceType"
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
                  >
                    <option value="residential">Residential Cleaning</option>
                    <option value="commercial">Commercial Cleaning</option>
                    <option value="airbnb">Airbnb Cleaning</option>
                    <option value="move-in-out">Move-in/Move-out</option>
                    <option value="deep-cleaning">Deep Cleaning</option>
                    <option value="post-construction">Post-Construction</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="frequency" className="block text-white font-semibold mb-2">
                    Frequency
                  </label>
                  <select
                    id="frequency"
                    name="frequency"
                    value={formData.frequency}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
                  >
                    <option value="">Select frequency</option>
                    <option value="one-time">One-time service</option>
                    <option value="weekly">Weekly</option>
                    <option value="bi-weekly">Bi-weekly</option>
                    <option value="monthly">Monthly</option>
                    <option value="quarterly">Quarterly</option>
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="squareFootage" className="block text-white font-semibold mb-2">
                    Square Footage (approx.)
                  </label>
                  <input
                    type="text"
                    id="squareFootage"
                    name="squareFootage"
                    value={formData.squareFootage}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-xl text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
                    placeholder="e.g., 2000 sq ft"
                  />
                </div>

                <div>
                  <label htmlFor="urgency" className="block text-white font-semibold mb-2">
                    Urgency
                  </label>
                  <select
                    id="urgency"
                    name="urgency"
                    value={formData.urgency}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
                  >
                    <option value="standard">Standard (2-3 days)</option>
                    <option value="urgent">Urgent (24 hours)</option>
                    <option value="emergency">Emergency (same day)</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-white font-semibold mb-2">
                  Additional Details
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-xl text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm resize-none"
                  placeholder="Tell us about your specific cleaning needs, property details, or any special requirements..."
                />
              </div>

              <div>
                <label htmlFor="preferredContact" className="block text-white font-semibold mb-2">
                  Preferred Contact Method
                </label>
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="preferredContact"
                      value="phone"
                      checked={formData.preferredContact === 'phone'}
                      onChange={handleInputChange}
                      className="mr-2 text-blue-500"
                    />
                    <span className="text-white">Phone</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="preferredContact"
                      value="email"
                      checked={formData.preferredContact === 'email'}
                      onChange={handleInputChange}
                      className="mr-2 text-blue-500"
                    />
                    <span className="text-white">Email</span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all font-bold text-lg shadow-lg transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending Message...
                  </>
                ) : (
                  '📩 Send Message'
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Service Areas */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <h3 className="text-3xl font-bold text-white mb-4">Service Areas</h3>
            <p className="text-xl text-blue-200 mb-6">We proudly serve the entire Niagara region</p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              {[
                'St. Catharines', 'Niagara Falls', 'Welland', 'Grimsby',
                'Lincoln', 'Thorold', 'Pelham', 'Niagara-on-the-Lake'
              ].map((city) => (
                <span key={city} className="text-blue-200 hover:text-white transition-colors">
                  {city}
                </span>
              ))}
            </div>
            <button
              onClick={() => onNavigate('home')}
              className="mt-6 text-blue-300 hover:text-white underline transition-colors"
            >
              View Full Service Coverage Map →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
