# MatchDay - Find Games Near You

A real-time sports event platform built with React, Firebase, and Vite.

## Features

- 🎯 Real-time feed of sports events and players
- 🗺️ Interactive map showing nearby games
- ⚽ Multiple sports support (Cricket, Football, Volleyball, Badminton, etc.)
- 📱 Progressive Web App (PWA) support
- 🔐 Firebase authentication and Firestore database
- 📍 Location-based filtering

## Prerequisites

- Node.js 18+ and npm
- Firebase project (for backend)
- Git

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd MatchDay-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory (see `.env.example`):
   ```env
   VITE_FIREBASE_API_KEY=your_api_key_here
   VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project_id.firebasestorage.app
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
   ```
   
   **Get your Firebase credentials:**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Select your project (or create a new one)
   - Project Settings → Your apps → Web app
   - Copy the configuration values

   See `ENV_SETUP.md` for detailed instructions.

4. **Configure Firestore**
   
   In Firebase Console → Firestore Database → Rules, set:
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /posts/{document=**} {
         allow read, write: if true; // For development - restrict in production!
       }
     }
   }
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

## Deployment

### Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel Dashboard:
   - Project Settings → Environment Variables
   - Add all `VITE_FIREBASE_*` variables
4. Deploy

### Netlify

1. Push your code to GitHub
2. Import project in Netlify
3. Add environment variables:
   - Site Settings → Build & Deploy → Environment
   - Add all `VITE_FIREBASE_*` variables
4. Deploy

### Other Platforms

Set all `VITE_FIREBASE_*` environment variables in your deployment platform's environment variable settings.

**Important:** Make sure environment variables are set **before** building. The build process needs these values.

## Build

```bash
npm run build
```

The built files will be in the `dist` directory.

## Security Notes

- ⚠️ **Never commit `.env` files** - They contain sensitive credentials
- ✅ The `.env.example` file is safe to commit (contains placeholders only)
- ✅ All sensitive files are listed in `.gitignore`
- 🔒 For production, implement proper Firestore security rules
- 🔒 Restrict API keys and add domain restrictions in Firebase Console

## Project Structure

```
src/
├── components/     # React components
├── context/        # React Context providers
├── services/       # Firebase service functions
├── utils/          # Utility functions
├── data/           # Mock data
├── firebase.js     # Firebase configuration
└── main.jsx        # Entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## Troubleshooting

### Build Fails / Deployment Issues

1. **Check environment variables are set** - Required for build
2. **Verify Firebase config** - All `VITE_FIREBASE_*` vars should be set
3. **Check Firestore rules** - Ensure read/write permissions
4. **Check browser console** - For runtime errors

### Firebase Connection Issues

- Verify all environment variables are correct
- Check Firebase project is active
- Ensure Firestore is enabled
- Check Firestore security rules allow access

### Blank Data

- Check if posts exist in Firestore
- Verify real-time listener is working (check browser console)
- Ensure FeedToggle is set correctly (Players Needed vs Teams Hosting)

## License

MIT

## Contributing

Contributions welcome! Please ensure:
- Environment variables are never committed
- Code follows existing style
- Tests pass before submitting PR
