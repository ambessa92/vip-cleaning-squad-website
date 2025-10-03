// Test environment variables function
exports.handler = async function(event, context) {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  try {
    const envTest = {
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || 'undefined',
      paypalClientId: {
        exists: !!process.env.PAYPAL_CLIENT_ID,
        length: process.env.PAYPAL_CLIENT_ID ? process.env.PAYPAL_CLIENT_ID.length : 0,
        prefix: process.env.PAYPAL_CLIENT_ID ? process.env.PAYPAL_CLIENT_ID.substring(0, 10) + '...' : 'NOT_SET'
      },
      paypalClientSecret: {
        exists: !!process.env.PAYPAL_CLIENT_SECRET,
        length: process.env.PAYPAL_CLIENT_SECRET ? process.env.PAYPAL_CLIENT_SECRET.length : 0,
        prefix: process.env.PAYPAL_CLIENT_SECRET ? process.env.PAYPAL_CLIENT_SECRET.substring(0, 6) + '...' : 'NOT_SET'
      },
      vitePaypalClientId: {
        exists: !!process.env.VITE_PAYPAL_CLIENT_ID,
        length: process.env.VITE_PAYPAL_CLIENT_ID ? process.env.VITE_PAYPAL_CLIENT_ID.length : 0,
        prefix: process.env.VITE_PAYPAL_CLIENT_ID ? process.env.VITE_PAYPAL_CLIENT_ID.substring(0, 10) + '...' : 'NOT_SET'
      },
      allEnvKeys: Object.keys(process.env).filter(key =>
        key.includes('PAYPAL') || key.includes('paypal')
      )
    };

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify(envTest, null, 2)
    };

  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: 'Environment test failed',
        message: error.message
      })
    };
  }
};
