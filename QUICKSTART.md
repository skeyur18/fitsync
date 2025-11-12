# 🚀 FitSync Quick Start Guide

## Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The app will open at `http://localhost:5173` (or another port if 5173 is busy)

---

## 🎯 User Journey

### First Time User Flow

1. **Landing Page** → Redirects to `/login`

2. **Login Page** (`/login`)
   - Click "Sign up now" at the bottom

3. **Signup Page** (`/signup`)
   - **Step 1**: Enter username, email, password
   - Click "Next"
   - **Step 2**: Enter DOB, gender, height, weight
   - See auto-calculated age and BMI
   - Click "Complete Registration"

4. **Goal Setting** (`/goal-setting`)
   - Choose your fitness goal (Gain/Lose/Maintain/Health)
   - Set target weight
   - Select weekly goal
   - Click "Continue to Dashboard"

5. **Home Dashboard** (`/home`)
   - View activity rings
   - See quick stats
   - Check recent activities
   - Use bottom navigation to explore

---

## 📱 Navigation Guide

### Bottom Navigation Bar (Always Visible)

```
🏠 Home → /home
🍎 Nutrition → /nutrition
💪 Workouts → /workouts
📊 Progress → /progress
👤 Profile → /profile
```

---

## 🎨 Page-by-Page Guide

### Home Dashboard
**What you can do:**
- View daily activity progress (calories, steps, water, sleep)
- Check your current streak
- See recent activities
- Quick access to log meals or start workouts

**Key Features:**
- Activity rings update in real-time
- Stats cards show weekly progress
- Quick action buttons for common tasks

---

### Nutrition Page
**What you can do:**
- Track daily calorie intake
- View macro breakdown (protein, carbs, fats)
- Browse meals by category (Breakfast, Lunch, Dinner, Snacks)
- View recipes with ingredients and instructions
- Add foods to your meal plan

**How to use:**
1. Select meal type (Breakfast/Lunch/Dinner/Snacks)
2. Browse available food options
3. Click "Add" to add to your meal plan
4. Click recipe icon to view full recipe
5. Track your daily progress in the summary card

---

### Workouts Page
**What you can do:**
- Browse exercises by category
- View exercise details and instructions
- Watch video previews
- Mark exercises as complete
- Track workout progress

**How to use:**
1. Select category (All/Push/Pull/Legs/Cardio/Core)
2. Click on an exercise card
3. Read instructions and watch video
4. Click "Mark as Complete" when done
5. See completion ring update

**Exercise Categories:**
- **Push**: Push-ups, bench press, shoulder press
- **Pull**: Pull-ups, rows, lat pulldowns
- **Legs**: Squats, lunges, leg press
- **Cardio**: Running, jumping jacks, burpees
- **Core**: Planks, crunches, leg raises

---

### Progress Page
**What you can do:**
- View weight trends over time
- Track water intake daily
- Monitor sleep quality
- Check daily steps
- See activity time
- Switch between week/month/year views

**Charts Available:**
- Weight Progress (area chart)
- Water Intake (bar chart)
- Sleep Quality (line chart)
- Daily Steps (bar chart)
- Activity Time (area chart)

**How to use:**
1. Select time range (Week/Month/Year)
2. View charts and stats
3. Click "+" button to add manual entry
4. Share or download reports

---

### Profile Page
**What you can do:**
- View and edit profile information
- Check body metrics (height, weight, BMI)
- See achievements and badges
- Access settings
- Manage notifications
- View privacy settings
- Get help and support
- Logout

**Sections:**
- Profile header with avatar
- Stats overview (workouts, calories, active days, streak)
- Body metrics (height, weight, target, BMI)
- Achievements (badges and milestones)
- Account settings menu
- Logout button

---

## 🎯 Key Features to Try

### 1. Activity Rings
- Located on home page
- Shows 4 metrics: Calories, Steps, Water, Sleep
- Animated circular progress
- Real-time updates

### 2. Meal Tracking
- Go to Nutrition page
- Select meal type
- Click on a food item
- View recipe details
- Add to meal plan

### 3. Workout Completion
- Go to Workouts page
- Select a category
- Click on exercise
- Read instructions
- Mark as complete

### 4. Progress Charts
- Go to Progress page
- View different metrics
- Switch time ranges
- See motivational summary

### 5. Profile Management
- Go to Profile page
- View your stats
- Check achievements
- Access settings

---

## 🎨 Design Elements

### Glassmorphism Cards
- Frosted glass effect
- Subtle transparency
- Backdrop blur
- Soft shadows

### Gradient Backgrounds
- Animated color blobs
- Smooth transitions
- Purple/cyan theme
- Dark mode optimized

### Activity Rings
- Custom SVG circles
- Animated strokes
- Percentage display
- Color-coded metrics

### Interactive Elements
- Hover effects (scale, lift)
- Click animations (scale down)
- Smooth transitions
- Loading states

---

## 🔧 Customization

### Change Theme Colors
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#06b6d4', // Cyan
      secondary: '#8b5cf6', // Purple
      // Add your colors
    }
  }
}
```

### Add New Food Items
Edit `src/pages/Nutrition/index.jsx`:
```javascript
const foodItems = {
  breakfast: [
    {
      id: 1,
      name: 'Your Food Name',
      calories: 300,
      protein: 20,
      carbs: 40,
      fats: 10,
      // ... more properties
    }
  ]
}
```

### Add New Exercises
Edit `src/pages/Workouts/index.jsx`:
```javascript
const exercises = [
  {
    id: 1,
    name: 'Your Exercise',
    category: 'push',
    difficulty: 'Beginner',
    // ... more properties
  }
]
```

---

## 📊 Mock Data

The app currently uses mock data for demonstration. All data is stored in component state.

**Current Mock Data:**
- User profile information
- Activity metrics (calories, steps, water, sleep)
- Food database (20+ items)
- Exercise library (10+ exercises)
- Progress charts (7 days of data)
- Achievements and badges

**To connect real data:**
1. Set up backend API
2. Replace mock data with API calls
3. Add authentication tokens
4. Implement data persistence

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
npx kill-port 5173

# Or use different port
npm run dev -- --port 3000
```

### Module Not Found
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

### Build Errors
```bash
# Clear cache and rebuild
npm run build -- --force
```

---

## 📝 Development Tips

### Hot Module Replacement (HMR)
- Changes auto-reload in browser
- State is preserved during updates
- Fast development cycle

### Component Structure
```
Page Component
  ├── Header
  ├── Main Content
  │   ├── Stats Cards
  │   ├── Data Visualization
  │   └── Action Buttons
  └── Navigation
```

### Best Practices
- Keep components small and focused
- Use meaningful variable names
- Add comments for complex logic
- Follow existing code style
- Test on mobile devices

---

## 🚀 Next Steps

1. **Explore all pages** - Click through every section
2. **Try interactions** - Hover, click, scroll
3. **Test responsive** - Resize browser window
4. **Check animations** - Watch smooth transitions
5. **Review code** - Learn from implementation

---

## 📚 Resources

- **React Docs**: https://react.dev
- **Vite Docs**: https://vitejs.dev
- **Tailwind CSS**: https://tailwindcss.com
- **Framer Motion**: https://www.framer.com/motion
- **Recharts**: https://recharts.org
- **Lucide Icons**: https://lucide.dev

---

## 💡 Pro Tips

1. **Use browser DevTools** to inspect elements
2. **Check console** for any errors
3. **Test on mobile** using responsive mode
4. **Experiment with colors** in Tailwind classes
5. **Add your own features** and customize!

---

## 🎉 You're Ready!

Start exploring FitSync and enjoy the modern fitness tracking experience!

**Happy Coding! 💪**
