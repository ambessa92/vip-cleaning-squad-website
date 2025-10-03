# 📧 EmailJS Setup Guide for VIP Cleaning Squad

## Quick Start Checklist
- [ ] Create EmailJS account (Free)
- [ ] Connect Gmail/business email service
- [ ] Create contact form template
- [ ] Get your 3 credentials
- [ ] Update environment variables
- [ ] Test the contact form

---

## Step 1: Create Your EmailJS Account

### 🔗 Go to EmailJS
1. Visit: **https://dashboard.emailjs.com/sign-up**
2. Click "Sign Up Free"
3. Enter your details:
   - **Email**: Use your business email (`info@vipcleaningsquad.ca`)
   - **Password**: Create a strong password
   - **Company Name**: VIP Cleaning Squad
4. Verify your email address

---

## Step 2: Connect Your Email Service

### Option A: Gmail (Recommended)
1. In EmailJS dashboard, click "Add New Service"
2. Select **Gmail**
3. Click "Connect Account"
4. Sign in with your Google account
5. Allow EmailJS permissions
6. **Service ID** will be auto-generated (save this!)

### Option B: Business Email (Outlook/Other)
1. Click "Add New Service"
2. Select your email provider (Outlook, Yahoo, etc.)
3. Enter your email credentials
4. Test the connection

---

## Step 3: Create Your Contact Template

### 📝 Template Setup
1. Go to "Email Templates" in dashboard
2. Click "Create New Template"
3. **Template Name**: `VIP Contact Inquiry`
4. **Template ID**: `template_contact_inquiry` (or use auto-generated)

### 📧 Template Configuration

**Subject Line:**
```
🔔 New Contact Inquiry - {{service_type}} from {{from_name}}
```

**Email Content (HTML):**
```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Contact Inquiry</title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #3b82f6, #1d4ed8); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #ffffff; padding: 30px; border: 1px solid #e5e7eb; }
        .section { background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #3b82f6; }
        .highlight { background: #f0f9ff; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #0ea5e9; }
        .urgent { background: #fef3c7; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #f59e0b; }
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

        <div class="section">
            <h3>💬 Customer Message</h3>
            <p style="background: #f9fafb; padding: 15px; border-radius: 6px; margin: 0; white-space: pre-wrap;">{{message}}</p>
        </div>

        <div class="section">
            <h3>📋 Next Steps</h3>
            <ul>
                <li><strong>Contact Method:</strong> {{preferred_contact}}</li>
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

### ✅ Test Your Template
1. Click "Test Template" in EmailJS
2. Fill in sample data:
   - `from_name`: John Smith
   - `from_email`: john@example.com
   - `phone_number`: (555) 123-4567
   - `service_type`: Residential Cleaning
   - `urgency`: standard
   - `message`: Looking for weekly cleaning service
3. Send test email to yourself

---

## Step 4: Get Your Credentials

### 📋 Copy These 3 Values:

1. **Service ID**:
   - Found in "Email Services" section
   - Example: `service_abc123xyz`

2. **Template ID**:
   - Found in "Email Templates" section
   - Example: `template_contact_inquiry`

3. **User ID** (Public Key):
   - Go to "Account" → "General"
   - Copy the "Public Key"
   - Example: `user_xyz789abc`

---

## Step 5: Update Environment Variables

### 🌐 In Netlify Dashboard:
1. Go to your Netlify site settings
2. Navigate to "Environment Variables"
3. Add these 3 variables:

```bash
VITE_EMAILJS_SERVICE_ID=your_service_id_here
VITE_EMAILJS_CONTACT_TEMPLATE_ID=your_template_id_here
VITE_EMAILJS_USER_ID=your_user_id_here
```

### 💡 Example:
```bash
VITE_EMAILJS_SERVICE_ID=service_abc123xyz
VITE_EMAILJS_CONTACT_TEMPLATE_ID=template_contact_inquiry
VITE_EMAILJS_USER_ID=user_xyz789abc
```

---

## Step 6: Test Your Contact Form

### 🧪 Testing Process:
1. Wait 2-3 minutes for environment variables to update
2. Visit your live website: **https://vipcleaningsquad.ca/contact**
3. Fill out the contact form completely
4. Submit the form
5. Check your email inbox (and spam folder)

### ✅ Success Indicators:
- Green success message appears
- Email arrives at `info@vipcleaningsquad.ca`
- Google Analytics tracks the form submission
- All form fields are populated correctly in email

---

## 🚨 Troubleshooting

### Contact Form Not Sending?
1. **Check browser console** for errors (F12 → Console)
2. **Verify environment variables** are set correctly
3. **Test EmailJS template** directly in dashboard
4. **Check spam folder** for test emails

### Common Issues:
- **Wrong Service ID**: Double-check from EmailJS dashboard
- **Template variables**: Ensure all `{{variable}}` names match
- **Email service**: Verify connection is active
- **Rate limits**: EmailJS free plan has monthly limits

### 📞 Support:
- **EmailJS Help**: support@emailjs.com
- **Your website**: Contact form falls back to phone number

---

## 📊 EmailJS Free Plan Limits

- **200 emails/month** (Free tier)
- **10 templates** maximum
- **2 email services** maximum
- **Basic support**

### 💰 Upgrade Options:
- **Personal**: $7/month (1,000 emails)
- **Pro**: $25/month (5,000 emails)
- **Business**: $50/month (15,000 emails)

---

## 🎯 Final Checklist

- [ ] ✅ EmailJS account created
- [ ] ✅ Gmail/email service connected
- [ ] ✅ Contact template created and tested
- [ ] ✅ All 3 credentials copied
- [ ] ✅ Environment variables updated in Netlify
- [ ] ✅ Contact form tested successfully
- [ ] ✅ Email received in inbox
- [ ] ✅ Google Analytics tracking form submissions

---

**🚀 Your contact form is now live and sending real emails!**

Customers can now reach you directly through your website, and you'll receive detailed inquiries with all their service requirements.
