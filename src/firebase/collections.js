// Firestore Collections Reference
// This file provides type-safe references to Firestore collections and documents

import { collection, doc } from 'firebase/firestore';
import { db } from './config';

// Collection references
export const usersCollection = () => collection(db, 'users');
export const gymsCollection = () => collection(db, 'gyms');
export const connectionsCollection = () => collection(db, 'connections');

// Document references
export const userDoc = (userId) => doc(db, 'users', userId);
export const gymDoc = (gymId) => doc(db, 'gyms', gymId);
export const connectionDoc = (connectionId) => doc(db, 'connections', connectionId);

// Helper functions for common queries
export const getUserConnections = (userId) => {
  // This will be used with query() from firebase/firestore
  // Example: query(connectionsCollection(), where('user1Id', '==', userId))
  return connectionsCollection();
};

