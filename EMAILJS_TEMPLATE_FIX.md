# EmailJS Template Configuration Fix

## Issue: "The recipients address is empty" Error

This error occurs when the EmailJS template doesn't have a recipient email address configured properly.

## SOLUTION: Configure EmailJS Template

### Step 1: Access EmailJS Dashboard
1. Go to https://www.emailjs.com/
2. Log in to your account
3. Navigate to "Email Templates"

### Step 2: Edit the Template
1. Find template ID: `template_azjian8`
2. Click "Edit" on this template

### Step 3: Configure Recipient Email
In the template settings, you need to set the "To email" field to one of these options:

**Option A - Static Email (Recommended):**
```
info@vipcleaningsquad.ca
```

**Option B - Dynamic Email Parameter:**
```
{{to_email}}
```

### Step 4: Save Template
1. Click "Save" to apply the changes
2. Test the template with the "Test" button

### Step 5: Verify Template Content
Your template should include these variables:
```
Subject: {{subject}}
To: info@vipcleaningsquad.ca (or {{to_email}})

Message:
Customer: {{from_name}}
Email: {{from_email}}
Phone: {{phone_number}}
Service: {{service_type}}
Message: {{message}}
```

## Alternative Quick Fix
If you can't access the EmailJS dashboard right now:
1. Use the phone number: +1 289 302 7192
2. The contact form will be fixed once the template is updated

## Current Template Parameters Being Sent:
- from_name
- from_email
- phone_number
- service_type
- message
- to_email: 'info@vipcleaningsquad.ca'
- subject
- inquiry_date

Make sure your EmailJS template uses these parameter names.
