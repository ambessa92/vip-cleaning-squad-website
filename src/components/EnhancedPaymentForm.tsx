import React, { useState, useCallback } from 'react';
import emailjs from '@emailjs/browser';
import { SimplePayPalButton } from './SimplePayPalButton';
import { CustomerAuthService } from '../services/customerAccount';
import { NotificationService } from '../services/notifications';
import { sendPaymentToGHL, sendBookingToGHL } from '../services/goHighLevel';

interface EnhancedPaymentFormProps {
  amount: number;
  customerDetails: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
  };
  serviceDetails: {
    serviceType: string;
    date: string;
    time: string;
    frequency: string;
    cleaningType?: string;
    location?: string;
    addOns?: string[];
  };
  accountCreation?: {
    enabled: boolean;
    contactInfo: any;
    accountData?: any;
    password?: string;
    bookingNumber?: string;
  };
  onPaymentSuccess: (data?: any) => void;
  onPaymentError?: (error: string) => void;
}

const EnhancedPaymentForm: React.FC<EnhancedPaymentFormProps> = (props) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [showDiagnostics, setShowDiagnostics] = useState(false);
  const [diagnostics, setDiagnostics] = useState<string[]>([]);

  const addDiagnostic = useCallback((message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    const logMessage = `[${timestamp}] ${message}`;
    setDiagnostics(prev => [...prev, logMessage]);
    console.log(`Payment: ${logMessage}`);
  }, []);

  const sendConfirmationEmail = useCallback(async (paymentDetails: any) => {
    try {
      addDiagnostic('Sending confirmation email...');
      emailjs.init("Y8wW5l5Kiho70UhwU");

      const emailParams = {
        customer_name: props.customerDetails.name,
        customer_email: props.customerDetails.email,
        customer_phone: props.customerDetails.phone,
        service_type: props.serviceDetails.serviceType,
        service_frequency: props.serviceDetails.frequency,
        amount: `${props.amount.toFixed(2)} CAD`,
        order_id: paymentDetails.id || `VIP_${Date.now()}`,
        booking_date: new Date().toLocaleDateString(),
        customer_address: `${props.customerDetails.address}, ${props.customerDetails.city}, ${props.customerDetails.state} ${props.customerDetails.zipCode}`,
        payment_type: 'One-time Payment',
        billing_frequency: 'One-time'
      };

      await emailjs.send("service_04l9qxe", "template_azjian8", emailParams);
      addDiagnostic('Confirmation email sent successfully');
    } catch (error) {
      addDiagnostic(`Email sending failed: ${error}`);
      console.error('EmailJS Error:', error);
    }
  }, [props, addDiagnostic]);

  const handlePaymentSuccess = useCallback(async (details: any) => {
    console.log('Payment successful:', details);
    setIsProcessing(false);

    // Store booking data
    const bookingNumber = props.accountCreation?.bookingNumber || `VIP${Date.now()}${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    const bookingData = {
      id: `booking_${Date.now()}_${Math.random().toString(36).substring(2)}`,
      bookingNumber,
      customerName: props.customerDetails.name,
      customerEmail: props.customerDetails.email,
      customerPhone: props.customerDetails.phone,
      serviceType: props.serviceDetails.serviceType,
      serviceDate: props.serviceDetails.date,
      serviceTime: props.serviceDetails.time,
      serviceAddress: `${props.customerDetails.address}, ${props.customerDetails.city}, ${props.customerDetails.state} ${props.customerDetails.zipCode}`,
      serviceArea: props.serviceDetails.location || 'Niagara Region',
      amount: props.amount,
      status: 'scheduled' as const,
      paymentStatus: 'paid' as const,
      cleaningType: props.serviceDetails.cleaningType || 'standard',
      frequency: props.serviceDetails.frequency || 'onetime',
      addOns: props.serviceDetails.addOns || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // Store in localStorage
    const existingBookings = JSON.parse(localStorage.getItem('vip_admin_bookings') || '[]');
    existingBookings.unshift(bookingData);
    localStorage.setItem('vip_admin_bookings', JSON.stringify(existingBookings));

    const transactionData = {
      id: details.id,
      customerName: props.customerDetails.name,
      customerEmail: props.customerDetails.email,
      customerPhone: props.customerDetails.phone,
      serviceType: props.serviceDetails.serviceType,
      amount: props.amount,
      paymentMethod: 'paypal' as const,
      paypalOrderId: details.id,
      status: 'completed' as const,
      createdAt: new Date().toISOString(),
      serviceDate: props.serviceDetails.date,
      serviceTime: props.serviceDetails.time,
      serviceAddress: `${props.customerDetails.address}, ${props.customerDetails.city}, ${props.customerDetails.state} ${props.customerDetails.zipCode}`,
      serviceArea: props.serviceDetails.location || 'Niagara Region',
      addOns: props.serviceDetails.addOns || [],
      frequency: props.serviceDetails.frequency || 'onetime',
      bookingNumber
    };

    const existingTransactions = JSON.parse(localStorage.getItem('vip_admin_transactions') || '[]');
    existingTransactions.unshift(transactionData);
    localStorage.setItem('vip_admin_transactions', JSON.stringify(existingTransactions));

    console.log('🎉 BOOKING SUCCESSFULLY STORED!');
    console.log('📅 Booking Data:', bookingData);
    console.log('💳 Transaction Data:', transactionData);

    // Send confirmation email
    try {
      await sendConfirmationEmail(details);
    } catch (emailError) {
      console.error('Email failed but payment succeeded:', emailError);
    }

    // Send to GoHighLevel
    try {
      // Send payment data to GHL
      await sendPaymentToGHL({
        amount: props.amount,
        paymentId: details.id,
        customerName: props.customerDetails.name,
        customerEmail: props.customerDetails.email,
        customerPhone: props.customerDetails.phone,
        paymentMethod: 'PayPal',
        bookingNumber
      });

      // Send booking confirmation to GHL
      await sendBookingToGHL({
        bookingNumber,
        customerName: props.customerDetails.name,
        customerEmail: props.customerDetails.email,
        customerPhone: props.customerDetails.phone,
        serviceType: props.serviceDetails.serviceType,
        serviceDate: props.serviceDetails.date,
        serviceTime: props.serviceDetails.time,
        amount: props.amount,
        address: `${props.customerDetails.address}, ${props.customerDetails.city}`,
        frequency: props.serviceDetails.frequency,
        cleaningType: props.serviceDetails.cleaningType
      });

      console.log('✅ Data sent to GoHighLevel successfully');
    } catch (ghlError) {
      console.error('GoHighLevel sync failed but payment succeeded:', ghlError);
    }

    // Handle account creation if enabled
    if (props.accountCreation?.enabled) {
      try {
        const authService = new CustomerAuthService();
        const accountResult = await authService.register({
          email: props.accountCreation.contactInfo.email,
          password: props.accountCreation.password || 'TempPassword123!',
          confirmPassword: props.accountCreation.password || 'TempPassword123!',
          firstName: props.accountCreation.contactInfo.firstName || props.customerDetails.name.split(' ')[0],
          lastName: props.accountCreation.contactInfo.lastName || props.customerDetails.name.split(' ')[1] || '',
          phone: props.accountCreation.contactInfo.phone || props.customerDetails.phone,
          address: props.accountCreation.contactInfo.address || props.customerDetails.address,
          city: props.accountCreation.contactInfo.city || props.customerDetails.city,
          state: props.accountCreation.contactInfo.state || props.customerDetails.state,
          zipCode: props.accountCreation.contactInfo.zipCode || props.customerDetails.zipCode,
          serviceArea: props.accountCreation.contactInfo.serviceArea || 'Niagara Region',
          securityQuestion: 'What is your favorite color?',
          securityAnswer: 'blue'
        });

        if (accountResult) {
          await authService.login(
            props.accountCreation.contactInfo.email,
            props.accountCreation.password || 'TempPassword123!'
          );

          // Create notification
          NotificationService.createBookingConfirmation(
            accountResult.id,
            bookingNumber,
            props.serviceDetails.date
          );
        }
      } catch (accountError) {
        console.error('Account creation failed but payment succeeded:', accountError);
      }
    }

    // Call the onPaymentSuccess callback
    props.onPaymentSuccess({
      paymentMethod: 'PayPal',
      confirmationNumber: details.id,
      amount: props.amount,
      bookingNumber,
      paymentDetails: details
    });
  }, [props, sendConfirmationEmail]);

  const handlePaymentError = useCallback((error: any) => {
    console.error('PayPal payment error:', error);
    setPaymentError(error.message || 'Payment failed. Please try again.');
    setIsProcessing(false);
    addDiagnostic(`Payment error: ${error.message || error}`);
    props.onPaymentError?.(error.message || 'Payment failed');
  }, [addDiagnostic, props]);

  const handlePaymentCancel = useCallback(() => {
    console.log('Payment cancelled');
    setIsProcessing(false);
    addDiagnostic('Payment cancelled by user');
  }, [addDiagnostic]);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Complete Your Payment</h2>

      {/* Service Summary */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-semibold text-lg mb-3">Service Summary</h3>
        <div className="space-y-2 text-sm">
          <p><strong>Service:</strong> {props.serviceDetails.serviceType} {props.serviceDetails.cleaningType && `- ${props.serviceDetails.cleaningType}`}</p>
          <p><strong>Date:</strong> {props.serviceDetails.date}</p>
          <p><strong>Time:</strong> {props.serviceDetails.time}</p>
          <p><strong>Location:</strong> {props.serviceDetails.location || 'Niagara Region'}</p>
          <p><strong>Frequency:</strong> {props.serviceDetails.frequency === 'onetime' ? 'One-time service' : props.serviceDetails.frequency}</p>
        </div>
      </div>

      {/* Customer Information */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-semibold text-lg mb-3">Customer Information</h3>
        <div className="space-y-2 text-sm">
          <p><strong>Name:</strong> {props.customerDetails.name}</p>
          <p><strong>Email:</strong> {props.customerDetails.email}</p>
          <p><strong>Phone:</strong> {props.customerDetails.phone}</p>
          <p><strong>Address:</strong> {props.customerDetails.address}, {props.customerDetails.city}, {props.customerDetails.state} {props.customerDetails.zipCode}</p>
        </div>
      </div>

      {/* Account Creation Info */}
      {props.accountCreation?.enabled && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <span className="text-green-600">✅</span>
            <span className="font-medium text-green-900">Creating VIP Customer Account</span>
          </div>
          <p className="text-sm text-green-700 mt-2">
            You'll be automatically logged in after payment completion with full dashboard access.
          </p>
        </div>
      )}

      {/* Total Amount */}
      <div className="mb-6 p-4 bg-blue-50 rounded-lg">
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold">Total Amount:</span>
          <span className="text-2xl font-bold text-blue-600">${props.amount.toFixed(2)} CAD</span>
        </div>
      </div>

      {/* Error Display */}
      {paymentError && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800">
            <strong>Error:</strong> {paymentError}
          </p>
          <button
            onClick={() => setShowDiagnostics(!showDiagnostics)}
            className="text-blue-600 underline text-sm mt-2"
          >
            {showDiagnostics ? 'Hide' : 'Show'} Details
          </button>

          {showDiagnostics && (
            <div className="mt-3 bg-gray-100 rounded p-3 text-xs font-mono max-h-40 overflow-y-auto">
              {diagnostics.map((log, index) => (
                <p key={index} className="mb-1">{log}</p>
              ))}
            </div>
          )}
        </div>
      )}

      {/* PayPal Button */}
      <div className="mb-6">
        <h3 className="font-semibold text-lg mb-3">Pay with PayPal</h3>
        <SimplePayPalButton
          amount={props.amount}
          customerEmail={props.customerDetails.email}
          serviceDescription={`VIP Cleaning Service - ${props.serviceDetails.serviceType}`}
          onSuccess={handlePaymentSuccess}
          onError={handlePaymentError}
          onCancel={handlePaymentCancel}
        />
      </div>

      {/* Processing Indicator */}
      {isProcessing && (
        <div className="text-center p-4 bg-blue-50 rounded-lg">
          <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mb-2" />
          <p className="text-sm text-blue-700">
            {props.accountCreation?.enabled
              ? 'Processing payment and creating your VIP account...'
              : 'Processing your secure payment...'}
          </p>
        </div>
      )}

      {/* Security Badge */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-center space-x-2 text-gray-600">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <span className="text-sm">Secure payment powered by PayPal</span>
        </div>
      </div>
    </div>
  );
};

export default EnhancedPaymentForm;
