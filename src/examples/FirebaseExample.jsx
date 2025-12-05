// Example component showing how to use Firebase in BroSplit
// This is just for reference - you can delete this file later

import { useState, useEffect } from 'react';
import { signUp, signIn, logout, onAuthChange } from '../firebase/auth';
import { userDoc } from '../firebase/collections';
import { getDoc, updateDoc } from 'firebase/firestore';

export default function FirebaseExample() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  // Monitor authentication state
  useEffect(() => {
    const unsubscribe = onAuthChange((currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleSignUp = async (e) => {
    e.preventDefault();
    try {
      await signUp(email, password, name);
      alert('Account created successfully!');
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    try {
      await signIn(email, password);
      alert('Signed in successfully!');
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      alert('Signed out successfully!');
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  const updateUserProfile = async () => {
    if (!user) return;
    try {
      await updateDoc(userDoc(user.uid), {
        gymId: 'gym123',
        workoutTimes: ['Morning', 'Evening'],
        workoutType: 'Weightlifting',
      });
      alert('Profile updated!');
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Firebase Example</h1>
      
      {user ? (
        <div>
          <p>Signed in as: {user.email}</p>
          <button onClick={handleLogout} className="mt-4 px-4 py-2 bg-red-500 text-white rounded">
            Sign Out
          </button>
          <button onClick={updateUserProfile} className="mt-4 ml-4 px-4 py-2 bg-blue-500 text-white rounded">
            Update Profile
          </button>
        </div>
      ) : (
        <div>
          <form onSubmit={handleSignUp} className="mb-4">
            <h2 className="text-xl font-semibold mb-2">Sign Up</h2>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="block mb-2 p-2 border rounded"
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="block mb-2 p-2 border rounded"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="block mb-2 p-2 border rounded"
            />
            <button type="submit" className="px-4 py-2 bg-green-500 text-white rounded">
              Sign Up
            </button>
          </form>

          <form onSubmit={handleSignIn}>
            <h2 className="text-xl font-semibold mb-2">Sign In</h2>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="block mb-2 p-2 border rounded"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="block mb-2 p-2 border rounded"
            />
            <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
              Sign In
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

