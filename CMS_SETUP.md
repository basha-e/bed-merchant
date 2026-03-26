# Babu Beds CMS Setup Guide

## Quick Start

### 1. Create a Sanity Account
1. Go to [sanity.io](https://sanity.io)
2. Sign up for a free account
3. Create a new project called "Babu Beds"

### 2. Get Your Project Credentials
1. After creating the project, go to [sanity.io/manage](https://sanity.io/manage)
2. Select your "Babu Beds" project
3. Copy your **Project ID**
4. Go to "API" tab and create a new token with "Editor" permissions
5. Copy the **API Token**

### 3. Configure Environment Variables
1. Create a file called `.env.local` in the root of your project
2. Add the following (replace with your actual values):

```
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_api_token_here
```

### 4. Access Sanity Studio
1. Start your development server: `npm run dev`
2. Go to [http://localhost:3000/studio](http://localhost:3000/studio)
3. Sign in with your Sanity account
4. You can now add products, testimonials, and update settings!

## Managing Content

### Adding Products
1. Go to Studio → Products → Create
2. Fill in:
   - Product Name
   - Description
   - Category (Bedsheets, Mattresses, Pillows, or Comforters)
   - Price
   - Upload an image
   - Add features (optional)
   - Set display order

### Adding Testimonials
1. Go to Studio → Testimonials → Create
2. Fill in:
   - Customer Name
   - Role/Title
   - Testimonial Content
   - Rating (1-5)
   - Upload customer photo (optional)
   - Set display order

### Updating Site Settings
1. Go to Studio → Settings
2. Update:
   - Business Hours
   - Contact Information (phone, WhatsApp, email, address)
   - Social Media Links
   - Hero Section Content

## Next Steps

After setting up your environment variables, the website will automatically fetch content from Sanity CMS. Any changes you make in the Studio will be reflected on your website!

## Troubleshooting

**Studio not loading?**
- Make sure you've installed all dependencies: `npm install`
- Check that your `.env.local` file exists and has the correct values
- Restart your dev server

**Content not showing?**
- Make sure you've published your content in the Studio (click "Publish" button)
- Check that your Project ID and Dataset are correct in `.env.local`
- Clear your browser cache and refresh

## Deployment

When deploying to production:
1. Add your environment variables to your hosting platform (Vercel, Netlify, etc.)
2. Deploy your Sanity Studio separately or use the embedded `/studio` route
3. Update CORS origins in Sanity settings to include your production domain
