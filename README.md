# 🏋️ FitSync - Your Personal Fitness Companion

A modern, feature-rich fitness tracking application built with React. FitSync combines nutrition tracking, workout management, and progress analytics in a beautiful, intuitive interface inspired by MyFitnessPal and Apple Fitness.

## ✨ Features

### 🔐 Authentication & Onboarding
- **Modern Login/Signup** - Glassmorphism design with animated backgrounds
- **Smart Onboarding** - Multi-step registration with BMI calculation
- **Goal Setting** - Personalized fitness goals (Gain/Lose/Maintain/Health)
- **Social Login** - Google, Apple, and Facebook integration ready

### 🏠 Dashboard
- **Activity Rings** - Apple Fitness-style circular progress indicators
- **Real-time Stats** - Calories, steps, water intake, and sleep tracking
- **Quick Actions** - Fast access to log meals and start workouts
- **Recent Activities** - Timeline of your fitness journey

### 🍎 Nutrition Tracking
- **Meal Planning** - Categorized by Breakfast, Lunch, Dinner, Snacks
- **Food Database** - Pre-loaded with nutritious meal options
- **Macro Tracking** - Protein, carbs, and fats visualization
- **Recipe Integration** - Detailed recipes with ingredients and instructions
- **Calorie Counter** - Real-time daily calorie tracking with progress rings

### 💪 Workout Management
- **Exercise Library** - Categorized workouts (Push, Pull, Legs, Cardio, Core)
- **Video Previews** - Visual guides for each exercise
- **Progress Tracking** - Mark exercises as complete
- **Detailed Instructions** - Step-by-step exercise guidance
- **Difficulty Levels** - Beginner, Intermediate, Advanced classifications

### 📊 Progress Analytics
- **Weight Tracking** - Beautiful line charts showing weight trends
- **Multiple Metrics** - Water, sleep, steps, and activity time
- **Time Ranges** - View progress by week, month, or year
- **Motivational Insights** - AI-powered progress summaries
- **Export & Share** - Download reports and share achievements

### 👤 Profile & Settings
- **User Profile** - Complete profile management
- **Body Metrics** - Height, weight, BMI, and target tracking
- **Achievements** - Gamified badges and milestones
- **Account Settings** - Notifications, privacy, and preferences

## 🎨 Design Highlights

- **Glassmorphism UI** - Modern frosted glass effects
- **Gradient Animations** - Smooth, eye-catching color transitions
- **Dark Theme** - Beautiful purple-to-slate gradient backgrounds
- **Responsive Design** - Optimized for mobile, tablet, and desktop
- **Micro-interactions** - Framer Motion animations throughout
- **Activity Rings** - Custom SVG-based circular progress indicators

## 🚀 Tech Stack

- **React 18** - Latest React with hooks and concurrent features
- **Vite** - Lightning-fast build tool and HMR
- **Framer Motion** - Smooth animations and transitions
- **Recharts** - Beautiful, responsive charts
- **TailwindCSS** - Utility-first styling with custom configuration
- **React Router v6** - Modern routing solution
- **Lucide React** - Beautiful, consistent icons

## 📋 Prerequisites

- Node.js (v14.x or higher)
- npm or yarn

## 🛠️ Installation

1. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```
   
2. Start the development server:
   ```bash
   npm start
   # or
   yarn start
   ```

## 📁 Project Structure

```
fitsync/
├── public/             # Static assets
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Page components
│   │   ├── Login/      # Login page
│   │   ├── Signup/     # Registration page
│   │   ├── GoalSetting/# Onboarding & goal selection
│   │   ├── Home/       # Main dashboard with activity rings
│   │   ├── Nutrition/  # Meal tracking & recipes
│   │   ├── Workouts/   # Exercise library
│   │   ├── Progress/   # Analytics & charts
│   │   └── Profile/    # User profile & settings
│   ├── styles/         # Global styles
│   ├── App.jsx         # Main application component
│   ├── Routes.jsx      # Application routes
│   └── index.jsx       # Application entry point
├── index.html          # HTML template
├── package.json        # Dependencies and scripts
├── tailwind.config.js  # Tailwind configuration
└── vite.config.mjs     # Vite configuration
```

## 🎯 Key Pages

### Authentication Flow
1. **Login** (`/login`) - User authentication with social login options
2. **Signup** (`/signup`) - Two-step registration with BMI calculation
3. **Goal Setting** (`/goal-setting`) - Personalized fitness goal selection

### Main Application
1. **Home** (`/home`) - Dashboard with activity rings and quick stats
2. **Nutrition** (`/nutrition`) - Meal tracking with macro visualization
3. **Workouts** (`/workouts`) - Exercise library with video previews
4. **Progress** (`/progress`) - Charts and analytics
5. **Profile** (`/profile`) - User settings and achievements

## 🎨 Design System

### Color Palette
- **Primary**: Cyan (#06b6d4) to Purple (#8b5cf6) gradients
- **Background**: Dark slate to purple gradients
- **Accents**: Green, Orange, Pink for different metrics
- **Glass Effects**: Backdrop blur with white/10 opacity

### Typography
- **Headings**: Bold, white text with gradient accents
- **Body**: Gray-300 for secondary text
- **Interactive**: Cyan-400 for links and CTAs

### Components
- **Cards**: Glassmorphism with backdrop-blur-xl
- **Buttons**: Gradient backgrounds with hover effects
- **Charts**: Recharts with custom tooltips
- **Rings**: Custom SVG circular progress indicators


## 📦 Deployment

Build the application for production:

```bash
npm run build
```

## 🚀 Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`
4. Open `http://localhost:5173` in your browser
5. Start with the login page and explore the app!

## 📱 Screenshots

The app features:
- Animated login/signup with glassmorphism effects
- Activity rings showing daily progress
- Beautiful nutrition dashboard with meal categories
- Interactive workout library with exercise details
- Comprehensive progress tracking with charts
- Complete user profile with achievements

## 🔮 Future Enhancements

- [ ] Backend API integration
- [ ] Real-time data synchronization
- [ ] Wearable device integration (Apple Watch, Fitbit)
- [ ] Social features (friends, challenges)
- [ ] AI-powered meal recommendations
- [ ] Custom workout plan builder
- [ ] Push notifications
- [ ] Offline mode with local storage
- [ ] Multi-language support

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## 📄 License

This project is open source and available under the MIT License.

---

Built with ❤️ using React, Vite, and TailwindCSS
