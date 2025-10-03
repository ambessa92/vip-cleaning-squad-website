const paypal = require('@paypal/checkout-server-sdk');

function getPayPalEnvironment() {
  // Use environment variables with the actual production credentials
  const clientId = process.env.PAYPAL_CLIENT_ID;
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET;
  const businessEmail = process.env.PAYPAL_BUSINESS_EMAIL || "info@vipcleaningsquad.ca";

  console.log('PayPal Environment Check:', {
    clientIdExists: !!clientId,
    clientIdLength: clientId ? clientId.length : 0,
    clientIdPrefix: clientId ? clientId.substring(0, 5) + '...' : 'MISSING',
    clientSecretExists: !!clientSecret,
    clientSecretLength: clientSecret ? clientSecret.length : 0,
    businessEmail: businessEmail,
    nodeEnv: process.env.NODE_ENV
  });

  if (!clientId || !clientSecret) {
    console.error('PayPal credentials missing:', {
      clientId: clientId ? 'SET' : 'MISSING',
      clientSecret: clientSecret ? 'SET' : 'MISSING'
    });
    throw new Error(`PayPal credentials not configured - Client ID: ${clientId ? 'SET' : 'MISSING'}, Client Secret: ${clientSecret ? 'SET' : 'MISSING'}`);
  }

  // Determine environment based on client ID pattern
  // PayPal sandbox client IDs typically contain 'sb-' or start with specific test patterns
  // Live client IDs start with 'A' and are longer
  const isProduction = !clientId.includes('sb-') &&
                      !clientId.includes('test') &&
                      clientId.startsWith('A') &&
                      clientId.length > 80;

  console.log(`Using PayPal ${isProduction ? 'LIVE' : 'SANDBOX'} environment based on client ID pattern`);

  if (isProduction) {
    return new paypal.core.LiveEnvironment(clientId, clientSecret);
  } else {
    return new paypal.core.SandboxEnvironment(clientId, clientSecret);
  }
}

function getPayPalClient() {
  return new paypal.core.PayPalHttpClient(getPayPalEnvironment());
}

// PayPal Order Creation Function
exports.handler = async function(event, context) {
  try {
    console.log('PayPal order creation function called');
    console.log('Event method:', event.httpMethod);
    console.log('Event path:', event.path);
    console.log('Headers:', JSON.stringify(event.headers));

    // Handle CORS preflight
    if (event.httpMethod === 'OPTIONS') {
      return {
        statusCode: 200,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Headers': 'Content-Type',
          'Access-Control-Allow-Methods': 'POST, OPTIONS'
        },
        body: ''
      };
    }

    // Only allow POST requests
    if (event.httpMethod !== 'POST') {
      return {
        statusCode: 405,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ error: 'Method Not Allowed' })
      };
    }

    // Parse the request body
    let data;
    try {
      data = JSON.parse(event.body);
    } catch (parseError) {
      console.error('Failed to parse JSON:', parseError);
      return {
        statusCode: 400,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ error: 'Invalid JSON in request body' })
      };
    }

    const { amount, email, description, currency = 'CAD' } = data;

    // Validate required fields
    if (!amount || !email) {
      return {
        statusCode: 400,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ error: 'Missing required fields: amount and email' })
      };
    }

    // Create PayPal order request
    const request = new paypal.orders.OrdersCreateRequest();
    request.prefer('return=representation');
    request.requestBody({
      intent: 'CAPTURE',
      purchase_units: [{
        amount: {
          currency_code: currency,
          value: amount.toFixed(2)
        },
        description: description || 'VIP Cleaning Service',
        custom_id: `VIP_${Date.now()}`,
        invoice_id: `INV_${Date.now()}`
      }],
      application_context: {
        brand_name: 'VIP Cleaning Squad',
        landing_page: 'NO_PREFERENCE',
        shipping_preference: 'NO_SHIPPING',
        user_action: 'PAY_NOW'
      }
    });

    // Execute the request
    const client = getPayPalClient();
    const response = await client.execute(request);

    console.log(`Created PayPal order for ${email}, amount: ${amount}, order ID: ${response.result.id}`);

    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        orderId: response.result.id,
        status: response.result.status,
        amount: amount,
        currency: currency,
        description: description,
        customerEmail: email,
        links: response.result.links
      })
    };

  } catch (error) {
    console.error('PayPal order creation error:', error);

    let errorMessage = 'Failed to create PayPal order';
    let statusCode = 500;

    if (error.statusCode) {
      statusCode = error.statusCode;
      if (error.message) {
        errorMessage = error.message;
      }
    }

    return {
      statusCode: statusCode,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        error: errorMessage,
        details: process.env.NODE_ENV === 'development' ? error.message : 'PayPal integration error'
      })
    };
  }
};
