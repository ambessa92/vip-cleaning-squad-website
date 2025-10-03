import React, { useEffect, useRef } from 'react';

interface SimplePayPalButtonProps {
  amount: number;
  onSuccess: (details: any) => void;
  onError: (error: any) => void;
  onCancel?: () => void;
  customerEmail: string;
  serviceDescription: string;
}

declare global {
  interface Window {
    paypal?: any;
  }
}

export const SimplePayPalButton: React.FC<SimplePayPalButtonProps> = ({
  amount,
  onSuccess,
  onError,
  onCancel,
  customerEmail,
  serviceDescription
}) => {
  const paypalRef = useRef<HTMLDivElement>(null);
  const buttonRendered = useRef(false);

  useEffect(() => {
    // Load PayPal script if not already loaded
    const loadPayPalScript = () => {
      if (window.paypal) {
        renderPayPalButton();
        return;
      }

      const script = document.createElement('script');
      // Using live PayPal client ID
      script.src = 'https://www.paypal.com/sdk/js?client-id=AU5DwNDydbVVHNehISalj1VL8gEAd2L6F33LfuEehkwr2l7Cj50OCVzkbGz_Vl-Jsm4dYJ2v1UyRUtG3&currency=CAD';
      script.async = true;
      script.onload = () => renderPayPalButton();
      script.onerror = () => onError('Failed to load PayPal SDK');
      document.body.appendChild(script);
    };

    const renderPayPalButton = () => {
      if (!window.paypal || !paypalRef.current || buttonRendered.current) return;

      // Clear any existing buttons
      paypalRef.current.innerHTML = '';

      try {
        window.paypal.Buttons({
          style: {
            layout: 'vertical',
            color: 'blue',
            shape: 'rect',
            label: 'pay',
            height: 45
          },
          createOrder: (data: any, actions: any) => {
            console.log('Creating PayPal order for amount:', amount);

            // Create order directly on PayPal (client-side only)
            return actions.order.create({
              purchase_units: [{
                amount: {
                  currency_code: 'CAD',
                  value: amount.toFixed(2)
                },
                description: serviceDescription || 'VIP Cleaning Service'
              }],
              application_context: {
                brand_name: 'VIP Cleaning Squad',
                shipping_preference: 'NO_SHIPPING',
                user_action: 'PAY_NOW'
              }
            });
          },
          onApprove: async (data: any, actions: any) => {
            console.log('PayPal payment approved, capturing...');

            try {
              // Capture the payment directly on PayPal (client-side only)
              const details = await actions.order.capture();
              console.log('Payment captured successfully:', details);

              // Call success callback with payment details
              onSuccess({
                id: details.id,
                status: details.status,
                payer: details.payer,
                purchase_units: details.purchase_units,
                create_time: details.create_time,
                amount: amount,
                customerEmail: customerEmail
              });
            } catch (error) {
              console.error('Payment capture failed:', error);
              onError(error);
            }
          },
          onCancel: (data: any) => {
            console.log('Payment cancelled by user');
            if (onCancel) onCancel();
          },
          onError: (err: any) => {
            console.error('PayPal error:', err);
            onError(err);
          }
        }).render(paypalRef.current);

        buttonRendered.current = true;
      } catch (error) {
        console.error('Failed to render PayPal button:', error);
        onError(error);
      }
    };

    loadPayPalScript();

    // Cleanup
    return () => {
      if (paypalRef.current) {
        paypalRef.current.innerHTML = '';
      }
      buttonRendered.current = false;
    };
  }, [amount, customerEmail, serviceDescription]);

  return (
    <div className="w-full">
      <div ref={paypalRef} className="paypal-button-container"></div>
      <p className="text-xs text-gray-500 mt-2 text-center">
        Secure payment powered by PayPal
      </p>
    </div>
  );
};
