# ⚡ Quick EmailJS Setup - 5 Minutes

## 🎯 Goal: Get your contact form sending emails to `info@vipcleaningsquad.ca`

---

## ⏱️ Step 1: Create Account (2 minutes)

### 🔗 **Click Here**: [https://dashboard.emailjs.com/sign-up](https://dashboard.emailjs.com/sign-up)

1. **Email**: `info@vipcleaningsquad.ca`
2. **Password**: (create strong password)
3. **Company**: `VIP Cleaning Squad`
4. Click **"Sign Up Free"**
5. ✅ Verify email when it arrives

---

## ⏱️ Step 2: Connect Gmail (1 minute)

1. Click **"Add New Service"**
2. Select **"Gmail"**
3. Click **"Connect Account"**
4. Sign in with your Google account
5. Click **"Allow"** for EmailJS permissions
6. 📝 **SAVE THIS**: Service ID (example: `service_abc123`)

---

## ⏱️ Step 3: Create Template (1 minute)

1. Go to **"Email Templates"**
2. Click **"Create New Template"**
3. **Template Name**: `VIP Contact Form`
4. 📝 **SAVE THIS**: Template ID (example: `template_xyz789`)

### Quick Template:
**Subject**: `New Contact: {{service_type}} from {{from_name}}`

**Body**:
```
New contact inquiry from VIP Cleaning Squad website:

Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone_number}}
Service: {{service_type}}
Urgency: {{urgency}}

Message:
{{message}}

---
Auto-generated from vipcleaningsquad.ca
```

5. Click **"Save"**

---

## ⏱️ Step 4: Get Your User ID (30 seconds)

1. Click **"Account"** (top right)
2. Go to **"General"** tab
3. 📝 **SAVE THIS**: Public Key (example: `user_xyz789abc`)

---

## ⏱️ Step 5: Update Website (30 seconds)

### 🌐 Go to Netlify:
1. Open your [Netlify dashboard](https://app.netlify.com)
2. Click on your VIP Cleaning Squad site
3. Go to **"Site Settings"** → **"Environment Variables"**
4. Click **"Add Variable"** (3 times):

```
Name: VITE_EMAILJS_SERVICE_ID
Value: [your service ID from step 2]

Name: VITE_EMAILJS_CONTACT_TEMPLATE_ID
Value: [your template ID from step 3]

Name: VITE_EMAILJS_USER_ID
Value: [your user ID from step 4]
```

5. Click **"Save"**

---

## ✅ Test It! (30 seconds)

1. Wait 2 minutes for changes to deploy
2. Go to: **https://vipcleaningsquad.ca/contact**
3. Fill out and submit the form
4. Check your email inbox! 📧

---

## 🚨 Not Working? Quick Fixes:

### ❌ No email received?
- Check spam folder
- Verify all 3 environment variables are correct
- Test template directly in EmailJS dashboard

### ❌ Form shows error?
- Open browser console (F12) for error details
- Double-check Service ID and Template ID match exactly

### ❌ Still stuck?
- EmailJS Support: [help.emailjs.com](https://help.emailjs.com)
- Phone fallback: Contact form shows your phone number

---

## 📝 Your 3 Credentials:

```
Service ID: _________________
Template ID: ________________
User ID: ___________________
```

**🎉 Once working, your contact form will send emails automatically!**

---

## 💰 EmailJS Pricing:
- **Free**: 200 emails/month
- **Personal**: $7/month for 1,000 emails
- **Pro**: $25/month for 5,000 emails

**Free tier is perfect for most cleaning businesses!**
