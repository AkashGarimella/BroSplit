# .env File Format Guide

## ✅ Correct Format

Your `.env` file should look exactly like this:

```env
# Firebase Configuration
# Copy this file to .env and fill in your Firebase project credentials
# Get these values from: Firebase Console > Project Settings > General > Your apps

VITE_FIREBASE_API_KEY=AIzaSyAbCdEfGhIjKlMnOpQrStUvWxYz1234567
VITE_FIREBASE_AUTH_DOMAIN=brosplit-xxxxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=brosplit-xxxxx
VITE_FIREBASE_STORAGE_BUCKET=brosplit-xxxxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
```

## Important Rules:

1. **No spaces around the `=` sign**
   - ✅ Correct: `VITE_FIREBASE_API_KEY=value`
   - ❌ Wrong: `VITE_FIREBASE_API_KEY = value`

2. **No quotes needed** (unless the value contains spaces)
   - ✅ Correct: `VITE_FIREBASE_API_KEY=AIzaSy...`
   - ❌ Wrong: `VITE_FIREBASE_API_KEY="AIzaSy..."`

3. **No trailing spaces**
   - ✅ Correct: `VITE_FIREBASE_API_KEY=value`
   - ❌ Wrong: `VITE_FIREBASE_API_KEY=value ` (space at end)

4. **Each variable on its own line**

5. **Comments start with `#`**

6. **All variables must start with `VITE_`** (required for Vite to expose them)

## Example with Real Values:

```env
VITE_FIREBASE_API_KEY=AIzaSyC1x2y3z4a5b6c7d8e9f0g1h2i3j4k5l6
VITE_FIREBASE_AUTH_DOMAIN=brosplit-app.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=brosplit-app
VITE_FIREBASE_STORAGE_BUCKET=brosplit-app.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=987654321098
VITE_FIREBASE_APP_ID=1:987654321098:web:1234567890abcdef
```

## Common Mistakes to Avoid:

❌ **Don't use quotes:**
```env
VITE_FIREBASE_API_KEY="AIzaSy..."  # Wrong!
```

❌ **Don't add spaces:**
```env
VITE_FIREBASE_API_KEY = AIzaSy...  # Wrong!
```

❌ **Don't forget VITE_ prefix:**
```env
FIREBASE_API_KEY=AIzaSy...  # Wrong! Must be VITE_FIREBASE_API_KEY
```

❌ **Don't use semicolons:**
```env
VITE_FIREBASE_API_KEY=AIzaSy...;  # Wrong!
```

## How to Get Your Firebase Values:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Click the gear icon ⚙️ → **Project settings**
4. Scroll down to **"Your apps"** section
5. Click on your web app (or add one if you haven't)
6. You'll see a config object like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...",           // → VITE_FIREBASE_API_KEY
  authDomain: "xxx.firebaseapp.com",  // → VITE_FIREBASE_AUTH_DOMAIN
  projectId: "xxx",              // → VITE_FIREBASE_PROJECT_ID
  storageBucket: "xxx.appspot.com",   // → VITE_FIREBASE_STORAGE_BUCKET
  messagingSenderId: "123456789",     // → VITE_FIREBASE_MESSAGING_SENDER_ID
  appId: "1:123456789:web:abc"    // → VITE_FIREBASE_APP_ID
};
```

Copy each value (without quotes) to your `.env` file.

## Verify Your .env File:

After creating your `.env` file:
1. Restart your dev server: `npm run dev`
2. Check the browser console - you should NOT see the "Firebase is not configured" warning
3. Try signing in - it should work!

