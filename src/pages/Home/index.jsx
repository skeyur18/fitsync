import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Home as HomeIcon, 
  Apple, 
  Dumbbell, 
  TrendingUp, 
  Target, 
  User,
  Flame,
  Footprints,
  Moon,
  Droplets,
  ChevronRight,
  Award,
  Calendar,
  Bell
} from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('home');

  // Mock data
  const activityData = {
    calories: { current: 1850, goal: 2200, percentage: 84 },
    steps: { current: 8234, goal: 10000, percentage: 82 },
    water: { current: 6, goal: 8, percentage: 75 },
    sleep: { current: 7.2, goal: 8, percentage: 90 }
  };

  const quickStats = [
    { label: 'Streak', value: '12 days', icon: Flame, color: 'text-orange-400' },
    { label: 'Weight', value: '72.5 kg', icon: TrendingUp, color: 'text-green-400' },
    { label: 'BMI', value: '22.4', icon: Target, color: 'text-blue-400' },
    { label: 'Workouts', value: '5 this week', icon: Award, color: 'text-purple-400' }
  ];

  const recentActivities = [
    { title: 'Morning Run', time: '30 min', calories: '285 cal', icon: Footprints },
    { title: 'Lunch - Grilled Chicken', time: '1:30 PM', calories: '450 cal', icon: Apple },
    { title: 'Upper Body Workout', time: '45 min', calories: '320 cal', icon: Dumbbell }
  ];

  const ActivityRing = ({ data, color, icon: Icon, label }) => {
    const circumference = 2 * Math.PI * 45;
    const strokeDashoffset = circumference - (data.percentage / 100) * circumference;

    return (
      <div className="relative">
        <svg className="transform -rotate-90" width="120" height="120">
          {/* Background circle */}
          <circle
            cx="60"
            cy="60"
            r="45"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            className="text-white/10"
          />
          {/* Progress circle */}
          <motion.circle
            cx="60"
            cy="60"
            r="45"
            stroke={color}
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <Icon className="w-6 h-6 text-white mb-1" />
          <span className="text-white font-bold text-sm">{data.percentage}%</span>
        </div>
        <p className="text-center text-gray-300 text-xs mt-2">{label}</p>
        <p className="text-center text-white text-sm font-semibold">
          {data.current}/{data.goal}
        </p>
      </div>
    );
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: HomeIcon, path: '/home' },
    { id: 'nutrition', label: 'Nutrition', icon: Apple, path: '/nutrition' },
    { id: 'workouts', label: 'Workouts', icon: Dumbbell, path: '/workouts' },
    { id: 'progress', label: 'Progress', icon: TrendingUp, path: '/progress' },
    { id: 'profile', label: 'Profile', icon: User, path: '/profile' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-xl border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">FitSync</h1>
              <p className="text-gray-400 text-sm">
                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-2 hover:bg-white/10 rounded-full transition-colors">
                <Bell className="w-6 h-6 text-white" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <Calendar className="w-6 h-6 text-white" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 pb-24">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-bold text-white mb-2">Welcome Back, Alex!</h2>
          <p className="text-gray-300">You're doing great! Keep up the momentum 🔥</p>
        </motion.div>

        {/* Activity Rings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20 mb-8 shadow-2xl"
        >
          <h3 className="text-xl font-bold text-white mb-6">Today's Activity</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <ActivityRing 
              data={activityData.calories} 
              color="#10b981" 
              icon={Flame}
              label="Calories"
            />
            <ActivityRing 
              data={activityData.steps} 
              color="#3b82f6" 
              icon={Footprints}
              label="Steps"
            />
            <ActivityRing 
              data={activityData.water} 
              color="#06b6d4" 
              icon={Droplets}
              label="Water (glasses)"
            />
            <ActivityRing 
              data={activityData.sleep} 
              color="#8b5cf6" 
              icon={Moon}
              label="Sleep (hours)"
            />
          </div>
        </motion.div>

        {/* Quick Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {quickStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20 hover:bg-white/15 transition-all cursor-pointer"
              >
                <Icon className={`w-8 h-8 ${stat.color} mb-2`} />
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Recent Activities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20 mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white">Recent Activities</h3>
            <button className="text-cyan-400 hover:text-cyan-300 text-sm font-semibold flex items-center gap-1">
              View All
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all cursor-pointer"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-xl flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-semibold">{activity.title}</h4>
                    <p className="text-gray-400 text-sm">{activity.time}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-cyan-400 font-semibold">{activity.calories}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-2 gap-4"
        >
          <button
            onClick={() => navigate('/nutrition')}
            className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-400/30 rounded-2xl p-6 hover:scale-105 transition-transform"
          >
            <Apple className="w-8 h-8 text-green-400 mb-2" />
            <h4 className="text-white font-semibold">Log Meal</h4>
            <p className="text-gray-400 text-sm">Track your nutrition</p>
          </button>
          <button
            onClick={() => navigate('/workouts')}
            className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-400/30 rounded-2xl p-6 hover:scale-105 transition-transform"
          >
            <Dumbbell className="w-8 h-8 text-purple-400 mb-2" />
            <h4 className="text-white font-semibold">Start Workout</h4>
            <p className="text-gray-400 text-sm">Begin training</p>
          </button>
        </motion.div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-black/40 backdrop-blur-2xl border-t border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-around py-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    navigate(item.path);
                  }}
                  className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all ${
                    isActive 
                      ? 'bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-400/30' 
                      : 'hover:bg-white/5'
                  }`}
                >
                  <Icon className={`w-6 h-6 ${isActive ? 'text-cyan-400' : 'text-gray-400'}`} />
                  <span className={`text-xs font-medium ${isActive ? 'text-white' : 'text-gray-400'}`}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Home;
