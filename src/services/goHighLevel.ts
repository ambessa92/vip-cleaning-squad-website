// GoHighLevel Integration Service for VIP Cleaning Squad
// Connects all forms, bookings, and customer data to GHL

const GHL_CONFIG = {
  apiKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJsb2NhdGlvbl9pZCI6IlRwcHc3MkxOc3ptbUhib3VOTnp1IiwidmVyc2lvbiI6MSwiaWF0IjoxNzU3MDk3NDMxNjYyLCJzdWIiOiJwOFNYTFBib1ZvWUpsMzZhdzRCVyJ9.DrodSfls47visGY8ia5MmM6KfvjXv3TQoCU-swSpFXE',
  locationId: 'Tppw72LNszmmHbouNNzu',
  calendarId: 'h056t6iWTM20wQ8qIY3U',
  webhookUrl: 'https://services.leadconnectorhq.com/hooks/Tppw72LNszmmHbouNNzu/webhook-trigger/15fbfdf2-42b6-4f62-92a7-d7e5f556f59b',
  apiBaseUrl: 'https://rest.gohighlevel.com/v1'
};

// Headers for API requests
const getHeaders = () => ({
  'Authorization': `Bearer ${GHL_CONFIG.apiKey}`,
  'Content-Type': 'application/json',
  'Version': '2021-07-28'
});

// Create or update contact in GoHighLevel
export const createGHLContact = async (contactData: any) => {
  try {
    const response = await fetch(`${GHL_CONFIG.apiBaseUrl}/contacts/`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        locationId: GHL_CONFIG.locationId,
        firstName: contactData.firstName || contactData.name?.split(' ')[0],
        lastName: contactData.lastName || contactData.name?.split(' ')[1],
        email: contactData.email,
        phone: contactData.phone,
        tags: ['VIP Cleaning Lead', contactData.service || 'General Inquiry'],
        source: 'Website',
        customField: {
          service_type: contactData.serviceType,
          property_size: contactData.propertySize,
          frequency: contactData.frequency,
          estimated_price: contactData.price
        }
      })
    });

    const result = await response.json();
    console.log('GHL Contact created:', result);
    return result;
  } catch (error) {
    console.error('Error creating GHL contact:', error);
    return null;
  }
};

// Enhanced method to create or update contact with more fields
export const createOrUpdateContact = async (contactData: any) => {
  try {
    const response = await fetch(`${GHL_CONFIG.apiBaseUrl}/contacts/`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        locationId: GHL_CONFIG.locationId,
        firstName: contactData.firstName,
        lastName: contactData.lastName,
        email: contactData.email,
        phone: contactData.phone,
        address1: contactData.address1,
        city: contactData.city,
        state: contactData.state,
        postalCode: contactData.postalCode,
        tags: contactData.tags || [],
        source: 'Website - Booking',
        customField: contactData.customFields || {}
      })
    });

    const result = await response.json();
    console.log('GHL Contact created/updated:', result);
    return result;
  } catch (error) {
    console.error('Error creating/updating GHL contact:', error);
    throw error;
  }
};

// Create opportunity/deal in GoHighLevel
export const createOpportunity = async (opportunityData: any) => {
  try {
    const response = await fetch(`${GHL_CONFIG.apiBaseUrl}/opportunities/`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        locationId: GHL_CONFIG.locationId,
        contactId: opportunityData.contactId,
        name: opportunityData.name,
        monetaryValue: opportunityData.value,
        status: opportunityData.status || 'open',
        pipelineStageId: opportunityData.pipelineStage || 'confirmed',
        customField: opportunityData.customFields || {}
      })
    });

    const result = await response.json();
    console.log('GHL Opportunity created:', result);
    return result;
  } catch (error) {
    console.error('Error creating GHL opportunity:', error);
    throw error;
  }
};

// Trigger workflow in GoHighLevel
export const triggerWorkflow = async (workflowName: string, data: any) => {
  try {
    // Using webhook to trigger workflow
    const webhookUrl = `${GHL_CONFIG.webhookUrl}/${workflowName}`;

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });

    if (response.ok) {
      console.log(`GHL Workflow '${workflowName}' triggered successfully`);
      return true;
    } else {
      console.error(`Failed to trigger workflow '${workflowName}'`);
      return false;
    }
  } catch (error) {
    console.error('Error triggering GHL workflow:', error);
    throw error;
  }
};

// Create appointment in GoHighLevel Calendar
export const createGHLAppointment = async (appointmentData: any) => {
  try {
    const response = await fetch(`${GHL_CONFIG.apiBaseUrl}/appointments/`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        calendarId: GHL_CONFIG.calendarId,
        locationId: GHL_CONFIG.locationId,
        contactId: appointmentData.contactId,
        title: `${appointmentData.service} - ${appointmentData.customerName}`,
        appointmentStatus: 'confirmed',
        assignedUserId: appointmentData.cleanerId,
        address: appointmentData.address,
        startTime: appointmentData.startTime,
        endTime: appointmentData.endTime,
        notes: `Service: ${appointmentData.service}\nPrice: $${appointmentData.price}\nSpecial Instructions: ${appointmentData.notes || 'None'}`
      })
    });

    const result = await response.json();
    console.log('GHL Appointment created:', result);
    return result;
  } catch (error) {
    console.error('Error creating GHL appointment:', error);
    return null;
  }
};

// Create opportunity (for sales tracking)
export const createGHLOpportunity = async (opportunityData: any) => {
  try {
    const response = await fetch(`${GHL_CONFIG.apiBaseUrl}/opportunities/`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        locationId: GHL_CONFIG.locationId,
        contactId: opportunityData.contactId,
        name: `${opportunityData.service} - ${opportunityData.customerName}`,
        pipelineId: opportunityData.pipelineId || 'default',
        pipelineStageId: opportunityData.stageId || 'lead',
        status: 'open',
        monetaryValue: opportunityData.price,
        assignedTo: opportunityData.assignedTo
      })
    });

    const result = await response.json();
    console.log('GHL Opportunity created:', result);
    return result;
  } catch (error) {
    console.error('Error creating GHL opportunity:', error);
    return null;
  }
};

// Send webhook to trigger GHL workflow
export const triggerGHLWorkflow = async (eventData: any) => {
  try {
    // Format the webhook payload for GoHighLevel
    const webhookPayload = {
      // Core contact information
      email: eventData.customerEmail || eventData.email,
      phone: eventData.customerPhone || eventData.phone,
      first_name: eventData.firstName || eventData.customerName?.split(' ')[0] || '',
      last_name: eventData.lastName || eventData.customerName?.split(' ')[1] || '',
      full_name: eventData.customerName || eventData.name || '',

      // Event details
      event_type: eventData.event,
      timestamp: new Date().toISOString(),
      source: 'VIP Cleaning Website',

      // Service information
      service_type: eventData.service || eventData.serviceType,
      cleaning_type: eventData.cleaningType,
      price: eventData.price || eventData.amount,

      // Appointment details
      appointment_date: eventData.appointmentDate || eventData.serviceDate,
      appointment_time: eventData.appointmentTime || eventData.serviceTime,

      // Location details
      address: eventData.address,
      city: eventData.city,
      postal_code: eventData.postalCode,
      service_area: eventData.serviceArea || 'Niagara Region',

      // Additional data
      frequency: eventData.frequency,
      property_size: eventData.propertySize,
      notes: eventData.notes || eventData.specialInstructions,
      booking_number: eventData.bookingNumber,
      payment_status: eventData.paymentStatus,

      // Custom fields for workflow routing
      workflow_trigger: true,
      location_id: GHL_CONFIG.locationId,

      // Include all original data as custom_data
      custom_data: eventData
    };

    // Use the webhook URL to trigger workflows
    const response = await fetch(GHL_CONFIG.webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(webhookPayload)
    });

    console.log('🎯 GHL Workflow triggered with webhook:', GHL_CONFIG.webhookUrl);
    console.log('📤 Webhook payload sent:', webhookPayload);

    if (response.ok) {
      console.log('✅ Webhook successfully triggered');
    } else {
      console.log('⚠️ Webhook response status:', response.status);
    }

    return response.ok;
  } catch (error) {
    console.error('❌ Error triggering GHL workflow:', error);
    return false;
  }
};

// Update contact custom fields
export const updateGHLContact = async (contactId: string, updates: any) => {
  try {
    const response = await fetch(`${GHL_CONFIG.apiBaseUrl}/contacts/${contactId}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(updates)
    });

    const result = await response.json();
    console.log('GHL Contact updated:', result);
    return result;
  } catch (error) {
    console.error('Error updating GHL contact:', error);
    return null;
  }
};

// Add note to contact
export const addGHLNote = async (contactId: string, note: string) => {
  try {
    const response = await fetch(`${GHL_CONFIG.apiBaseUrl}/contacts/${contactId}/notes`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        body: note,
        userId: GHL_CONFIG.locationId
      })
    });

    const result = await response.json();
    console.log('GHL Note added:', result);
    return result;
  } catch (error) {
    console.error('Error adding GHL note:', error);
    return null;
  }
};

// Master integration function for quote form submissions
export const sendQuoteToGHL = async (quoteData: any) => {
  try {
    // 1. Create contact
    const contact = await createGHLContact(quoteData);

    if (contact?.contact?.id) {
      // 2. Create opportunity for sales tracking
      await createGHLOpportunity({
        ...quoteData,
        contactId: contact.contact.id,
        stageId: 'new_lead'
      });

      // 3. If appointment date selected, create appointment
      if (quoteData.appointmentDate) {
        await createGHLAppointment({
          ...quoteData,
          contactId: contact.contact.id
        });
      }

      // 4. Trigger workflow for automation
      await triggerGHLWorkflow({
        event: 'new_quote_request',
        contactId: contact.contact.id,
        ...quoteData
      });

      // 5. Add note about the quote
      await addGHLNote(
        contact.contact.id,
        `New quote request: ${quoteData.service} for $${quoteData.price}. Property: ${quoteData.address}`
      );
    }

    return contact;
  } catch (error) {
    console.error('Error sending quote to GHL:', error);
    return null;
  }
};

// Send booking confirmation to GHL
export const sendBookingToGHL = async (bookingData: any) => {
  try {
    // Update contact with booking info
    if (bookingData.contactId) {
      await updateGHLContact(bookingData.contactId, {
        tags: ['Booked Customer'],
        customField: {
          last_booking_date: new Date().toISOString(),
          total_bookings: (bookingData.totalBookings || 0) + 1
        }
      });
    }

    // Trigger booking confirmation workflow
    await triggerGHLWorkflow({
      event: 'booking_confirmed',
      ...bookingData
    });

    return true;
  } catch (error) {
    console.error('Error sending booking to GHL:', error);
    return false;
  }
};

// Send payment info to GHL
export const sendPaymentToGHL = async (paymentData: any) => {
  try {
    // Update opportunity as won
    if (paymentData.opportunityId) {
      await fetch(`${GHL_CONFIG.apiBaseUrl}/opportunities/${paymentData.opportunityId}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify({
          status: 'won',
          monetaryValue: paymentData.amount
        })
      });
    }

    // Trigger payment received workflow
    await triggerGHLWorkflow({
      event: 'payment_received',
      ...paymentData
    });

    return true;
  } catch (error) {
    console.error('Error sending payment to GHL:', error);
    return false;
  }
};

// Default export for easier importing
const GoHighLevelService = {
  createGHLContact,
  createOrUpdateContact,
  createOpportunity,
  triggerWorkflow,
  createGHLAppointment,
  createGHLOpportunity,
  triggerGHLWorkflow,
  updateGHLContact,
  addGHLNote,
  sendQuoteToGHL,
  sendBookingToGHL,
  sendPaymentToGHL
};

export default GoHighLevelService;
