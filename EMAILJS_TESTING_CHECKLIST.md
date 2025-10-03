# 🧪 EmailJS Testing & Troubleshooting

## ✅ Pre-Testing Checklist

Before testing your contact form, verify:

- [ ] EmailJS account created and verified
- [ ] Gmail/email service connected in EmailJS dashboard
- [ ] Email template created with contact form variables
- [ ] All 3 environment variables added to Netlify
- [ ] Waited 2-3 minutes for deployment to complete

---

## 🧪 Testing Your Contact Form

### Test Email Data:
Use this sample data to test your form:

```
Name: John Smith
Email: john.test@example.com
Phone: (555) 123-4567
Service Type: Residential Cleaning
Property Type: 3-bedroom house
Frequency: Weekly
Square Footage: 2000 sq ft
Message: Looking for weekly cleaning service starting next month
Preferred Contact: Email
Urgency: Standard
```

### Expected Results:
1. ✅ **Form Success**: Green success message appears
2. ✅ **Email Received**: Check `info@vipcleaningsquad.ca` inbox
3. ✅ **Email Content**: All form fields populated correctly
4. ✅ **Analytics**: Google Analytics tracks form submission
5. ✅ **No Errors**: Browser console shows no errors

---

## 🔍 Troubleshooting Guide

### ❌ Problem: Form shows error message

**Possible Causes:**
- Environment variables not set correctly
- EmailJS service/template IDs wrong
- EmailJS account issues

**Solutions:**
1. **Check Browser Console** (F12 → Console tab)
   - Look for specific error messages
   - Note any 403, 404, or network errors

2. **Verify Environment Variables** in Netlify:
   ```
   VITE_EMAILJS_SERVICE_ID=service_[your_id]
   VITE_EMAILJS_CONTACT_TEMPLATE_ID=template_[your_id]
   VITE_EMAILJS_USER_ID=user_[your_id]
   ```

3. **Test in EmailJS Dashboard**:
   - Go to your template
   - Click "Test Template"
   - Send test email to yourself

---

### ❌ Problem: No email received

**Check These:**
1. **Spam/Junk Folder** - EmailJS emails often go here initially
2. **Email Service Status** - Check if Gmail connection is active in EmailJS
3. **Template Variables** - Ensure all `{{variables}}` in template match form data
4. **EmailJS Rate Limits** - Free plan: 200 emails/month

**Solutions:**
1. **Whitelist EmailJS** in your email:
   - Add `noreply@emailjs.com` to contacts
   - Mark test emails as "Not Spam"

2. **Check EmailJS Dashboard**:
   - Go to "History" tab
   - See if emails are being sent successfully
   - Look for any error messages

---

### ❌ Problem: Some form fields missing in email

**Cause**: Template variable names don't match form data

**Solution**: Verify these variable names in your template:
```html
{{from_name}} ← Customer name
{{from_email}} ← Customer email
{{phone_number}} ← Customer phone
{{service_type}} ← Service selection
{{property_type}} ← Property details
{{frequency}} ← Service frequency
{{square_footage}} ← Property size
{{message}} ← Customer message
{{preferred_contact}} ← Contact preference
{{urgency}} ← Urgency level
{{inquiry_date}} ← Submission date
```

---

### ❌ Problem: Form works but analytics not tracking

**Check:**
1. Google Analytics ID is correct: `G-D518G60EMH`
2. Browser console for analytics errors
3. Test in Google Analytics Real-Time reports

---

## 🔧 Advanced Debugging

### Browser Console Debugging:
1. Open your contact page
2. Press **F12** → **Console** tab
3. Submit form and watch for errors
4. Look for messages like:
   - `EmailJS configuration is missing`
   - `Failed to send email`
   - Network errors

### EmailJS Dashboard Debugging:
1. **History Tab**: See all sent emails and their status
2. **Services Tab**: Verify email service is connected and active
3. **Templates Tab**: Test template with sample data
4. **Account Tab**: Check usage limits and plan status

### Network Tab Debugging:
1. **F12** → **Network** tab
2. Submit form
3. Look for `emailjs` requests
4. Check response status (should be 200)

---

## 📞 Support Options

### EmailJS Support:
- **Help Center**: [help.emailjs.com](https://help.emailjs.com)
- **Contact**: support@emailjs.com
- **Status Page**: [status.emailjs.com](https://status.emailjs.com)

### Your Website Fallback:
- Contact form includes phone number backup
- Customers can always call: **+1 289 302 7192**
- Error messages guide users to call directly

---

## 🎯 Success Metrics

### When Everything Works:
- ✅ Form submits successfully (green message)
- ✅ Email arrives within 1-2 minutes
- ✅ All customer details properly formatted
- ✅ Google Analytics tracks conversion
- ✅ No browser console errors
- ✅ Professional email template displays correctly

### Expected Volume:
- **Free EmailJS**: 200 emails/month
- **Typical cleaning business**: 20-50 inquiries/month
- **Upgrade trigger**: When approaching 200/month limit

---

## 📊 Monitoring & Maintenance

### Weekly Checks:
- [ ] Test contact form functionality
- [ ] Check EmailJS usage in dashboard
- [ ] Review received inquiries for quality
- [ ] Monitor Google Analytics form submissions

### Monthly Review:
- [ ] Analyze most requested service types
- [ ] Review peak inquiry times/days
- [ ] Assess if EmailJS plan upgrade needed
- [ ] Update email template if needed

---

**🚀 Once working perfectly, your contact form becomes a powerful lead generation tool for VIP Cleaning Squad!**
