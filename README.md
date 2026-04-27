# 🖥️ Tagum Computer Store - Maintenance Guide

This website is built to be easily maintained by the owner. All business data, products, and prices are managed in a single central location.

## 📍 How to Update the Store Data

Open the file located at: `/src/constants.tsx`

### 1. Updating Business Information
Locate the `BUSINESS_INFO` object at the top of the file. You can change:
- **Phone Number:** Update the `phone` string (e.g., `"+63 938 ..."`).
- **Email:** Update the `email` string.
- **Facebook Link:** Paste your new Facebook profile or page URL in the `facebook` field.

### 2. Managing Products & Prices
Locate the `PRODUCTS` array. Each product is a "block" of code.
- **Change Price:** Change the `price: 18500` to your new price. Do not use commas inside the number (e.g., use `19000` not `"19,000"`).
- **Mark as Sold Out:** Change `inStock: true` to `inStock: false`. A "Sold Out" badge will automatically appear, and the "Inquire" button will be disabled.
- **Add a "Sale" tag:** Change the `tag` field to `"Sale"` and optionally add an `originalPrice` field to show a strikethrough price.
- **Add New Products:** Copy an existing product block and paste it at the end of the list, then update the details.

### 3. Updating Services or Testimonials
- Scroll down to `SERVICES` to change descriptions of what you offer.
- Scroll down to `TESTIMONIALS` to add fresh reviews from happy customers.

---

## 🚀 Technical Details for Developers
- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS (Modern Tech aesthetic with Frosted Glass accents)
- **Animations:** Motion (Framer Motion)
- **Icons:** Lucide React
- **Deployment:** This app is designed to be deployed as a Static Site (SPA).

## 🛠️ Quick Start for Local Development
1. `npm install`
2. `npm run dev`
3. Edit `src/constants.tsx` to see changes live.
