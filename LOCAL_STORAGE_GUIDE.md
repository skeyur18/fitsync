# Local Storage Authentication System

## Overview
This application uses browser's **localStorage** to store user information locally without requiring a backend server or database.

## Features Implemented

### ✅ User Registration (Signup)
- Collects user information in 2 steps:
  - **Step 1**: Username, Email, Password
  - **Step 2**: Date of Birth, Gender, Height, Weight
- Validates all fields before proceeding
- Checks for duplicate email addresses
- Automatically calculates age from DOB
- Calculates and stores BMI
- Stores complete user profile in localStorage

### ✅ User Login
- Validates email and password
- Checks credentials against stored users
- Sets current user session
- Redirects to onboarding page on success

### ✅ Data Persistence
- All user data stored in browser's localStorage
- Data persists across browser sessions
- Survives page refreshes

## Data Structure

### Users Array (`localStorage.users`)
Stores all registered users:
```javascript
[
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
  },
  // ... more users
]
```

### Current User (`localStorage.currentUser`)
Stores the currently logged-in user:
```javascript
{
  id: "1699012345678",
  username: "johndoe",
  email: "john@example.com",
  // ... all user data
}
```

### Login Status (`localStorage.isLoggedIn`)
Simple flag to check if user is logged in:
```javascript
"true" or "false"
```

## Utility Functions

Located in `src/utils/localStorage.js`:

### `saveUser(userData)`
Adds a new user to the users array
```javascript
saveUser(newUserObject);
```

### `getUsers()`
Returns all registered users
```javascript
const allUsers = getUsers();
```

### `findUserByEmail(email)`
Finds a user by their email address
```javascript
const user = findUserByEmail('john@example.com');
```

### `authenticateUser(email, password)`
Validates user credentials
```javascript
const user = authenticateUser('john@example.com', 'password123');
if (user) {
  // Login successful
}
```

### `setCurrentUser(user)`
Sets the currently logged-in user
```javascript
setCurrentUser(userObject);
```

### `getCurrentUser()`
Gets the currently logged-in user
```javascript
const currentUser = getCurrentUser();
console.log(currentUser.username);
```

### `isLoggedIn()`
Checks if a user is logged in
```javascript
if (isLoggedIn()) {
  // User is authenticated
}
```

### `logout()`
Logs out the current user
```javascript
logout();
navigate('/login');
```

### `updateUserProfile(userId, updatedData)`
Updates user profile data
```javascript
updateUserProfile(userId, { weight: '75', height: '180' });
```

### `clearAllData()`
Clears all stored data (use with caution)
```javascript
clearAllData();
```

## Usage Examples

### In Components

```javascript
import { getCurrentUser, isLoggedIn, logout } from '../utils/localStorage';

function MyComponent() {
  const currentUser = getCurrentUser();
  
  if (isLoggedIn()) {
    return (
      <div>
        <h1>Welcome, {currentUser.username}!</h1>
        <p>Email: {currentUser.email}</p>
        <p>BMI: {currentUser.bmi}</p>
        <button onClick={() => {
          logout();
          navigate('/login');
        }}>
          Logout
        </button>
      </div>
    );
  }
  
  return <div>Please login</div>;
}
```

### Checking Authentication in Routes

```javascript
import { isLoggedIn } from '../utils/localStorage';

function ProtectedPage() {
  if (!isLoggedIn()) {
    return <Navigate to="/login" />;
  }
  
  return <div>Protected Content</div>;
}
```

## Files Modified/Created

### Created:
- `src/utils/localStorage.js` - Utility functions for localStorage management

### Modified:
- `src/pages/Login/index.jsx` - Added localStorage authentication
- `src/pages/Signup/index.jsx` - Added localStorage user registration

## Validation Rules

### Signup Validation:
- ✅ All fields required in both steps
- ✅ Password minimum 6 characters
- ✅ Email must be unique (no duplicates)
- ✅ Valid email format
- ✅ Valid date of birth

### Login Validation:
- ✅ Email and password required
- ✅ Credentials must match stored user

## Security Notes

⚠️ **Important**: This is a client-side only solution suitable for:
- Development and testing
- Demo applications
- Prototypes
- Learning projects

**Not recommended for production** because:
- Data stored in plain text (passwords not hashed)
- No server-side validation
- Data can be modified via browser DevTools
- No protection against XSS attacks
- Limited to single device (not synced across devices)

### For Production Apps:
- Use a backend server with proper authentication
- Hash passwords (bcrypt, argon2)
- Use JWT tokens or session management
- Implement HTTPS
- Add rate limiting
- Use secure authentication providers (Firebase, Auth0, etc.)

## Testing the Implementation

### Test Signup:
1. Go to `/signup`
2. Enter username, email, password
3. Click "Next"
4. Enter DOB, gender, height, weight
5. Click "Complete Registration"
6. Check browser DevTools > Application > Local Storage
7. Verify `users` array contains your data

### Test Login:
1. Go to `/login`
2. Enter the email and password you used during signup
3. Click "Sign In"
4. Should redirect to `/onboarding`
5. Check DevTools > Local Storage
6. Verify `currentUser` and `isLoggedIn` are set

### View Stored Data:
1. Open browser DevTools (F12)
2. Go to Application tab
3. Expand Local Storage
4. Click on your domain
5. See `users`, `currentUser`, `isLoggedIn`

### Clear Data:
```javascript
// In browser console
localStorage.clear();
// Or
import { clearAllData } from './utils/localStorage';
clearAllData();
```

## Data Persistence

- ✅ Data survives page refresh
- ✅ Data survives browser restart
- ✅ Data persists until manually cleared
- ❌ Data is device-specific (not synced)
- ❌ Data cleared if user clears browser data

## Browser Compatibility

localStorage is supported in:
- ✅ Chrome 4+
- ✅ Firefox 3.5+
- ✅ Safari 4+
- ✅ Edge (all versions)
- ✅ Opera 10.5+
- ✅ iOS Safari 3.2+
- ✅ Android Browser 2.1+

## Storage Limits

- **Maximum size**: ~5-10MB per domain (varies by browser)
- **Current usage**: ~1-2KB per user
- **Estimated capacity**: ~2500-5000 users before hitting limits

## Troubleshooting

### "Email already registered" error
- Email already exists in localStorage
- Use a different email or login with existing credentials

### Login fails with correct credentials
- Check if user was properly saved during signup
- Open DevTools > Application > Local Storage
- Verify `users` array contains the user

### Data lost after closing browser
- This shouldn't happen with localStorage
- Check if browser is in private/incognito mode
- Private mode may clear localStorage on exit

### Can't see stored data
- Open DevTools (F12)
- Go to Application tab (Chrome) or Storage tab (Firefox)
- Look under Local Storage

## Next Steps

To enhance this system, you could add:
1. **Password hashing** (even client-side is better than plain text)
2. **Email validation** (regex pattern)
3. **Remember me** functionality
4. **Password reset** flow
5. **Profile editing** capabilities
6. **Data export/import** features
7. **Session timeout** after inactivity
8. **Multiple device sync** (requires backend)

## Summary

✅ **Implemented**: Complete local storage authentication system
✅ **Signup**: Collects and stores user data
✅ **Login**: Validates credentials and sets session
✅ **Utilities**: Helper functions for easy data management
✅ **Validation**: Form validation on both signup and login
✅ **Persistence**: Data survives browser restarts

The application now has a fully functional local authentication system! 🎉
