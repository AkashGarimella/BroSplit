# How to Get All Your Firebase Config Values

I've updated your `.env` file with your API key, but you still need to fill in the other 5 values.

## Steps to Get All Values:

1. **Go to Firebase Console:**
   - Visit: https://console.firebase.google.com/
   - Select your **BroSplit** project

2. **Open Project Settings:**
   - Click the **⚙️ gear icon** (top left)
   - Click **"Project settings"**

3. **Find Your Web App:**
   - Scroll down to **"Your apps"** section
   - Look for your web app (or click **"Add app"** → **Web icon** if you haven't created one)

4. **Copy the Config Values:**
   You'll see something like this:

   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSyBnkYkBpKHDHg12XnzyaeFiTNyFcjlba1w",  // ✅ Already have this!
     authDomain: "brosplit-xxxxx.firebaseapp.com",      // ← Copy this
     projectId: "brosplit-xxxxx",                       // ← Copy this
     storageBucket: "brosplit-xxxxx.appspot.com",        // ← Copy this
     messagingSenderId: "123456789012",                  // ← Copy this
     appId: "1:123456789012:web:abcdef123456"            // ← Copy this
   };
   ```

5. **Update Your .env File:**
   Open `.env` and replace the placeholder values:

   ```env
   VITE_FIREBASE_API_KEY=AIzaSyBnkYkBpKHDHg12XnzyaeFiTNyFcjlba1w
   VITE_FIREBASE_AUTH_DOMAIN=brosplit-xxxxx.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=brosplit-xxxxx
   VITE_FIREBASE_STORAGE_BUCKET=brosplit-xxxxx.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
   VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
   ```

   **Replace:**
   - `brosplit-xxxxx` with your actual project ID
   - `123456789012` with your actual messaging sender ID
   - `abcdef123456` with your actual app ID

6. **Restart Dev Server:**
   ```bash
   # Stop server (Ctrl+C)
   npm run dev
   ```

## Important Notes:

- ✅ **No quotes** - Don't include quotes around values
- ✅ **No spaces** - No spaces around the `=` sign
- ✅ **Exact values** - Copy exactly as shown in Firebase Console
- ✅ **Restart required** - Always restart dev server after changing `.env`

Once you've filled in all 6 values and restarted the server, the error should be fixed! 🎉

