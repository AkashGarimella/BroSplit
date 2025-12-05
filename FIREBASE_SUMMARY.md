# Firebase Setup Summary for BroSplit

## ✅ What Has Been Set Up

### 1. Firebase Configuration Files

#### `src/firebase/config.js`
- **Purpose**: Initializes Firebase app with environment variables
- **What it does**:
  - Reads Firebase credentials from environment variables (`.env` file)
  - Initializes Firebase app
  - Exports `auth` (Firebase Authentication) and `db` (Firestore database)
- **Environment Variables Used**:
  - `VITE_FIREBASE_API_KEY`
  - `VITE_FIREBASE_AUTH_DOMAIN`
  - `VITE_FIREBASE_PROJECT_ID`
  - `VITE_FIREBASE_STORAGE_BUCKET`
  - `VITE_FIREBASE_MESSAGING_SENDER_ID`
  - `VITE_FIREBASE_APP_ID`

#### `src/firebase/collections.js`
- **Purpose**: Provides easy-to-use references to Firestore collections
- **Collections Defined**:
  - `users` - User profiles
  - `gyms` - Gym information
  - `connections` - User connections/buddies
- **Helper Functions**:
  - `usersCollection()` - Get users collection reference
  - `gymsCollection()` - Get gyms collection reference
  - `connectionsCollection()` - Get connections collection reference
  - `userDoc(userId)` - Get specific user document reference
  - `gymDoc(gymId)` - Get specific gym document reference
  - `connectionDoc(connectionId)` - Get specific connection document reference

#### `src/firebase/auth.js`
- **Purpose**: Authentication helper functions
- **Functions Available**:
  - `signUp(email, password, displayName)` - Create new user account
    - Creates Firebase Auth account
    - Updates display name
    - Creates user document in Firestore with default values
  - `signIn(email, password)` - Sign in existing user
  - `logout()` - Sign out current user
  - `onAuthChange(callback)` - Monitor authentication state changes

### 2. Firestore Security Rules

#### `firestore.rules`
- **Location**: Project root
- **Security Rules Defined**:

  **Users Collection**:
  - ✅ Authenticated users can read any user profile
  - ✅ Users can only create/update/delete their own profile

  **Gyms Collection**:
  - ✅ Authenticated users can read gyms
  - ❌ Writes disabled (enable when you add admin role)

  **Connections Collection**:
  - ✅ Users can read connections where they are involved (user1Id or user2Id)
  - ✅ Users can create connections where they are user1Id
  - ✅ Users can update connections where they are involved
  - ❌ Deletes disabled (connections should only change status)

### 3. Firestore Collections Structure

#### Collection: `users`
```javascript
{
  userId: "firebase-auth-uid",  // Document ID = Firebase Auth UID
  name: "John Doe",
  email: "john@example.com",
  gymId: "gym123",
  workoutTimes: ["Morning", "Evening"],
  workoutType: "Weightlifting",  // or "Cardio", "Mixed", etc.
  bio: "Love lifting weights!",
  fitnessGoals: ["Build muscle", "Lose weight"],
  profilePic: "https://...",
  createdAt: Timestamp
}
```

#### Collection: `gyms`
```javascript
{
  gymId: "auto-generated-id",  // Document ID
  gymName: "Gold's Gym",
  location: "12.9352, 77.6245",  // or GeoPoint
  area: "Koramangala",
  membersCount: 150
}
```

#### Collection: `connections`
```javascript
{
  connectionId: "auto-generated-id",  // Document ID
  user1Id: "user-id-1",  // User who initiated connection
  user2Id: "user-id-2",  // User being connected to
  status: "pending",  // or "accepted", "rejected"
  createdAt: Timestamp
}
```

### 4. Environment Variables

#### `.env.example`
- Template file showing required environment variables
- **Action Required**: Copy to `.env` and fill in your Firebase credentials

#### `.gitignore`
- Updated to exclude `.env` files from version control

## 📋 Step-by-Step Setup Instructions

### Step 1: Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Name it "BroSplit"
4. Disable Google Analytics (optional)
5. Click "Create project"

### Step 2: Register Web App
1. Click the Web icon (`</>`)
2. Register app: "BroSplit Web"
3. Copy the Firebase config values

### Step 3: Enable Authentication
1. Go to **Build** → **Authentication**
2. Click "Get started"
3. Enable **Email/Password** sign-in method

### Step 4: Create Firestore Database
1. Go to **Build** → **Firestore Database**
2. Click "Create database"
3. Start in **test mode** (we'll deploy security rules)
4. Choose location: `asia-south1` (Mumbai) or `asia-south2` (Delhi)

### Step 5: Set Up Environment Variables
```bash
# Copy the example file
cp .env.example .env

# Edit .env and add your Firebase credentials
```

### Step 6: Deploy Security Rules
```bash
# Install Firebase CLI (if not installed)
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firestore
firebase init firestore
# Select your project
# Use firestore.rules as rules file
# Use firestore.indexes.json as indexes file

# Deploy rules
firebase deploy --only firestore:rules
```

## 🚀 Usage Examples

### Sign Up a New User
```javascript
import { signUp } from './firebase/auth';

try {
  const userCredential = await signUp(
    'user@example.com',
    'password123',
    'John Doe'
  );
  console.log('User created:', userCredential.user.uid);
} catch (error) {
  console.error('Sign up error:', error.message);
}
```

### Sign In
```javascript
import { signIn } from './firebase/auth';

try {
  const userCredential = await signIn('user@example.com', 'password123');
  console.log('Signed in:', userCredential.user.uid);
} catch (error) {
  console.error('Sign in error:', error.message);
}
```

### Monitor Auth State
```javascript
import { onAuthChange } from './firebase/auth';
import { useEffect, useState } from 'react';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthChange((currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return <div>{user ? `Welcome ${user.email}` : 'Please sign in'}</div>;
}
```

### Read User Data
```javascript
import { userDoc } from './firebase/collections';
import { getDoc } from 'firebase/firestore';

const userSnapshot = await getDoc(userDoc('userId123'));
if (userSnapshot.exists()) {
  const userData = userSnapshot.data();
  console.log('User name:', userData.name);
  console.log('Gym ID:', userData.gymId);
}
```

### Update User Profile
```javascript
import { userDoc } from './firebase/collections';
import { updateDoc } from 'firebase/firestore';

await updateDoc(userDoc('userId123'), {
  gymId: 'gym456',
  workoutTimes: ['Morning', 'Evening'],
  workoutType: 'Weightlifting',
  bio: 'Love working out!',
});
```

### Query Gyms by Area
```javascript
import { gymsCollection } from './firebase/collections';
import { query, where, getDocs } from 'firebase/firestore';

const gymsQuery = query(
  gymsCollection(),
  where('area', '==', 'Koramangala')
);
const gymsSnapshot = await getDocs(gymsQuery);

gymsSnapshot.forEach((doc) => {
  console.log('Gym:', doc.id, doc.data());
});
```

### Create a Connection
```javascript
import { connectionsCollection } from './firebase/collections';
import { addDoc } from 'firebase/firestore';

await addDoc(connectionsCollection(), {
  user1Id: 'current-user-id',
  user2Id: 'other-user-id',
  status: 'pending',
  createdAt: new Date(),
});
```

## 🔒 Security Notes

1. **Never commit `.env` file** - It's in `.gitignore`
2. **Security Rules**: Basic rules are set up, enhance as needed
3. **Admin Role**: Consider adding admin role for gym management
4. **Rate Limiting**: Add rate limiting for production
5. **Input Validation**: Always validate user input before writing to Firestore

## 📁 File Structure

```
BroSplit/
├── src/
│   ├── firebase/
│   │   ├── config.js          # Firebase initialization
│   │   ├── collections.js     # Collection references
│   │   ├── auth.js            # Auth helper functions
│   │   └── README.md          # Firebase docs
│   └── examples/
│       └── FirebaseExample.jsx  # Example usage component
├── firestore.rules            # Security rules
├── firestore.indexes.json     # Firestore indexes
├── .env.example               # Environment variables template
└── FIREBASE_SETUP.md          # Detailed setup guide
```

## ✅ Next Steps

1. ✅ Create Firebase project
2. ✅ Set up environment variables
3. ✅ Deploy security rules
4. ⏭️ Create authentication pages (Sign up/Sign in)
5. ⏭️ Create user profile creation flow
6. ⏭️ Build gym selection interface
7. ⏭️ Implement matching/connection logic

## 🆘 Troubleshooting

**Error: "Firebase: Error (auth/invalid-api-key)"**
- Check your `.env` file has correct values
- Make sure variable names start with `VITE_`
- Restart dev server after changing `.env`

**Error: "Missing or insufficient permissions"**
- Deploy security rules: `firebase deploy --only firestore:rules`
- Check rules match your use case

**Collections not appearing**
- Collections are created automatically when you write data
- Check Firebase Console → Firestore Database

