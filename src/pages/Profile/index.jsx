import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getCurrentUser, logout } from '../../utils/localStorage';
import { 
  User, 
  Settings,
  Bell,
  Shield,
  HelpCircle,
  LogOut,
  ChevronRight,
  Camera,
  Mail,
  Phone,
  Calendar,
  Ruler,
  Weight,
  Target,
  Award,
  Flame,
  TrendingUp,
  Edit2
} from 'lucide-react';

const Profile = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    // Load user data from localStorage
    const currentUser = getCurrentUser();
    if (currentUser) {
      setUserInfo({
        name: currentUser.username || 'User',
        email: currentUser.email || 'N/A',
        phone: currentUser.phone || 'Not provided',
        age: currentUser.age || 'N/A',
        gender: currentUser.gender || 'N/A',
        height: currentUser.height || 0,
        weight: currentUser.weight || 0,
        targetWeight: currentUser.targetWeight || 70,
        bmi: currentUser.bmi || 0,
        joinDate: currentUser.createdAt ? new Date(currentUser.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'N/A'
      });
    }
  }, []);

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
      navigate('/login');
    }
  };

  if (!userInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  const achievements = [
    { id: 1, title: '7 Day Streak', icon: Flame, color: 'text-orange-400', bgColor: 'bg-orange-500/20' },
    { id: 2, title: '50 Workouts', icon: Award, color: 'text-yellow-400', bgColor: 'bg-yellow-500/20' },
    { id: 3, title: 'Goal Achiever', icon: Target, color: 'text-green-400', bgColor: 'bg-green-500/20' },
    { id: 4, title: 'Early Bird', icon: TrendingUp, color: 'text-blue-400', bgColor: 'bg-blue-500/20' }
  ];

  const stats = [
    { label: 'Workouts', value: '156', icon: Award },
    { label: 'Calories Burned', value: '45.2k', icon: Flame },
    { label: 'Active Days', value: '89', icon: Calendar },
    { label: 'Current Streak', value: '12', icon: TrendingUp }
  ];

  const menuItems = [
    { 
      id: 'settings', 
      label: 'Settings', 
      icon: Settings, 
      color: 'text-gray-400',
      description: 'App preferences and customization'
    },
    { 
      id: 'notifications', 
      label: 'Notifications', 
      icon: Bell, 
      color: 'text-blue-400',
      description: 'Manage your alerts and reminders'
    },
    { 
      id: 'privacy', 
      label: 'Privacy & Security', 
      icon: Shield, 
      color: 'text-green-400',
      description: 'Control your data and privacy'
    },
    { 
      id: 'help', 
      label: 'Help & Support', 
      icon: HelpCircle, 
      color: 'text-purple-400',
      description: 'Get help and contact support'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pb-24">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <User className="w-7 h-7 text-cyan-400" />
              Profile
            </h1>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all"
            >
              <Edit2 className="w-4 h-4 text-white" />
              <span className="text-white font-semibold text-sm">
                {isEditing ? 'Save' : 'Edit'}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20 mb-8 shadow-2xl"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Avatar */}
            <div className="relative">
              <div className="w-32 h-32 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                AJ
              </div>
              <button className="absolute bottom-0 right-0 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/50 hover:bg-white/30 transition-all">
                <Camera className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* User Info */}
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-3xl font-bold text-white mb-2">{userInfo.name}</h2>
              <p className="text-gray-400 mb-4">Member since {userInfo.joinDate}</p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="flex items-center gap-2 text-gray-300">
                  <Mail className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm">{userInfo.email}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <Phone className="w-4 h-4 text-green-400" />
                  <span className="text-sm">{userInfo.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <Calendar className="w-4 h-4 text-purple-400" />
                  <span className="text-sm">{userInfo.age} years old</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20 text-center"
              >
                <Icon className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Body Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20 mb-8"
        >
          <h3 className="text-xl font-bold text-white mb-6">Body Metrics</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Height */}
            <div className="bg-white/5 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <Ruler className="w-5 h-5 text-blue-400" />
                </div>
                <span className="text-gray-400 text-sm">Height</span>
              </div>
              <p className="text-2xl font-bold text-white">{userInfo.height} cm</p>
            </div>

            {/* Current Weight */}
            <div className="bg-white/5 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <Weight className="w-5 h-5 text-green-400" />
                </div>
                <span className="text-gray-400 text-sm">Current Weight</span>
              </div>
              <p className="text-2xl font-bold text-white">{userInfo.weight} kg</p>
            </div>

            {/* Target Weight */}
            <div className="bg-white/5 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-purple-400" />
                </div>
                <span className="text-gray-400 text-sm">Target Weight</span>
              </div>
              <p className="text-2xl font-bold text-white">{userInfo.targetWeight} kg</p>
            </div>

            {/* BMI */}
            <div className="bg-white/5 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-cyan-400" />
                </div>
                <span className="text-gray-400 text-sm">BMI</span>
              </div>
              <p className="text-2xl font-bold text-white">{userInfo.bmi}</p>
              <p className="text-green-400 text-xs mt-1">Healthy</p>
            </div>
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20 mb-8"
        >
          <h3 className="text-xl font-bold text-white mb-6">Achievements</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className={`${achievement.bgColor} backdrop-blur-xl rounded-2xl p-4 border border-white/20 text-center cursor-pointer`}
                >
                  <Icon className={`w-12 h-12 ${achievement.color} mx-auto mb-3`} />
                  <p className="text-white font-semibold text-sm">{achievement.title}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Menu Items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20 mb-8"
        >
          <h3 className="text-xl font-bold text-white mb-6">Account Settings</h3>
          
          <div className="space-y-3">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                  whileHover={{ x: 5 }}
                  className="w-full flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-all group"
                >
                  <div className={`w-12 h-12 ${item.color.replace('text-', 'bg-').replace('-400', '-500/20')} rounded-xl flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-white font-semibold">{item.label}</p>
                    <p className="text-gray-400 text-sm">{item.description}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Logout Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleLogout}
          className="w-full py-4 bg-red-500/20 border border-red-400/30 text-red-400 font-semibold rounded-xl hover:bg-red-500/30 transition-all flex items-center justify-center gap-2"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </motion.button>
      </main>
    </div>
  );
};

export default Profile;
