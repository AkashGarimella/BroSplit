// Firebase Authentication Helper Functions
// This file provides helper functions for authentication operations

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  updateProfile,
  onAuthStateChanged,
} from 'firebase/auth';
import { auth } from './config';
import { setDoc, getDoc } from 'firebase/firestore';
import { userDoc } from './collections';

if (!auth) {
  console.warn('Firebase Auth is not available. Please configure Firebase.');
}

// Initialize Google Auth Provider
const googleProvider = new GoogleAuthProvider();

/**
 * Sign up a new user with email and password
 * @param {string} email - User's email
 * @param {string} password - User's password
 * @param {string} displayName - User's display name
 * @returns {Promise<UserCredential>}
 */
export const signUp = async (email, password, displayName) => {
  try {
    // Create user account
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    // Update display name
    if (displayName) {
      await updateProfile(userCredential.user, {
        displayName: displayName,
      });
    }

    // Create user document in Firestore
    await setDoc(userDoc(userCredential.user.uid), {
      name: displayName || '',
      email: email,
      gymId: '',
      workoutTimes: [],
      workoutType: '',
      bio: '',
      fitnessGoals: [],
      profilePic: '',
      createdAt: new Date(),
    });

    return userCredential;
  } catch (error) {
    throw error;
  }
};

/**
 * Sign in an existing user
 * @param {string} email - User's email
 * @param {string} password - User's password
 * @returns {Promise<UserCredential>}
 */
export const signIn = async (email, password) => {
  try {
    return await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    throw error;
  }
};

/**
 * Sign out the current user
 * @returns {Promise<void>}
 */
export const logout = async () => {
  try {
    return await signOut(auth);
  } catch (error) {
    throw error;
  }
};

/**
 * Sign in with Google
 * @returns {Promise<UserCredential>}
 */
export const signInWithGoogle = async () => {
  if (!auth) {
    throw new Error('Firebase Auth is not configured');
  }

  try {
    const userCredential = await signInWithPopup(auth, googleProvider);
    const user = userCredential.user;

    // Check if user document exists, create if it doesn't
    const userDocRef = userDoc(user.uid);
    const userDocSnapshot = await getDoc(userDocRef);

    if (!userDocSnapshot.exists()) {
      // Create user document for first-time Google sign-in
      await setDoc(userDocRef, {
        name: user.displayName || '',
        email: user.email || '',
        gymId: '',
        workoutTimes: [],
        workoutType: '',
        bio: '',
        fitnessGoals: [],
        profilePic: user.photoURL || '',
        createdAt: new Date(),
      });
    }

    return userCredential;
  } catch (error) {
    throw error;
  }
};

/**
 * Monitor authentication state changes
 * @param {Function} callback - Callback function that receives the user object
 * @returns {Function} Unsubscribe function
 */
export const onAuthChange = (callback) => {
  if (!auth) {
    // Firebase not configured, call callback with null and return no-op unsubscribe
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
};

