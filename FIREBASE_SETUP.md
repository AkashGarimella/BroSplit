# Firebase Setup Guide for BroSplit

This guide will walk you through setting up Firebase for your BroSplit application.

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** or **"Create a project"**
3. Enter project name: **BroSplit** (or your preferred name)
4. **Disable Google Analytics** (optional, you can enable later if needed)
5. Click **"Create project"**
6. Wait for the project to be created, then click **"Continue"**

## Step 2: Register Your Web App

1. In the Firebase Console, click the **Web icon** (`</>`) to add a web app
2. Register your app:
   - **App nickname**: BroSplit Web
   - **Firebase Hosting**: Not set up (optional, skip for now)
3. Click **"Register app"**
4. **Copy the Firebase configuration object** - you'll need these values!

## Step 3: Enable Firebase Authentication

### Option A: Email/Password Authentication

1. In Firebase Console, go to **Build** → **Authentication**
2. Click **"Get started"**
3. Go to the **"Sign-in method"** tab
4. Click on **"Email/Password"**
5. **Enable** the first toggle (Email/Password)
6. Click **"Save"**

### Option B: Google Authentication (Recommended)

1. In Firebase Console, go to **Build** → **Authentication**
2. Click **"Get started"** (if you haven't already)
3. Go to the **"Sign-in method"** tab
4. Click on **"Google"**
5. **Enable** the toggle
6. Enter a **Project support email** (your email address)
7. Click **"Save"**

**Note:** You can enable both Email/Password and Google authentication - users can choose either method!

## Step 4: Create Firestore Database

1. In Firebase Console, go to **Build** → **Firestore Database**
2. Click **"Create database"**
3. Choose **"Start in test mode"** (we'll add security rules later)
4. Select your preferred **Cloud Firestore location** (choose closest to Bangalore, India)
   - Recommended: `asia-south1` (Mumbai) or `asia-south2` (Delhi)
5. Click **"Enable"**

## Step 5: Set Up Environment Variables

1. Copy the `.env.example` file to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Open `.env` and fill in your Firebase credentials from Step 2:
   ```env
   VITE_FIREBASE_API_KEY=AIzaSy...
   VITE_FIREBASE_AUTH_DOMAIN=brosplit-xxxxx.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=brosplit-xxxxx
   VITE_FIREBASE_STORAGE_BUCKET=brosplit-xxxxx.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
   VITE_FIREBASE_APP_ID=1:123456789:web:abcdef
   ```

## Step 6: Deploy Firestore Security Rules

1. Install Firebase CLI (if not already installed):
   ```bash
   npm install -g firebase-tools
   ```

2. Login to Firebase:
   ```bash
   firebase login
   ```

3. Initialize Firebase in your project:
   ```bash
   firebase init firestore
   ```
   - Select your Firebase project
   - Use `firestore.rules` as the rules file (already created)
   - Use `firestore.indexes.json` for indexes (create empty file if needed)

4. Deploy the rules:
   ```bash
   firebase deploy --only firestore:rules
   ```

## Step 7: Create Firestore Collections Structure

The collections will be created automatically when you write data, but here's the structure:

### Collection: `users`
- **Document ID**: `userId` (same as Firebase Auth UID)
- **Fields**:
  - `name` (string)
  - `email` (string)
  - `gymId` (string, reference to gyms collection)
  - `workoutTimes` (array of strings, e.g., ["Morning", "Evening"])
  - `workoutType` (string, e.g., "Weightlifting", "Cardio", "Mixed")
  - `bio` (string)
  - `fitnessGoals` (array of strings)
  - `profilePic` (string, URL)
  - `createdAt` (timestamp)

### Collection: `gyms`
- **Document ID**: `gymId` (auto-generated)
- **Fields**:
  - `gymName` (string)
  - `location` (geopoint or string)
  - `area` (string, e.g., "Koramangala", "Indiranagar")
  - `membersCount` (number)

### Collection: `connections`
- **Document ID**: `connectionId` (auto-generated)
- **Fields**:
  - `user1Id` (string, reference to users)
  - `user2Id` (string, reference to users)
  - `status` (string: "pending", "accepted", "rejected")
  - `createdAt` (timestamp)

## Step 8: Test Your Setup

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Import and use Firebase in your components:
   ```javascript
   import { auth, db } from './firebase/config';
   ```

## Security Notes

- **Never commit `.env` file** - it's already in `.gitignore`
- The security rules provided are basic - enhance them as your app grows
- Consider adding admin roles for gym management
- Add rate limiting for production

## Next Steps

- Create authentication pages (Sign up, Sign in)
- Create user profile creation flow
- Build gym selection interface
- Implement connection/matching logic

