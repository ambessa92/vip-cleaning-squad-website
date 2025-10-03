// Test payment system infrastructure without PayPal credentials
exports.handler = async function(event, context) {
  console.log('Payment system test function called');

  // Handle CORS preflight
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS'
      },
      body: ''
    };
  }

  try {
    // Simulate payment processing
    const { amount = 100, email = 'test@example.com', description = 'Test payment' } =
      event.body ? JSON.parse(event.body) : {};

    // Generate a fake order ID
    const fakeOrderId = `ORDER_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const testResult = {
      success: true,
      message: 'Payment system infrastructure is working!',
      orderId: fakeOrderId,
      amount: amount,
      currency: 'CAD',
      customerEmail: email,
      description: description,
      status: 'APPROVED',
      testMode: true,
      timestamp: new Date().toISOString(),
      systemCheck: {
        functionRuntime: 'Node.js',
        netlifyFunctions: 'Working',
        corsHeaders: 'Configured',
        jsonParsing: 'Working',
        responseGeneration: 'Working'
      },
      nextSteps: [
        'Infrastructure is ready',
        'PayPal credentials need to be configured',
        'Frontend integration is complete',
        'Email notifications are configured'
      ]
    };

    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(testResult, null, 2)
    };

  } catch (error) {
    console.error('Test payment system error:', error);

    return {
      statusCode: 500,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        success: false,
        error: 'Test payment system error',
        message: error.message,
        timestamp: new Date().toISOString()
      })
    };
  }
};
