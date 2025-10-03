exports.handler = async (event, context) => {
  // Handle CORS preflight
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
      },
      body: ''
    };
  }

  // Check PayPal environment variables
  const paypalConfig = {
    clientIdExists: !!process.env.PAYPAL_CLIENT_ID,
    clientSecretExists: !!process.env.PAYPAL_CLIENT_SECRET,
    businessEmail: process.env.PAYPAL_BUSINESS_EMAIL || 'Not set',
    nodeEnv: process.env.NODE_ENV || 'Not set',
    timestamp: new Date().toISOString()
  };

  // Check if PayPal SDK is available
  let sdkAvailable = false;
  try {
    require('@paypal/checkout-server-sdk');
    sdkAvailable = true;
  } catch (e) {
    sdkAvailable = false;
  }

  return {
    statusCode: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      message: 'PayPal test endpoint working',
      paypalConfig,
      sdkAvailable,
      functionsDirectory: __dirname,
      availableFunctions: [
        'create-paypal-order',
        'capture-paypal-order',
        'test-paypal'
      ]
    })
  };
};
