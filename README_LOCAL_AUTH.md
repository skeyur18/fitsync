# Local Storage Authentication - Quick Start

## ✅ What's Implemented

Your FitSync app now has a complete **local storage authentication system** that stores all user data in the browser.

## 🚀 How to Use

### 1. **Sign Up** (Create Account)
- Navigate to `/signup`
- **Step 1**: Enter username, email, password (min 6 chars)
- **Step 2**: Enter DOB, gender, height (cm), weight (kg)
- System automatically calculates:
  - Age from date of birth
  - BMI from height and weight
- Click "Complete Registration"
- Account created and logged in automatically!

### 2. **Login** (Existing Users)
- Navigate to `/login`
- Enter your email and password
- Click "Sign In"
- Redirected to onboarding page

### 3. **View Profile**
- Navigate to `/profile`
- See your stored information:
  - Username, email, age, gender
  - Height, weight, BMI
  - Join date
- Click "Logout" button to sign out

### 4. **Logout**
- Go to Profile page
- Click the red "Logout" button
- Confirms before logging out
- Redirected to login page

## 📦 What's Stored

All data is stored in browser's **localStorage**:

```javascript
// All registered users
localStorage.users = [
  {
    id: "1699012345678",
    username: "johndoe",
    email: "john@example.com",
    password: "password123",
    dob: "1990-01-15",
    gender: "male",
    height: "175",
    weight: "70",
    age: "34",
    bmi: "22.9",
    createdAt: "2024-11-03T03:30:00.000Z"
  }
]

// Currently logged in user
localStorage.currentUser = { ...user data... }

// Login status
localStorage.isLoggedIn = "true"
```

## 🔧 Files Created/Modified

### ✅ Created:
- `src/utils/localStorage.js` - Helper functions for data management

### ✅ Modified:
- `src/pages/Login/index.jsx` - Login with localStorage
- `src/pages/Signup/index.jsx` - Signup with localStorage
- `src/pages/Profile/index.jsx` - Display user data & logout

## 🎯 Features

✅ **User Registration** - Complete 2-step signup process
✅ **User Login** - Email/password authentication
✅ **Data Persistence** - Survives browser restarts
✅ **Form Validation** - All fields validated
✅ **Duplicate Prevention** - No duplicate emails
✅ **Auto Calculations** - Age and BMI calculated automatically
✅ **Current User Session** - Tracks logged-in user
✅ **Logout Functionality** - Clean logout with confirmation
✅ **Profile Display** - Shows user data from localStorage

## 🧪 Testing

### Test the Complete Flow:

1. **Start the app**: `npm run dev`
2. **Sign Up**:
   ```
   Go to: http://localhost:4028/signup
   Username: testuser
   Email: test@example.com
   Password: test123
   DOB: 1990-01-15
   Gender: Male
   Height: 175
   Weight: 70
   ```
3. **Check Storage**:
   - Open DevTools (F12)
   - Application > Local Storage
   - See your data stored!

4. **Logout**:
   - Go to `/profile`
   - Click "Logout"

5. **Login Again**:
   - Go to `/login`
   - Use: test@example.com / test123
   - Should work!

## 📱 View Stored Data

**Chrome/Edge**:
1. Press F12
2. Go to "Application" tab
3. Expand "Local Storage"
4. Click on your domain
5. See: `users`, `currentUser`, `isLoggedIn`

**Firefox**:
1. Press F12
2. Go to "Storage" tab
3. Expand "Local Storage"
4. Click on your domain

## 🔑 Helper Functions

Use these anywhere in your app:

```javascript
import { 
  getCurrentUser, 
  isLoggedIn, 
  logout 
} from '../utils/localStorage';

// Get current user
const user = getCurrentUser();
console.log(user.username); // "johndoe"

// Check if logged in
if (isLoggedIn()) {
  // User is authenticated
}

// Logout
logout();
navigate('/login');
```

## ⚠️ Important Notes

### Data Persistence:
- ✅ Data survives page refresh
- ✅ Data survives browser restart
- ❌ Data is device-specific (not synced)
- ❌ Data cleared if user clears browser data

### Security:
- ⚠️ Passwords stored in plain text
- ⚠️ Client-side only (no server)
- ⚠️ Suitable for: demos, prototypes, learning
- ❌ NOT for production apps

### Storage Limits:
- Maximum: ~5-10MB per domain
- Current usage: ~1-2KB per user
- Can store thousands of users

## 🐛 Troubleshooting

**"Email already registered"**
- Email exists in localStorage
- Use different email or login

**Login fails**
- Check if you signed up first
- Verify credentials match
- Check DevTools > Local Storage > users

**Data disappeared**
- Check if in private/incognito mode
- Private mode may clear data on exit

**Can't see data**
- Open DevTools (F12)
- Application/Storage tab
- Local Storage section

## 🎉 Summary

Your app now has:
- ✅ Complete authentication system
- ✅ User registration with validation
- ✅ Login with credential checking
- ✅ Profile page with user data
- ✅ Logout functionality
- ✅ Data persistence in localStorage
- ✅ Clean utility functions for data management

Everything is working and ready to use! 🚀

## 📚 Documentation

For detailed information, see:
- `LOCAL_STORAGE_GUIDE.md` - Complete technical documentation
- `src/utils/localStorage.js` - All utility functions with comments
