import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Dumbbell, 
  Play, 
  Check,
  X,
  Clock,
  Flame,
  TrendingUp,
  Target,
  ChevronRight,
  Award,
  Zap
} from 'lucide-react';

const Workouts = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [completedExercises, setCompletedExercises] = useState([]);

  const categories = [
    { id: 'all', label: 'All', icon: '💪', color: 'from-purple-400 to-pink-500' },
    { id: 'push', label: 'Push', icon: '🔥', color: 'from-red-400 to-orange-500' },
    { id: 'pull', label: 'Pull', icon: '⚡', color: 'from-blue-400 to-cyan-500' },
    { id: 'legs', label: 'Legs', icon: '🦵', color: 'from-green-400 to-emerald-500' },
    { id: 'cardio', label: 'Cardio', icon: '❤️', color: 'from-pink-400 to-red-500' },
    { id: 'core', label: 'Core', icon: '⭐', color: 'from-yellow-400 to-orange-500' }
  ];

  const exercises = [
    {
      id: 1,
      name: 'Push-ups',
      category: 'push',
      difficulty: 'Beginner',
      duration: '10 min',
      calories: 85,
      sets: 3,
      reps: 15,
      thumbnail: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400',
      videoUrl: 'https://example.com/pushups',
      instructions: [
        'Start in a plank position with hands shoulder-width apart',
        'Lower your body until chest nearly touches the floor',
        'Push back up to starting position',
        'Keep core engaged throughout the movement'
      ]
    },
    {
      id: 2,
      name: 'Squats',
      category: 'legs',
      difficulty: 'Beginner',
      duration: '12 min',
      calories: 95,
      sets: 4,
      reps: 20,
      thumbnail: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400',
      videoUrl: 'https://example.com/squats',
      instructions: [
        'Stand with feet shoulder-width apart',
        'Lower your body by bending knees and hips',
        'Keep chest up and back straight',
        'Push through heels to return to start'
      ]
    },
    {
      id: 3,
      name: 'Pull-ups',
      category: 'pull',
      difficulty: 'Intermediate',
      duration: '8 min',
      calories: 70,
      sets: 3,
      reps: 10,
      thumbnail: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=400',
      videoUrl: 'https://example.com/pullups',
      instructions: [
        'Hang from bar with palms facing away',
        'Pull yourself up until chin is over bar',
        'Lower yourself with control',
        'Avoid swinging or using momentum'
      ]
    },
    {
      id: 4,
      name: 'Plank',
      category: 'core',
      difficulty: 'Beginner',
      duration: '5 min',
      calories: 45,
      sets: 3,
      reps: '60 sec',
      thumbnail: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400',
      videoUrl: 'https://example.com/plank',
      instructions: [
        'Start in forearm plank position',
        'Keep body in straight line from head to heels',
        'Engage core and hold position',
        'Breathe steadily throughout'
      ]
    },
    {
      id: 5,
      name: 'Jumping Jacks',
      category: 'cardio',
      difficulty: 'Beginner',
      duration: '10 min',
      calories: 100,
      sets: 3,
      reps: 50,
      thumbnail: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400',
      videoUrl: 'https://example.com/jumpingjacks',
      instructions: [
        'Start standing with feet together',
        'Jump while spreading legs and raising arms',
        'Return to starting position',
        'Maintain steady rhythm'
      ]
    },
    {
      id: 6,
      name: 'Lunges',
      category: 'legs',
      difficulty: 'Beginner',
      duration: '10 min',
      calories: 80,
      sets: 3,
      reps: '12 each leg',
      thumbnail: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=400',
      videoUrl: 'https://example.com/lunges',
      instructions: [
        'Step forward with one leg',
        'Lower hips until both knees bent at 90°',
        'Push back to starting position',
        'Alternate legs'
      ]
    }
  ];

  const filteredExercises = selectedCategory === 'all' 
    ? exercises 
    : exercises.filter(ex => ex.category === selectedCategory);

  const toggleComplete = (exerciseId) => {
    setCompletedExercises(prev => 
      prev.includes(exerciseId) 
        ? prev.filter(id => id !== exerciseId)
        : [...prev, exerciseId]
    );
  };

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'Beginner': return 'text-green-400 bg-green-500/20';
      case 'Intermediate': return 'text-yellow-400 bg-yellow-500/20';
      case 'Advanced': return 'text-red-400 bg-red-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  const ExerciseCard = ({ exercise }) => {
    const isCompleted = completedExercises.includes(exercise.id);
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.02, y: -5 }}
        className={`relative bg-white/10 backdrop-blur-xl rounded-2xl overflow-hidden border transition-all cursor-pointer ${
          isCompleted 
            ? 'border-green-400/50 bg-green-500/10' 
            : 'border-white/20 hover:border-cyan-400/50'
        }`}
        onClick={() => setSelectedExercise(exercise)}
      >
        {/* Completed Badge */}
        {isCompleted && (
          <div className="absolute top-2 left-2 z-10 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
            <Check className="w-3 h-3" />
            Completed
          </div>
        )}

        {/* Thumbnail */}
        <div className="relative h-48 overflow-hidden">
          <img 
            src={exercise.thumbnail} 
            alt={exercise.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          
          {/* Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/50"
            >
              <Play className="w-8 h-8 text-white ml-1" fill="white" />
            </motion.div>
          </div>

          {/* Stats Overlay */}
          <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="bg-black/60 backdrop-blur-sm px-2 py-1 rounded-full text-white text-xs flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {exercise.duration}
              </span>
              <span className="bg-black/60 backdrop-blur-sm px-2 py-1 rounded-full text-white text-xs flex items-center gap-1">
                <Flame className="w-3 h-3 text-orange-400" />
                {exercise.calories}
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-white font-bold text-lg">{exercise.name}</h3>
            <span className={`px-2 py-1 rounded-lg text-xs font-semibold ${getDifficultyColor(exercise.difficulty)}`}>
              {exercise.difficulty}
            </span>
          </div>
          
          <div className="flex items-center gap-4 text-sm text-gray-300 mb-3">
            <span>{exercise.sets} sets</span>
            <span>•</span>
            <span>{exercise.reps} reps</span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleComplete(exercise.id);
            }}
            className={`w-full py-2 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
              isCompleted
                ? 'bg-green-500/20 text-green-400 border border-green-400/50'
                : 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white hover:shadow-lg hover:shadow-purple-500/50'
            }`}
          >
            {isCompleted ? (
              <>
                <Check className="w-4 h-4" />
                Completed
              </>
            ) : (
              <>
                <Target className="w-4 h-4" />
                Mark as Done
              </>
            )}
          </button>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pb-24">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-xl border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                <Dumbbell className="w-7 h-7 text-purple-400" />
                Workouts
              </h1>
              <p className="text-gray-400 text-sm">Choose your training program</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-white">{completedExercises.length}</p>
              <p className="text-gray-400 text-xs">Completed Today</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-orange-500/20 to-red-500/20 backdrop-blur-xl rounded-2xl p-4 border border-orange-400/30"
          >
            <Flame className="w-8 h-8 text-orange-400 mb-2" />
            <p className="text-2xl font-bold text-white">450</p>
            <p className="text-gray-300 text-sm">Calories Burned</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-xl rounded-2xl p-4 border border-blue-400/30"
          >
            <Clock className="w-8 h-8 text-blue-400 mb-2" />
            <p className="text-2xl font-bold text-white">45</p>
            <p className="text-gray-300 text-sm">Minutes Today</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-xl rounded-2xl p-4 border border-purple-400/30"
          >
            <Award className="w-8 h-8 text-purple-400 mb-2" />
            <p className="text-2xl font-bold text-white">Level 8</p>
            <p className="text-gray-300 text-sm">Fitness Level</p>
          </motion.div>
        </div>

        {/* Category Filter */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold whitespace-nowrap transition-all ${
                selectedCategory === category.id
                  ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              <span className="text-xl">{category.icon}</span>
              {category.label}
            </button>
          ))}
        </div>

        {/* Exercise Grid */}
        <motion.div
          key={selectedCategory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredExercises.map((exercise) => (
            <ExerciseCard key={exercise.id} exercise={exercise} />
          ))}
        </motion.div>

        {/* Completion Ring */}
        {completedExercises.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed bottom-24 right-8 bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-xl rounded-full p-6 border border-green-400/30 shadow-2xl"
          >
            <div className="relative">
              <svg className="transform -rotate-90" width="80" height="80">
                <circle
                  cx="40"
                  cy="40"
                  r="35"
                  stroke="currentColor"
                  strokeWidth="6"
                  fill="none"
                  className="text-white/10"
                />
                <motion.circle
                  cx="40"
                  cy="40"
                  r="35"
                  stroke="#10b981"
                  strokeWidth="6"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 35}
                  initial={{ strokeDashoffset: 2 * Math.PI * 35 }}
                  animate={{ 
                    strokeDashoffset: 2 * Math.PI * 35 * (1 - completedExercises.length / exercises.length) 
                  }}
                  transition={{ duration: 0.5 }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <Zap className="w-8 h-8 text-green-400" />
              </div>
            </div>
          </motion.div>
        )}
      </main>

      {/* Exercise Detail Modal */}
      <AnimatePresence>
        {selectedExercise && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedExercise(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gradient-to-br from-slate-900 to-purple-900 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/20"
            >
              {/* Video Section */}
              <div className="relative h-80">
                <img 
                  src={selectedExercise.thumbnail} 
                  alt={selectedExercise.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/50"
                  >
                    <Play className="w-10 h-10 text-white ml-1" fill="white" />
                  </motion.button>
                </div>
                <button
                  onClick={() => setSelectedExercise(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/80 transition-all"
                >
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-2">{selectedExercise.name}</h2>
                    <span className={`px-3 py-1 rounded-lg text-sm font-semibold ${getDifficultyColor(selectedExercise.difficulty)}`}>
                      {selectedExercise.difficulty}
                    </span>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-3 mb-6">
                  <div className="bg-white/10 rounded-xl p-3 text-center">
                    <Clock className="w-5 h-5 text-blue-400 mx-auto mb-1" />
                    <p className="text-white font-semibold text-sm">{selectedExercise.duration}</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3 text-center">
                    <Flame className="w-5 h-5 text-orange-400 mx-auto mb-1" />
                    <p className="text-white font-semibold text-sm">{selectedExercise.calories} cal</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3 text-center">
                    <TrendingUp className="w-5 h-5 text-green-400 mx-auto mb-1" />
                    <p className="text-white font-semibold text-sm">{selectedExercise.sets} sets</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3 text-center">
                    <Target className="w-5 h-5 text-purple-400 mx-auto mb-1" />
                    <p className="text-white font-semibold text-sm">{selectedExercise.reps}</p>
                  </div>
                </div>

                {/* Instructions */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-white mb-4">How to Perform</h3>
                  <ol className="space-y-3">
                    {selectedExercise.instructions.map((instruction, i) => (
                      <li key={i} className="flex gap-3 text-gray-300">
                        <span className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                          {i + 1}
                        </span>
                        {instruction}
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      toggleComplete(selectedExercise.id);
                      setSelectedExercise(null);
                    }}
                    className="flex-1 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-purple-500/50 transition-all flex items-center justify-center gap-2"
                  >
                    <Check className="w-5 h-5" />
                    Mark as Complete
                  </button>
                  <button className="px-6 py-3 bg-white/10 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all">
                    <Play className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Workouts;
