# Firebase Configuration for BroSplit

This directory contains all Firebase-related configuration and helper functions.

## Files Overview

### `config.js`
- **Purpose**: Initializes Firebase app, Auth, and Firestore
- **Exports**: 
  - `auth` - Firebase Authentication instance
  - `db` - Firestore database instance
  - `app` - Firebase app instance (default export)

### `collections.js`
- **Purpose**: Provides type-safe references to Firestore collections and documents
- **Exports**:
  - `usersCollection()` - Reference to users collection
  - `gymsCollection()` - Reference to gyms collection
  - `connectionsCollection()` - Reference to connections collection
  - `userDoc(userId)` - Reference to a specific user document
  - `gymDoc(gymId)` - Reference to a specific gym document
  - `connectionDoc(connectionId)` - Reference to a specific connection document

### `auth.js`
- **Purpose**: Helper functions for authentication operations
- **Exports**:
  - `signUp(email, password, displayName)` - Create new user account
  - `signIn(email, password)` - Sign in existing user
  - `logout()` - Sign out current user
  - `onAuthChange(callback)` - Monitor auth state changes

## Usage Examples

### Authentication
```javascript
import { signUp, signIn, logout, onAuthChange } from './firebase/auth';

// Sign up
await signUp('user@example.com', 'password123', 'John Doe');

// Sign in
await signIn('user@example.com', 'password123');

// Sign out
await logout();

// Monitor auth state
const unsubscribe = onAuthChange((user) => {
  if (user) {
    console.log('User is signed in:', user.uid);
  } else {
    console.log('User is signed out');
  }
});
```

### Firestore Operations
```javascript
import { db } from './firebase/config';
import { usersCollection, userDoc, gymsCollection } from './firebase/collections';
import { getDoc, setDoc, updateDoc, query, where, getDocs } from 'firebase/firestore';

// Read a user document
const userSnapshot = await getDoc(userDoc('userId123'));
const userData = userSnapshot.data();

// Update user document
await updateDoc(userDoc('userId123'), {
  gymId: 'gym123',
  workoutTimes: ['Morning', 'Evening']
});

// Query gyms by area
const gymsQuery = query(
  gymsCollection(),
  where('area', '==', 'Koramangala')
);
const gymsSnapshot = await getDocs(gymsQuery);
```

## Environment Variables

Make sure your `.env` file contains:
```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

## Security Rules

Firestore security rules are defined in `/firestore.rules` at the project root.
Deploy them using: `firebase deploy --only firestore:rules`

