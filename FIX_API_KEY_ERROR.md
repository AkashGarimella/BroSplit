# Fix: Firebase API Key Not Valid Error

## The Problem

You're seeing this error:
```
Firebase: Error (auth/api-key-not-valid.-please-pass-a-valid-api-key.)
```

This means your Firebase API key is either:
1. ❌ Missing from `.env` file
2. ❌ Still has placeholder values (like "your-api-key-here")
3. ❌ Invalid/incorrect API key
4. ❌ Dev server wasn't restarted after creating `.env`

## Solution Steps

### Step 1: Get Your Real Firebase API Key

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your **BroSplit** project
3. Click the **⚙️ gear icon** → **Project settings**
4. Scroll down to **"Your apps"** section
5. Click on your **web app** (or create one if you haven't)
6. You'll see a config object like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyAbCdEfGhIjKlMnOpQrStUvWxYz1234567",  // ← Copy this!
  authDomain: "brosplit-xxxxx.firebaseapp.com",
  projectId: "brosplit-xxxxx",
  storageBucket: "brosplit-xxxxx.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

### Step 2: Update Your .env File

Open your `.env` file in the project root and make sure it looks like this:

```env
VITE_FIREBASE_API_KEY=AIzaSyAbCdEfGhIjKlMnOpQrStUvWxYz1234567
VITE_FIREBASE_AUTH_DOMAIN=brosplit-xxxxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=brosplit-xxxxx
VITE_FIREBASE_STORAGE_BUCKET=brosplit-xxxxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
```

**Important:**
- ✅ Use your **actual values** from Firebase Console
- ✅ **No quotes** around values
- ✅ **No spaces** around the `=` sign
- ✅ Each variable on its own line

### Step 3: Restart Your Dev Server

**This is crucial!** Vite only reads `.env` when it starts.

1. **Stop** your dev server (press `Ctrl+C` in terminal)
2. **Start** it again:
   ```bash
   npm run dev
   ```

### Step 4: Verify It's Working

1. Open your browser console (F12)
2. Look for any Firebase warnings
3. Try signing up again
4. The error should be gone!

## Common Mistakes

❌ **Still using placeholder values:**
```env
VITE_FIREBASE_API_KEY=your-api-key-here  # Wrong!
```

✅ **Using real values:**
```env
VITE_FIREBASE_API_KEY=AIzaSy...  # Correct!
```

❌ **Adding quotes:**
```env
VITE_FIREBASE_API_KEY="AIzaSy..."  # Wrong!
```

✅ **No quotes:**
```env
VITE_FIREBASE_API_KEY=AIzaSy...  # Correct!
```

❌ **Spaces around equals:**
```env
VITE_FIREBASE_API_KEY = AIzaSy...  # Wrong!
```

✅ **No spaces:**
```env
VITE_FIREBASE_API_KEY=AIzaSy...  # Correct!
```

## Still Not Working?

1. **Check browser console** for more error details
2. **Verify .env file location** - must be in project root (same folder as `package.json`)
3. **Check file name** - must be exactly `.env` (not `.env.txt` or `.env.local`)
4. **Clear browser cache** and hard refresh (Ctrl+Shift+R)
5. **Check terminal** - make sure dev server restarted successfully

## Quick Checklist

- [ ] Created `.env` file in project root
- [ ] Copied all 6 Firebase values from Firebase Console
- [ ] Removed all placeholder text
- [ ] No quotes around values
- [ ] No spaces around `=`
- [ ] Restarted dev server after creating/updating `.env`
- [ ] Checked browser console for errors

Once all these are done, the error should be fixed! 🎉

