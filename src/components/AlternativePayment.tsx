import React, { useState } from 'react';

interface AlternativePaymentProps {
  amount: number;
  serviceDetails: any;
  onSuccess: (data: any) => void;
}

export const AlternativePayment: React.FC<AlternativePaymentProps> = ({
  amount,
  serviceDetails,
  onSuccess
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'paypal' | 'etransfer' | 'cash'>('paypal');
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handlePaymentSelection = (method: 'paypal' | 'etransfer' | 'cash') => {
    setPaymentMethod(method);

    if (method === 'paypal') {
      // Direct PayPal checkout URL
      const paypalUrl = `https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=info@vipcleaningsquad.ca&amount=${amount}&currency_code=CAD&item_name=VIP+Cleaning+Service`;
      window.open(paypalUrl, '_blank');
      setShowConfirmation(true);
      setTimeout(() => {
        onSuccess({ method: 'paypal_direct', amount });
      }, 2000);
    } else {
      setShowConfirmation(true);
      setTimeout(() => {
        onSuccess({ method, amount });
      }, 1000);
    }
  };

  if (showConfirmation) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
        <div className="text-green-600 text-5xl mb-4">✓</div>
        <h3 className="text-2xl font-bold text-green-800 mb-2">Booking Confirmed!</h3>
        <p className="text-gray-700 mb-4">
          Your cleaning service has been booked for <strong>${amount.toFixed(2)} CAD</strong>
        </p>
        {paymentMethod === 'paypal' && (
          <p className="text-sm text-gray-600">
            Complete your payment in the PayPal window that just opened.
          </p>
        )}
        {paymentMethod === 'etransfer' && (
          <div className="bg-blue-50 p-4 rounded mt-4">
            <p className="font-semibold">E-Transfer Instructions:</p>
            <p className="text-sm">Send ${amount.toFixed(2)} to: <strong>info@vipcleaningsquad.ca</strong></p>
          </div>
        )}
        {paymentMethod === 'cash' && (
          <p className="text-sm text-gray-600 mt-4">
            Our team will collect payment when they arrive for your service.
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold mb-4">Choose Payment Method</h3>

      <div className="grid gap-3">
        <button
          onClick={() => handlePaymentSelection('paypal')}
          className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all"
        >
          <div className="flex items-center">
            <span className="text-2xl mr-3">💳</span>
            <div className="text-left">
              <div className="font-semibold">PayPal / Credit Card</div>
              <div className="text-sm text-gray-500">Secure online payment</div>
            </div>
          </div>
          <span className="text-blue-600 font-bold">→</span>
        </button>

        <button
          onClick={() => handlePaymentSelection('etransfer')}
          className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all"
        >
          <div className="flex items-center">
            <span className="text-2xl mr-3">📧</span>
            <div className="text-left">
              <div className="font-semibold">E-Transfer</div>
              <div className="text-sm text-gray-500">Canadian bank transfer</div>
            </div>
          </div>
          <span className="text-green-600 font-bold">→</span>
        </button>

        <button
          onClick={() => handlePaymentSelection('cash')}
          className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-lg hover:border-gray-500 hover:bg-gray-50 transition-all"
        >
          <div className="flex items-center">
            <span className="text-2xl mr-3">💵</span>
            <div className="text-left">
              <div className="font-semibold">Cash on Service</div>
              <div className="text-sm text-gray-500">Pay when we arrive</div>
            </div>
          </div>
          <span className="text-gray-600 font-bold">→</span>
        </button>
      </div>

      <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-sm text-yellow-800">
          <strong>Total Amount:</strong> ${amount.toFixed(2)} CAD
        </p>
        <p className="text-xs text-gray-600 mt-1">
          All prices include taxes and service fees
        </p>
      </div>
    </div>
  );
};
