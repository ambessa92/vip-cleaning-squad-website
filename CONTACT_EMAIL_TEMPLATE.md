# Contact Form EmailJS Template Setup Guide 📧

## Template Configuration for Contact Inquiries

### Template Name: `contact_inquiry`

### Email Subject:
```
🔔 New Contact Inquiry - {{service_type}} from {{from_name}}
```

### Email Template (HTML):
```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact Inquiry</title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #3b82f6, #1d4ed8); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #ffffff; padding: 30px; border: 1px solid #e5e7eb; }
        .section { background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #3b82f6; }
        .highlight { background: #f0f9ff; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #0ea5e9; }
        .urgent { background: #fef3c7; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #f59e0b; }
        .emergency { background: #fee2e2; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #ef4444; }
        .footer { background: #f3f4f6; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; font-size: 12px; color: #6b7280; }
        h1, h2, h3 { margin-top: 0; }
        table { width: 100%; border-collapse: collapse; margin: 15px 0; }
        td { padding: 8px 12px; border-bottom: 1px solid #e5e7eb; }
        .label { font-weight: bold; width: 150px; color: #374151; }
        .value { color: #1f2937; }
    </style>
</head>
<body>
    <div class="header">
        <h1>📞 New Contact Inquiry</h1>
        <p>{{inquiry_date}}</p>
    </div>

    <div class="content">
        <div class="highlight">
            <h3>👤 Customer Information</h3>
            <table>
                <tr><td class="label">Name:</td><td class="value"><strong>{{from_name}}</strong></td></tr>
                <tr><td class="label">Email:</td><td class="value">{{from_email}}</td></tr>
                <tr><td class="label">Phone:</td><td class="value">{{phone_number}}</td></tr>
                <tr><td class="label">Preferred Contact:</td><td class="value">{{preferred_contact}}</td></tr>
            </table>
        </div>

        <div class="section">
            <h3>🏠 Service Request</h3>
            <table>
                <tr><td class="label">Service Type:</td><td class="value"><strong>{{service_type}}</strong></td></tr>
                <tr><td class="label">Property Type:</td><td class="value">{{property_type}}</td></tr>
                <tr><td class="label">Frequency:</td><td class="value">{{frequency}}</td></tr>
                <tr><td class="label">Square Footage:</td><td class="value">{{square_footage}}</td></tr>
                <tr><td class="label">Urgency:</td><td class="value">{{urgency}}</td></tr>
            </table>
        </div>

        {{#message}}
        <div class="section">
            <h3>💬 Customer Message</h3>
            <p style="background: #f9fafb; padding: 15px; border-radius: 6px; margin: 0; white-space: pre-wrap;">{{message}}</p>
        </div>
        {{/message}}

        <div class="{{#urgency_class}}{{urgency_class}}{{/urgency_class}}{{^urgency_class}}highlight{{/urgency_class}}">
            <h3>⏰ Response Required</h3>
            <p><strong>Urgency Level:</strong> {{urgency}}</p>
            {{#urgency}}
            {{#urgency === 'emergency'}}
            <p style="color: #dc2626; font-weight: bold;">🚨 EMERGENCY REQUEST - Contact customer immediately!</p>
            {{/urgency === 'emergency'}}
            {{#urgency === 'urgent'}}
            <p style="color: #f59e0b; font-weight: bold;">⚡ Urgent request - Respond within 24 hours</p>
            {{/urgency === 'urgent'}}
            {{#urgency === 'standard'}}
            <p style="color: #10b981;">📅 Standard request - Respond within 2-3 business days</p>
            {{/urgency === 'standard'}}
            {{/urgency}}
        </div>

        <div class="section">
            <h3>📋 Next Steps</h3>
            <ul>
                <li><strong>Contact Method:</strong> {{preferred_contact}} ({{#preferred_contact === 'phone'}}{{phone_number}}{{/preferred_contact === 'phone'}}{{#preferred_contact === 'email'}}{{from_email}}{{/preferred_contact === 'email'}})</li>
                <li><strong>Follow-up:</strong> Schedule service consultation</li>
                <li><strong>Quote:</strong> Provide pricing based on requirements</li>
                <li><strong>Service:</strong> Book and confirm cleaning appointment</li>
            </ul>
        </div>

        <div style="text-align: center; margin: 30px 0; padding: 20px; background: #f0fdf4; border-radius: 8px;">
            <p style="margin: 0; color: #166534; font-weight: bold;">
                💡 Remember to add this customer to your CRM system!
            </p>
        </div>
    </div>

    <div class="footer">
        <p>Contact inquiry received on {{inquiry_date}}</p>
        <p>This email was automatically generated from vipcleaningsquad.ca contact form</p>
        <p>© 2024 VIP Cleaning Squad | Professional Cleaning Services</p>
    </div>
</body>
</html>
```

## Template Variables Reference

### Customer Information
- `{{from_name}}` - Customer's full name
- `{{from_email}}` - Customer's email address
- `{{phone_number}}` - Customer's phone number
- `{{preferred_contact}}` - Customer's preferred contact method (phone/email)

### Service Details
- `{{service_type}}` - Type of cleaning service requested
- `{{property_type}}` - Property type (if specified)
- `{{frequency}}` - Service frequency preference
- `{{square_footage}}` - Property square footage
- `{{urgency}}` - Urgency level (standard/urgent/emergency)

### Additional Information
- `{{message}}` - Customer's additional message/details
- `{{inquiry_date}}` - Date and time of inquiry
- `{{to_email}}` - Your business email (for replies)

## EmailJS Setup Steps

### 1. Create Contact Template
1. Log into [EmailJS Dashboard](https://dashboard.emailjs.com/admin/templates)
2. Click "Create New Template"
3. Template ID: `template_contact_inquiry`
4. Subject: `🔔 New Contact Inquiry - {{service_type}} from {{from_name}}`
5. Paste the HTML content above

### 2. Test Template
Send a test email with sample data:
```javascript
{
  from_name: "John Smith",
  from_email: "john@example.com",
  phone_number: "(555) 123-4567",
  service_type: "Residential Cleaning",
  urgency: "standard",
  message: "Looking for weekly cleaning service"
}
```

### 3. Environment Variables
Add to your `.env` file:
```bash
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_CONTACT_TEMPLATE_ID=template_contact_inquiry
VITE_EMAILJS_USER_ID=xxxxxxxxxxxxxxx
```

### 4. Netlify Environment Variables
Add the same variables to your Netlify site settings:
- Go to Site Settings → Environment Variables
- Add each variable with the same names and values

## Testing Checklist

- [ ] Test with all service types
- [ ] Test different urgency levels
- [ ] Test with and without optional fields
- [ ] Verify email arrives in your inbox
- [ ] Check email formatting on different devices
- [ ] Test phone and email contact preferences
- [ ] Verify all variables populate correctly

## Troubleshooting

### Email not sending?
1. Check browser console for errors
2. Verify environment variables are set correctly
3. Check EmailJS usage limits in dashboard
4. Test template directly in EmailJS dashboard

### Missing information in emails?
1. Check variable names match exactly (case-sensitive)
2. Verify template syntax is correct
3. Test with required fields only first

---

**🎯 Quick Setup**: Use template ID `template_contact_inquiry` and the variables listed above for fastest setup!
