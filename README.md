# 💪 BroSplit

**Find Your Perfect Gym Buddy in Bangalore**

BroSplit is a modern web application that helps fitness enthusiasts in Bangalore find workout partners. Connect with like-minded people at your gym, match workout schedules, and achieve your fitness goals together!

![BroSplit](https://img.shields.io/badge/BroSplit-Fitness%20Social-blue?style=for-the-badge)
![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react)
![Firebase](https://img.shields.io/badge/Firebase-12.6-FFCA28?style=for-the-badge&logo=firebase)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

### 🔐 Authentication
- **Email/Password Sign Up & Login** - Secure account creation
- **Google Sign-In** - Quick authentication with Google
- **Form Validation** - Real-time validation with helpful error messages
- **Smooth Animations** - Beautiful UI transitions with Framer Motion

### 🏋️ Gym Selection
- **20+ Pre-populated Gyms** - Real gyms across Bangalore
- **Search Functionality** - Search by gym name, area, or address
- **Area Filters** - Filter by popular areas:
  - Koramangala
  - Indiranagar
  - HSR Layout
  - Whitefield
  - Bellandur
  - Marathahalli
- **Gym Cards** - Beautiful card-based UI with member counts
- **One-Click Selection** - Save your gym preference instantly

### 🎨 Design
- **Modern UI** - Clean, minimal design inspired by Stripe and Linear
- **Gradient Themes** - Beautiful blue-to-orange gradients
- **Fully Responsive** - Works perfectly on mobile, tablet, and desktop
- **Smooth Animations** - Framer Motion animations throughout

## 🚀 Tech Stack

- **Frontend Framework:** React 19.2 with Vite
- **Styling:** Tailwind CSS 3.4
- **Animations:** Framer Motion
- **Backend:** Firebase
  - Authentication (Email/Password + Google)
  - Firestore Database
- **Routing:** React Router DOM 7
- **Language:** JavaScript (ES6+)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Firebase Account** (for backend services)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/brosplit.git
   cd brosplit
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication (Email/Password and Google)
   - Create a Firestore database
   - Copy your Firebase config values

4. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your Firebase credentials:
   ```env
   VITE_FIREBASE_API_KEY=your-api-key
   VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
   VITE_FIREBASE_APP_ID=your-app-id
   ```

5. **Deploy Firestore Security Rules** (Optional but recommended)
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase init firestore
   firebase deploy --only firestore:rules
   ```

6. **Start the development server**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

## 📁 Project Structure

```
brosplit/
├── src/
│   ├── components/          # Reusable components (future)
│   ├── data/
│   │   └── gyms.js        # Pre-populated gym data
│   ├── firebase/
│   │   ├── auth.js        # Authentication helpers
│   │   ├── collections.js # Firestore collection references
│   │   ├── config.js      # Firebase configuration
│   │   └── README.md      # Firebase documentation
│   ├── pages/
│   │   ├── Login.jsx      # Login page
│   │   ├── SignUp.jsx     # Sign up page
│   │   └── GymSelection.jsx # Gym selection page
│   ├── App.jsx            # Main app component with routing
│   ├── main.jsx           # App entry point
│   └── index.css          # Global styles
├── public/                 # Static assets
├── firestore.rules        # Firestore security rules
├── firestore.indexes.json # Firestore indexes
├── tailwind.config.js     # Tailwind CSS configuration
├── postcss.config.js      # PostCSS configuration
├── vite.config.js         # Vite configuration
├── .env.example           # Environment variables template
└── README.md              # This file
```

## 🔥 Firebase Setup

Detailed Firebase setup instructions are available in:
- [`FIREBASE_SETUP.md`](./FIREBASE_SETUP.md) - Step-by-step setup guide
- [`FIREBASE_SUMMARY.md`](./FIREBASE_SUMMARY.md) - Complete Firebase reference

### Quick Setup:

1. **Create Firebase Project**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project named "BroSplit"

2. **Enable Authentication**
   - Go to Authentication → Sign-in method
   - Enable Email/Password
   - Enable Google (optional but recommended)

3. **Create Firestore Database**
   - Go to Firestore Database
   - Create database in test mode
   - Choose location: `asia-south1` (Mumbai) or `asia-south2` (Delhi)

4. **Get Config Values**
   - Go to Project Settings → Your apps
   - Copy config values to `.env` file

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🗄️ Database Schema

### Collections

#### `users`
- `userId` (Document ID) - Firebase Auth UID
- `name` (string)
- `email` (string)
- `gymId` (string) - Reference to selected gym
- `workoutTimes` (array) - Preferred workout times
- `workoutType` (string) - Type of workouts
- `bio` (string)
- `fitnessGoals` (array)
- `profilePic` (string) - Profile picture URL
- `createdAt` (timestamp)

#### `gyms`
- `gymId` (Document ID) - Auto-generated
- `gymName` (string)
- `area` (string) - Area in Bangalore
- `location` (string) - GPS coordinates
- `address` (string)
- `membersCount` (number)

#### `connections`
- `connectionId` (Document ID) - Auto-generated
- `user1Id` (string) - User who initiated
- `user2Id` (string) - User being connected to
- `status` (string) - "pending", "accepted", "rejected"
- `createdAt` (timestamp)

## 🚧 Roadmap

### Phase 1 (Current) ✅
- [x] Authentication (Email + Google)
- [x] Gym selection
- [x] User profiles
- [x] Basic UI/UX

### Phase 2 (Next)
- [ ] User profile completion
- [ ] Workout preferences
- [ ] Matching algorithm
- [ ] Connection requests
- [ ] Messaging system

### Phase 3 (Future)
- [ ] Workout schedule matching
- [ ] Gym check-ins
- [ ] Achievement system
- [ ] Social features
- [ ] Mobile app

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Your Name**
- Twitter: [@AkashGarimellaa](https://twitter.com/AkashGarimellaa)
- GitHub: [@AkashGarimella](https://github.com/AkashGarimella)

## 🙏 Acknowledgments

- Design inspiration from Stripe, Linear, and modern fitness apps
- Firebase for backend infrastructure
- React and Vite communities for amazing tooling

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Check the [Firebase Setup Guide](./FIREBASE_SETUP.md)
- Review the [Firebase Summary](./FIREBASE_SUMMARY.md)

---

**Built with ❤️ for the Bangalore fitness community**

![BroSplit Logo](https://via.placeholder.com/400x100/0284c7/ffffff?text=BroSplit)
