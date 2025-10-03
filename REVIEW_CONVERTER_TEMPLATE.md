# 📝 Google Review Converter Template

## 🎯 Quick Conversion Tool

Use this template to easily convert your Google reviews into the website format.

---

## 📋 Step 1: Copy Your Google Review

**From Google Business Profile:**
```
Customer Name: ________________
Rating: ⭐⭐⭐⭐⭐ (1-5 stars)
Date Posted: ________________
Review Text: ________________
```

---

## 🔧 Step 2: Convert to Website Format

**Copy this template and fill it out:**

```javascript
{
  id: '__', // Use numbers: 1, 2, 3, etc.
  name: '________________', // Customer name from Google
  rating: __, // Number 1-5
  date: '____-__-__', // Format: YYYY-MM-DD (e.g., 2024-01-15)
  text: '________________', // Copy exact review text from Google
  service: '________________', // Choose: Residential Cleaning, Commercial Cleaning, Airbnb Cleaning, Move-out Cleaning, Weekly Cleaning, Post-Construction
  location: '________________', // Choose: St. Catharines, Niagara Falls, Welland, Grimsby, Thorold, Niagara-on-the-Lake, Lincoln, Pelham
  verified: true
},
```

---

## 📋 Example Conversion

### Google Review:
```
Customer Name: John Smith
Rating: ⭐⭐⭐⭐⭐
Date Posted: January 15, 2024
Review Text: VIP Cleaning Squad did an amazing job on our office! Professional team, great results, highly recommend.
```

### Website Format:
```javascript
{
  id: '7',
  name: 'John Smith',
  rating: 5,
  date: '2024-01-15',
  text: 'VIP Cleaning Squad did an amazing job on our office! Professional team, great results, highly recommend.',
  service: 'Commercial Cleaning',
  location: 'St. Catharines',
  verified: true
},
```

---

## 🔄 Service Type Guide

**Choose the best match for each review:**

- **Residential Cleaning** - Home cleaning, house cleaning
- **Commercial Cleaning** - Office, business, workplace cleaning
- **Airbnb Cleaning** - Vacation rental, short-term rental cleaning
- **Move-out Cleaning** - Moving, relocation, deep cleaning
- **Weekly Cleaning** - Regular, recurring cleaning service
- **Post-Construction** - Renovation, construction cleanup

---

## 📍 Location Guide

**Choose the customer's city:**

- St. Catharines
- Niagara Falls
- Welland
- Grimsby
- Thorold
- Niagara-on-the-Lake
- Lincoln
- Pelham

---

## 📝 Quick Conversion Worksheets

### Review #1:
```javascript
{
  id: '1',
  name: '________________',
  rating: __,
  date: '____-__-__',
  text: '________________',
  service: '________________',
  location: '________________',
  verified: true
},
```

### Review #2:
```javascript
{
  id: '2',
  name: '________________',
  rating: __,
  date: '____-__-__',
  text: '________________',
  service: '________________',
  location: '________________',
  verified: true
},
```

### Review #3:
```javascript
{
  id: '3',
  name: '________________',
  rating: __,
  date: '____-__-__',
  text: '________________',
  service: '________________',
  location: '________________',
  verified: true
},
```

### Review #4:
```javascript
{
  id: '4',
  name: '________________',
  rating: __,
  date: '____-__-__',
  text: '________________',
  service: '________________',
  location: '________________',
  verified: true
},
```

### Review #5:
```javascript
{
  id: '5',
  name: '________________',
  rating: __,
  date: '____-__-__',
  text: '________________',
  service: '________________',
  location: '________________',
  verified: true
},
```

### Review #6:
```javascript
{
  id: '6',
  name: '________________',
  rating: __,
  date: '____-__-__',
  text: '________________',
  service: '________________',
  location: '________________',
  verified: true
},
```

---

## 🎯 Final Step: Update Your Website

1. **Copy all your converted reviews**
2. **Open**: `src/components/CustomerReviews.tsx`
3. **Replace** the `sampleReviews` array with your converted reviews
4. **Save** and deploy!

---

## 💡 Pro Tips

### Date Formatting:
- Google: "January 15, 2024" → Website: "2024-01-15"
- Google: "Dec 22, 2023" → Website: "2023-12-22"

### Customer Names:
- Use exactly as shown on Google
- Keep first name + last initial if that's how Google shows it
- Example: "Sarah M." not "Sarah Miller"

### Review Text:
- Copy exactly from Google
- Keep original punctuation and formatting
- Don't edit or change the customer's words

---

## 🚀 Ready to Add Your Reviews?

Once you've converted 5-10 of your best Google reviews using this template, you'll have a powerful testimonials section that builds trust and converts more visitors into customers!

**Need help with the conversion? Just send me your Google reviews and I'll format them for you!**
