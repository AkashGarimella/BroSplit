import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { onAuthChange } from './firebase/auth';
import { auth } from './firebase/config';
import { userDoc } from './firebase/collections';
import { getDoc } from 'firebase/firestore';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import GymSelection from './pages/GymSelection';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      // Firebase not configured, set loading to false
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthChange((currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-accent-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  // Show Firebase config warning if not configured
  if (!auth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-accent-50 px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Firebase Not Configured</h1>
          <p className="text-gray-600 mb-4">
            Please set up Firebase to use BroSplit. Follow these steps:
          </p>
          <ol className="list-decimal list-inside text-gray-600 space-y-2 mb-6">
            <li>Copy <code className="bg-gray-100 px-2 py-1 rounded">.env.example</code> to <code className="bg-gray-100 px-2 py-1 rounded">.env</code></li>
            <li>Add your Firebase credentials to <code className="bg-gray-100 px-2 py-1 rounded">.env</code></li>
            <li>Restart the dev server</li>
          </ol>
          <p className="text-sm text-gray-500">
            See <code className="bg-gray-100 px-2 py-1 rounded">FIREBASE_SETUP.md</code> for detailed instructions.
          </p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
        <Route path="/signup" element={user ? <Navigate to="/" replace /> : <SignUp />} />
        <Route
          path="/select-gym"
          element={
            user ? (
              <GymSelection />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/"
          element={
            user ? (
              <HomePage user={user} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </Router>
  );
}

// Home Page Component
function HomePage({ user }) {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      if (!auth?.currentUser) return;

      try {
        const userSnapshot = await getDoc(userDoc(auth.currentUser.uid));
        if (userSnapshot.exists()) {
          setUserData(userSnapshot.data());
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-accent-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const hasGym = userData?.gymId;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-accent-50 px-4">
      <div className="max-w-2xl w-full text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent mb-4">
          Welcome to BroSplit!
        </h1>
        <p className="text-gray-600 mb-8">You're signed in as: {user.email}</p>

        {!hasGym ? (
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Select Your Gym
            </h2>
            <p className="text-gray-600 mb-6">
              To find your perfect gym buddy, first select the gym you work out at.
            </p>
            <button
              onClick={() => navigate('/select-gym')}
              className="bg-gradient-to-r from-primary-600 to-accent-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-shadow"
            >
              Choose Your Gym
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              You're All Set!
            </h2>
            <p className="text-gray-600 mb-6">
              Your gym has been selected. Dashboard coming soon...
            </p>
            <button
              onClick={() => navigate('/select-gym')}
              className="text-primary-600 hover:text-primary-700 font-semibold"
            >
              Change Gym
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
