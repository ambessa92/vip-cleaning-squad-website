# 📧 VIP Cleaning Squad - Complete EmailJS Setup Guide

## 🎯 Goal: Get your contact form sending real emails in 15 minutes

Your website is **100% ready** to send emails. We just need to set up your EmailJS account and get the credentials!

---

## ⏱️ Step 1: Create EmailJS Account (3 minutes)

### 🔗 **Go to EmailJS**
1. Visit: https://www.emailjs.com/
2. Click **"Sign Up"** in the top right
3. **Create account** with:
   - **Email**: Your business email (info@vipcleaningsquad.ca)
   - **Password**: Create a strong password
   - **Company**: VIP Cleaning Squad

### ✅ **Verify Your Email**
- Check your email inbox for verification
- Click the verification link
- You'll be redirected to EmailJS dashboard

---

## ⏱️ Step 2: Connect Your Gmail Account (3 minutes)

### 📧 **Add Email Service**
1. In EmailJS dashboard, click **"Email Services"** (left sidebar)
2. Click **"+ Add New Service"**
3. Choose **"Gmail"** (recommended)
4. **Service ID**: Keep the auto-generated ID (looks like `service_xyz123`)
5. Click **"Connect Account"**
6. **Sign in with Gmail** - use your business Gmail account
7. **Grant permissions** to EmailJS
8. Click **"Create Service"**

### 📝 **Copy Service ID**
- **IMPORTANT**: Copy the Service ID (e.g., `service_abc123`)
- You'll need this in Step 4

---

## ⏱️ Step 3: Create Email Template (4 minutes)

### 📧 **Add Email Template**
1. Click **"Email Templates"** (left sidebar)
2. Click **"+ Create New Template"**
3. **Template Name**: `VIP Contact Inquiry`
4. **Template ID**: Keep auto-generated (e.g., `template_xyz789`)

### 📝 **Email Template Content**
**Copy and paste this exactly:**

**Subject Line:**
```
New Contact Inquiry - {{service_type}} - {{from_name}}
```

**Email Body:**
```
🏆 NEW CONTACT INQUIRY - VIP CLEANING SQUAD

📋 CUSTOMER DETAILS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
👤 Name: {{from_name}}
📧 Email: {{from_email}}
📱 Phone: {{phone_number}}
📅 Inquiry Date: {{inquiry_date}}

🏠 SERVICE DETAILS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🧹 Service Type: {{service_type}}
🏡 Property Type: {{property_type}}
📅 Frequency: {{frequency}}
📐 Square Footage: {{square_footage}}
⚡ Urgency: {{urgency}}
📞 Preferred Contact: {{preferred_contact}}

💬 CUSTOMER MESSAGE:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
{{message}}

🎯 NEXT STEPS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Call {{from_name}} at {{phone_number}}
2. Email quote to {{from_email}}
3. Schedule service if needed

⭐ VIP Cleaning Squad - Professional Cleaning Services
📞 +1 289 302 7192 | 🌐 vipcleaningsquad.ca
```

### ⚙️ **Template Settings**
- **To Email**: `{{to_email}}` (this will be your email)
- **From Name**: `VIP Cleaning Squad`
- **Reply To**: `{{from_email}}`

### 💾 **Save Template**
- Click **"Save"**
- **Copy the Template ID** (e.g., `template_abc456`)

---

## ⏱️ Step 4: Get Your Credentials (2 minutes)

### 🔑 **Collect Your EmailJS Information**
You need these 3 pieces of information:

1. **Service ID**: From Step 2 (e.g., `service_abc123`)
2. **Template ID**: From Step 3 (e.g., `template_xyz789`)
3. **User ID**:
   - Click **"Account"** in top right
   - Click **"General"** tab
   - Find **"User ID"** (e.g., `user_def456`)

### 📋 **Write Down Your Credentials**
```
Service ID: service_________
Template ID: template_______
User ID: user_____________
```

---

## ⏱️ Step 5: Update Your Website (3 minutes)

### 🔄 **Update Environment Variables**
I'll update your website with these credentials. Just provide me with:

1. **Service ID**: (the one from Step 2)
2. **Template ID**: (the one from Step 3)
3. **User ID**: (the one from Step 4)

### 🚀 **Deploy Updated Website**
Once you give me the credentials, I'll:
1. Update your environment variables
2. Deploy the updated website
3. Test the contact form
4. Confirm emails are working

---

## 📋 Quick Checklist

**✅ EmailJS Account Created**
- [ ] Signed up at emailjs.com
- [ ] Email verified
- [ ] Logged into dashboard

**✅ Gmail Service Connected**
- [ ] Gmail service added
- [ ] Account connected and authorized
- [ ] Service ID copied

**✅ Email Template Created**
- [ ] Template created with provided content
- [ ] Template ID copied
- [ ] Settings configured

**✅ Credentials Collected**
- [ ] Service ID: `service_______`
- [ ] Template ID: `template_______`
- [ ] User ID: `user_______`

---

## 🎯 What Happens Next?

### 📧 **Email Flow**
1. Customer fills out contact form on your website
2. EmailJS sends formatted email to your Gmail
3. You receive instant notification with all details
4. You can respond directly from Gmail

### 📱 **Mobile Notifications**
- Install Gmail app on your phone
- Enable push notifications
- Get instant alerts for new inquiries

### 📊 **Tracking & Analytics**
- All form submissions tracked in Google Analytics
- Monitor conversion rates and popular services
- Optimize based on customer behavior

---

## 🚀 Ready to Go Live?

**Send me your 3 credentials and I'll have your contact form live in 5 minutes:**

```
Service ID: service_________
Template ID: template_______
User ID: user_____________
```

**Or if you get stuck anywhere, just tell me where you're at and I'll help you through it!**

Your customers are ready to contact you - let's get those emails flowing! 📧✨

---

## 🆘 Need Help?

**Common Issues & Solutions:**

**❌ Gmail connection failed**
- Make sure you're using the Gmail account you want emails sent to
- Check that "Less secure app access" is enabled if using older Gmail

**❌ Template not saving**
- Make sure all template variables are exactly as shown
- Check that brackets are double: `{{variable}}` not `{variable}`

**❌ Can't find User ID**
- Click your profile icon (top right)
- Go to Account → General
- User ID is listed there

**Ready to proceed? Just send me those 3 credentials! 🚀**
