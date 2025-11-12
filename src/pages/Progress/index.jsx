import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Calendar,
  Weight,
  Droplets,
  Moon,
  Footprints,
  Plus,
  Share2,
  Download,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

const Progress = () => {
  const [timeRange, setTimeRange] = useState('week');
  const [showAddModal, setShowAddModal] = useState(false);

  // Mock data
  const weightData = [
    { date: 'Mon', weight: 75.2 },
    { date: 'Tue', weight: 75.0 },
    { date: 'Wed', weight: 74.8 },
    { date: 'Thu', weight: 74.7 },
    { date: 'Fri', weight: 74.5 },
    { date: 'Sat', weight: 74.3 },
    { date: 'Sun', weight: 74.2 }
  ];

  const waterData = [
    { date: 'Mon', glasses: 6 },
    { date: 'Tue', glasses: 8 },
    { date: 'Wed', glasses: 7 },
    { date: 'Thu', glasses: 9 },
    { date: 'Fri', glasses: 8 },
    { date: 'Sat', glasses: 7 },
    { date: 'Sun', glasses: 8 }
  ];

  const sleepData = [
    { date: 'Mon', hours: 7.5 },
    { date: 'Tue', hours: 6.8 },
    { date: 'Wed', hours: 7.2 },
    { date: 'Thu', hours: 8.0 },
    { date: 'Fri', hours: 7.8 },
    { date: 'Sat', hours: 8.5 },
    { date: 'Sun', hours: 7.9 }
  ];

  const stepsData = [
    { date: 'Mon', steps: 8234 },
    { date: 'Tue', steps: 9456 },
    { date: 'Wed', steps: 7823 },
    { date: 'Thu', steps: 10234 },
    { date: 'Fri', steps: 8956 },
    { date: 'Sat', steps: 11234 },
    { date: 'Sun', steps: 9823 }
  ];

  const activityData = [
    { date: 'Mon', minutes: 45 },
    { date: 'Tue', minutes: 60 },
    { date: 'Wed', minutes: 30 },
    { date: 'Thu', minutes: 50 },
    { date: 'Fri', minutes: 40 },
    { date: 'Sat', minutes: 70 },
    { date: 'Sun', minutes: 55 }
  ];

  const stats = [
    { 
      label: 'Weight Lost', 
      value: '1.0 kg', 
      change: '-1.3%',
      icon: Weight,
      color: 'text-green-400',
      bgColor: 'from-green-500/20 to-emerald-500/20',
      borderColor: 'border-green-400/30'
    },
    { 
      label: 'Avg Water', 
      value: '7.6 glasses', 
      change: '+12%',
      icon: Droplets,
      color: 'text-cyan-400',
      bgColor: 'from-cyan-500/20 to-blue-500/20',
      borderColor: 'border-cyan-400/30'
    },
    { 
      label: 'Avg Sleep', 
      value: '7.7 hrs', 
      change: '+5%',
      icon: Moon,
      color: 'text-purple-400',
      bgColor: 'from-purple-500/20 to-pink-500/20',
      borderColor: 'border-purple-400/30'
    },
    { 
      label: 'Avg Steps', 
      value: '9,394', 
      change: '+8%',
      icon: Footprints,
      color: 'text-orange-400',
      bgColor: 'from-orange-500/20 to-red-500/20',
      borderColor: 'border-orange-400/30'
    }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900/90 backdrop-blur-xl border border-white/20 rounded-xl p-3 shadow-xl">
          <p className="text-white font-semibold mb-1">{label}</p>
          <p className="text-cyan-400 text-sm">
            {payload[0].name}: {payload[0].value}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pb-24">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-xl border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-7 h-7 text-green-400" />
                Progress
              </h1>
              <p className="text-gray-400 text-sm">Track your fitness journey</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all">
                <Share2 className="w-5 h-5 text-white" />
              </button>
              <button className="p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all">
                <Download className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Time Range Selector */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex gap-2">
            {['week', 'month', 'year'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-6 py-2 rounded-xl font-semibold capitalize transition-all ${
                  timeRange === range
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all">
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>
            <span className="text-white font-semibold px-4">This Week</span>
            <button className="p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all">
              <ChevronRight className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-gradient-to-br ${stat.bgColor} backdrop-blur-xl rounded-2xl p-4 border ${stat.borderColor}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                  <span className={`px-2 py-1 rounded-lg text-xs font-semibold ${stat.color} bg-white/10`}>
                    {stat.change}
                  </span>
                </div>
                <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-gray-300 text-sm">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Weight Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20 mb-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-white mb-1">Weight Progress</h2>
              <p className="text-gray-400 text-sm">Your weight trend over time</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-white">74.2 kg</p>
              <p className="text-green-400 text-sm">-1.0 kg this week</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={weightData}>
              <defs>
                <linearGradient id="weightGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
              <XAxis dataKey="date" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" domain={['dataMin - 1', 'dataMax + 1']} />
              <Tooltip content={<CustomTooltip />} />
              <Area 
                type="monotone" 
                dataKey="weight" 
                stroke="#06b6d4" 
                strokeWidth={3}
                fill="url(#weightGradient)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Water Intake */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                <Droplets className="w-6 h-6 text-cyan-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Water Intake</h3>
                <p className="text-gray-400 text-sm">Daily hydration tracking</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={waterData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                <XAxis dataKey="date" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="glasses" fill="#06b6d4" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Sleep Quality */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                <Moon className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Sleep Quality</h3>
                <p className="text-gray-400 text-sm">Hours of sleep per night</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={sleepData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                <XAxis dataKey="date" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" domain={[0, 10]} />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="hours" 
                  stroke="#8b5cf6" 
                  strokeWidth={3}
                  dot={{ fill: '#8b5cf6', r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center">
                <Footprints className="w-6 h-6 text-orange-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Daily Steps</h3>
                <p className="text-gray-400 text-sm">Step count tracking</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={stepsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                <XAxis dataKey="date" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="steps" fill="#f97316" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Activity Time */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Activity Time</h3>
                <p className="text-gray-400 text-sm">Minutes of exercise</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={activityData}>
                <defs>
                  <linearGradient id="activityGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                <XAxis dataKey="date" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="minutes" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  fill="url(#activityGradient)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Motivational Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-cyan-500/20 to-purple-500/20 backdrop-blur-xl rounded-3xl p-6 border border-cyan-400/30"
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-full flex items-center justify-center">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-1">Great Progress!</h3>
              <p className="text-gray-300">
                You've improved by <span className="text-cyan-400 font-semibold">2%</span> this week. 
                Keep up the amazing work! 🎉
              </p>
            </div>
          </div>
        </motion.div>

        {/* Add Entry Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAddModal(true)}
          className="fixed bottom-24 right-8 w-16 h-16 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-full shadow-2xl shadow-purple-500/50 flex items-center justify-center hover:shadow-purple-500/70 transition-all z-40"
        >
          <Plus className="w-8 h-8 text-white" />
        </motion.button>
      </main>
    </div>
  );
};

export default Progress;
