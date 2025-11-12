import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Activity, Heart, Target, ArrowRight, Award } from 'lucide-react';

const GoalSetting = () => {
  const navigate = useNavigate();
  const [selectedGoal, setSelectedGoal] = useState('');
  const [targetWeight, setTargetWeight] = useState('');
  const [weeklyGoal, setWeeklyGoal] = useState('0.5');

  const goals = [
    {
      id: 'gain',
      title: 'Gain Weight',
      description: 'Build muscle and increase body mass',
      icon: TrendingUp,
      color: 'from-green-400 to-emerald-500',
      bgColor: 'bg-green-500/20',
      borderColor: 'border-green-400/50'
    },
    {
      id: 'lose',
      title: 'Lose Weight',
      description: 'Burn fat and achieve your ideal weight',
      icon: TrendingDown,
      color: 'from-red-400 to-pink-500',
      bgColor: 'bg-red-500/20',
      borderColor: 'border-red-400/50'
    },
    {
      id: 'maintain',
      title: 'Maintain Weight',
      description: 'Keep your current weight and stay fit',
      icon: Activity,
      color: 'from-blue-400 to-cyan-500',
      bgColor: 'bg-blue-500/20',
      borderColor: 'border-blue-400/50'
    },
    {
      id: 'health',
      title: 'Manage Health',
      description: 'Focus on overall wellness and vitality',
      icon: Heart,
      color: 'from-purple-400 to-pink-500',
      bgColor: 'bg-purple-500/20',
      borderColor: 'border-purple-400/50'
    }
  ];

  const handleContinue = () => {
    if (selectedGoal && targetWeight) {
      // Show success animation
      navigate('/home');
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 100, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -100, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Welcome Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-full mb-6 shadow-lg shadow-purple-500/50"
            >
              <Target className="w-10 h-10 text-white" />
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Welcome! Let's Set Your Goal
            </h1>
            <p className="text-xl text-gray-300">
              Choose your primary fitness objective to get personalized recommendations
            </p>
          </motion.div>

          {/* Goal Selection Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
          >
            {goals.map((goal, index) => {
              const Icon = goal.icon;
              const isSelected = selectedGoal === goal.id;
              
              return (
                <motion.button
                  key={goal.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedGoal(goal.id)}
                  className={`relative p-6 rounded-2xl backdrop-blur-xl transition-all ${
                    isSelected
                      ? `bg-white/20 border-2 ${goal.borderColor} shadow-2xl`
                      : 'bg-white/10 border-2 border-white/10 hover:bg-white/15'
                  }`}
                >
                  {/* Selection Indicator */}
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-4 right-4 w-8 h-8 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-full flex items-center justify-center"
                    >
                      <Award className="w-5 h-5 text-white" />
                    </motion.div>
                  )}

                  <div className="flex items-start gap-4">
                    <div className={`p-4 rounded-xl ${goal.bgColor} border ${goal.borderColor}`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1 text-left">
                      <h3 className="text-xl font-bold text-white mb-2">{goal.title}</h3>
                      <p className="text-gray-300 text-sm">{goal.description}</p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Target Settings */}
          {selectedGoal && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="backdrop-blur-xl bg-white/10 rounded-2xl p-8 border border-white/20 mb-8"
            >
              <h2 className="text-2xl font-bold text-white mb-6">Set Your Target</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Target Weight */}
                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">
                    Target Weight (kg)
                  </label>
                  <input
                    type="number"
                    value={targetWeight}
                    onChange={(e) => setTargetWeight(e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                    placeholder="Enter your target weight"
                  />
                </div>

                {/* Weekly Goal */}
                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">
                    Weekly Goal (kg/week)
                  </label>
                  <select
                    value={weeklyGoal}
                    onChange={(e) => setWeeklyGoal(e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  >
                    <option value="0.25">0.25 kg/week (Slow)</option>
                    <option value="0.5">0.5 kg/week (Moderate)</option>
                    <option value="0.75">0.75 kg/week (Fast)</option>
                    <option value="1">1 kg/week (Aggressive)</option>
                  </select>
                </div>
              </div>

              {/* Motivational Quote */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-6 p-4 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-400/30 rounded-xl"
              >
                <p className="text-cyan-300 text-center italic">
                  "The journey of a thousand miles begins with a single step"
                </p>
              </motion.div>
            </motion.div>
          )}

          {/* Continue Button */}
          {selectedGoal && targetWeight && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleContinue}
              className="w-full py-4 bg-gradient-to-r from-cyan-500 to-purple-500 text-white text-lg font-semibold rounded-xl shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70 transition-all flex items-center justify-center gap-2"
            >
              Continue to Dashboard
              <ArrowRight className="w-6 h-6" />
            </motion.button>
          )}

          {/* Skip Option */}
          <div className="text-center mt-6">
            <button
              onClick={() => navigate('/home')}
              className="text-gray-400 hover:text-white transition-colors text-sm"
            >
              Skip for now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoalSetting;
