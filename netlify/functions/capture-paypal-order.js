const paypal = require('@paypal/checkout-server-sdk');

function getPayPalEnvironment() {
  // Use environment variables with the actual production credentials
  const clientId = process.env.PAYPAL_CLIENT_ID;
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET;

  console.log('PayPal Capture Environment Check:', {
    clientIdExists: !!clientId,
    clientIdLength: clientId ? clientId.length : 0,
    clientIdPrefix: clientId ? clientId.substring(0, 5) + '...' : 'MISSING',
    clientSecretExists: !!clientSecret,
    nodeEnv: process.env.NODE_ENV
  });

  if (!clientId || !clientSecret) {
    throw new Error(`PayPal credentials not configured - Client ID: ${clientId ? 'SET' : 'MISSING'}, Client Secret: ${clientSecret ? 'SET' : 'MISSING'}`);
  }

  // Determine environment based on client ID pattern
  const isProduction = !clientId.includes('sb-') &&
                      !clientId.includes('test') &&
                      clientId.startsWith('A') &&
                      clientId.length > 80;

  console.log(`Using PayPal ${isProduction ? 'LIVE' : 'SANDBOX'} environment for capture`);

  if (isProduction) {
    return new paypal.core.LiveEnvironment(clientId, clientSecret);
  } else {
    return new paypal.core.SandboxEnvironment(clientId, clientSecret);
  }
}

function getPayPalClient() {
  return new paypal.core.PayPalHttpClient(getPayPalEnvironment());
}

exports.handler = async function(event, context) {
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

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS'
      },
      body: JSON.stringify({ error: 'Method Not Allowed' })
    };
  }

  try {
    const { orderID, email } = JSON.parse(event.body);

    if (!orderID) {
      return {
        statusCode: 400,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ error: 'Missing orderID' })
      };
    }

    // Create capture request
    const request = new paypal.orders.OrdersCaptureRequest(orderID);
    request.requestBody({});

    // Execute the capture
    const client = getPayPalClient();
    const response = await client.execute(request);

    console.log('PayPal order captured successfully:', {
      id: response.result.id,
      status: response.result.status,
      email: email,
      captureId: response.result.purchase_units[0]?.payments?.captures[0]?.id
    });

    // Extract payment details
    const captureDetails = response.result.purchase_units[0]?.payments?.captures[0];
    const payerInfo = response.result.payer;

    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        id: response.result.id,
        status: response.result.status,
        payer: {
          name: payerInfo?.name,
          email: payerInfo?.email_address
        },
        capture: {
          id: captureDetails?.id,
          amount: captureDetails?.amount,
          status: captureDetails?.status
        }
      })
    };

  } catch (error) {
    console.error('Error capturing PayPal order:', error);

    let errorMessage = 'Failed to capture PayPal order';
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
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      })
    };
  }
};
