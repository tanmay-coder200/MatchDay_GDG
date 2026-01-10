# Environment Variables Setup

This project requires Firebase configuration via environment variables for security.

## Setup Instructions

1. **Create a `.env` file** in the root directory (copy from `.env.example`)

2. **Get your Firebase credentials**:
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Select your project
   - Go to Project Settings (gear icon)
   - Scroll to "Your apps" section
   - Select your web app or create a new one
   - Copy the configuration values

3. **Fill in your `.env` file** with the following variables:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
```

## Important Notes

- **NEVER commit `.env` files to Git** - They contain sensitive credentials
- The `.env.example` file is safe to commit (it contains placeholder values)
- For deployment platforms (Vercel, Netlify, etc.), set environment variables in their dashboard

## Deployment Platforms

### Vercel
1. Go to Project Settings > Environment Variables
2. Add each `VITE_FIREBASE_*` variable
3. Redeploy your application

### Netlify
1. Go to Site Settings > Build & Deploy > Environment
2. Add each `VITE_FIREBASE_*` variable
3. Redeploy your application

### Other Platforms
Set the environment variables in your deployment platform's environment variable settings. Make sure to prefix them with `VITE_` as Vite requires this prefix for client-side variables.


