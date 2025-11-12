import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Apple, 
  Plus, 
  Search, 
  Filter,
  Clock,
  Flame,
  TrendingUp,
  ChevronRight,
  BookOpen,
  Check,
  X
} from 'lucide-react';

const Nutrition = () => {
  const [selectedMeal, setSelectedMeal] = useState('breakfast');
  const [showRecipeModal, setShowRecipeModal] = useState(false);
  const [selectedFood, setSelectedFood] = useState(null);

  const mealTypes = [
    { id: 'breakfast', label: 'Breakfast', icon: '🌅', color: 'from-yellow-400 to-orange-500' },
    { id: 'lunch', label: 'Lunch', icon: '☀️', color: 'from-orange-400 to-red-500' },
    { id: 'dinner', label: 'Dinner', icon: '🌙', color: 'from-purple-400 to-indigo-500' },
    { id: 'snacks', label: 'Snacks', icon: '🍎', color: 'from-green-400 to-emerald-500' }
  ];

  const foodItems = {
    breakfast: [
      {
        id: 1,
        name: 'Oatmeal with Berries',
        image: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=400',
        calories: 320,
        protein: 12,
        carbs: 54,
        fats: 8,
        time: '10 min',
        hasRecipe: true
      },
      {
        id: 2,
        name: 'Scrambled Eggs & Toast',
        image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400',
        calories: 380,
        protein: 24,
        carbs: 32,
        fats: 16,
        time: '15 min',
        hasRecipe: true
      },
      {
        id: 3,
        name: 'Greek Yogurt Parfait',
        image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400',
        calories: 280,
        protein: 18,
        carbs: 38,
        fats: 6,
        time: '5 min',
        hasRecipe: true
      }
    ],
    lunch: [
      {
        id: 4,
        name: 'Grilled Chicken Salad',
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
        calories: 420,
        protein: 35,
        carbs: 28,
        fats: 18,
        time: '20 min',
        hasRecipe: true
      },
      {
        id: 5,
        name: 'Quinoa Buddha Bowl',
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400',
        calories: 480,
        protein: 22,
        carbs: 62,
        fats: 14,
        time: '25 min',
        hasRecipe: true
      }
    ],
    dinner: [
      {
        id: 6,
        name: 'Salmon with Vegetables',
        image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400',
        calories: 520,
        protein: 42,
        carbs: 35,
        fats: 22,
        time: '30 min',
        hasRecipe: true
      }
    ],
    snacks: [
      {
        id: 7,
        name: 'Protein Smoothie',
        image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400',
        calories: 220,
        protein: 25,
        carbs: 28,
        fats: 4,
        time: '5 min',
        hasRecipe: true
      }
    ]
  };

  const dailyTotals = {
    calories: { current: 1420, goal: 2200 },
    protein: { current: 89, goal: 150 },
    carbs: { current: 156, goal: 250 },
    fats: { current: 48, goal: 70 }
  };

  const MacroBar = ({ label, current, goal, color }) => {
    const percentage = Math.min((current / goal) * 100, 100);
    
    return (
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-gray-300 text-sm">{label}</span>
          <span className="text-white font-semibold text-sm">{current}g / {goal}g</span>
        </div>
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className={`h-full bg-gradient-to-r ${color}`}
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
      </div>
    );
  };

  const FoodCard = ({ food }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="bg-white/10 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/20 hover:border-cyan-400/50 transition-all cursor-pointer"
    >
      <div className="relative h-40 overflow-hidden">
        <img 
          src={food.image} 
          alt={food.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-white text-sm font-semibold flex items-center gap-1">
            <Flame className="w-4 h-4 text-orange-400" />
            {food.calories}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-white font-semibold mb-2">{food.name}</h3>
        <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {food.time}
          </span>
          <span>P: {food.protein}g</span>
          <span>C: {food.carbs}g</span>
          <span>F: {food.fats}g</span>
        </div>
        <div className="flex gap-2">
          <button className="flex-1 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 text-white text-sm font-semibold rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all flex items-center justify-center gap-1">
            <Plus className="w-4 h-4" />
            Add
          </button>
          {food.hasRecipe && (
            <button
              onClick={() => {
                setSelectedFood(food);
                setShowRecipeModal(true);
              }}
              className="px-4 py-2 bg-white/10 border border-white/20 text-white text-sm font-semibold rounded-lg hover:bg-white/20 transition-all"
            >
              <BookOpen className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pb-24">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-xl border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                <Apple className="w-7 h-7 text-green-400" />
                Nutrition
              </h1>
              <p className="text-gray-400 text-sm">Track your meals and macros</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all">
                <Search className="w-5 h-5 text-white" />
              </button>
              <button className="p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all">
                <Filter className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Daily Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/20 mb-8 shadow-2xl"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Today's Summary</h2>
            <div className="text-right">
              <p className="text-3xl font-bold text-white">{dailyTotals.calories.current}</p>
              <p className="text-gray-400 text-sm">of {dailyTotals.calories.goal} cal</p>
            </div>
          </div>

          {/* Calorie Progress Circle */}
          <div className="flex items-center justify-center mb-6">
            <div className="relative">
              <svg className="transform -rotate-90" width="200" height="200">
                <circle
                  cx="100"
                  cy="100"
                  r="80"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="none"
                  className="text-white/10"
                />
                <motion.circle
                  cx="100"
                  cy="100"
                  r="80"
                  stroke="url(#gradient)"
                  strokeWidth="12"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 80}
                  initial={{ strokeDashoffset: 2 * Math.PI * 80 }}
                  animate={{ 
                    strokeDashoffset: 2 * Math.PI * 80 * (1 - dailyTotals.calories.current / dailyTotals.calories.goal) 
                  }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Flame className="w-10 h-10 text-orange-400 mb-2" />
                <p className="text-white text-sm">Remaining</p>
                <p className="text-2xl font-bold text-white">
                  {dailyTotals.calories.goal - dailyTotals.calories.current}
                </p>
                <p className="text-gray-400 text-xs">calories</p>
              </div>
            </div>
          </div>

          {/* Macros */}
          <div className="space-y-4">
            <MacroBar 
              label="Protein" 
              current={dailyTotals.protein.current} 
              goal={dailyTotals.protein.goal}
              color="from-red-400 to-pink-500"
            />
            <MacroBar 
              label="Carbs" 
              current={dailyTotals.carbs.current} 
              goal={dailyTotals.carbs.goal}
              color="from-blue-400 to-cyan-500"
            />
            <MacroBar 
              label="Fats" 
              current={dailyTotals.fats.current} 
              goal={dailyTotals.fats.goal}
              color="from-yellow-400 to-orange-500"
            />
          </div>
        </motion.div>

        {/* Meal Type Selector */}
        <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
          {mealTypes.map((meal) => (
            <button
              key={meal.id}
              onClick={() => setSelectedMeal(meal.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold whitespace-nowrap transition-all ${
                selectedMeal === meal.id
                  ? `bg-gradient-to-r ${meal.color} text-white shadow-lg`
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              <span className="text-xl">{meal.icon}</span>
              {meal.label}
            </button>
          ))}
        </div>

        {/* Food Grid */}
        <motion.div
          key={selectedMeal}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {foodItems[selectedMeal]?.map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </motion.div>

        {/* Add Custom Food Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="w-full mt-8 py-4 bg-white/10 border-2 border-dashed border-white/30 rounded-2xl text-white font-semibold hover:bg-white/20 hover:border-cyan-400/50 transition-all flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Custom Food
        </motion.button>
      </main>

      {/* Recipe Modal */}
      {showRecipeModal && selectedFood && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowRecipeModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-gradient-to-br from-slate-900 to-purple-900 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/20"
          >
            <div className="relative h-64">
              <img 
                src={selectedFood.image} 
                alt={selectedFood.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setShowRecipeModal(false)}
                className="absolute top-4 right-4 w-10 h-10 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/80 transition-all"
              >
                <X className="w-6 h-6 text-white" />
              </button>
            </div>
            <div className="p-6">
              <h2 className="text-3xl font-bold text-white mb-4">{selectedFood.name}</h2>
              
              {/* Nutrition Info */}
              <div className="grid grid-cols-4 gap-4 mb-6">
                <div className="bg-white/10 rounded-xl p-3 text-center">
                  <p className="text-2xl font-bold text-white">{selectedFood.calories}</p>
                  <p className="text-gray-400 text-xs">Calories</p>
                </div>
                <div className="bg-white/10 rounded-xl p-3 text-center">
                  <p className="text-2xl font-bold text-red-400">{selectedFood.protein}g</p>
                  <p className="text-gray-400 text-xs">Protein</p>
                </div>
                <div className="bg-white/10 rounded-xl p-3 text-center">
                  <p className="text-2xl font-bold text-blue-400">{selectedFood.carbs}g</p>
                  <p className="text-gray-400 text-xs">Carbs</p>
                </div>
                <div className="bg-white/10 rounded-xl p-3 text-center">
                  <p className="text-2xl font-bold text-yellow-400">{selectedFood.fats}g</p>
                  <p className="text-gray-400 text-xs">Fats</p>
                </div>
              </div>

              {/* Ingredients */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-3">Ingredients</h3>
                <ul className="space-y-2">
                  {['2 cups rolled oats', '1 cup mixed berries', '1 tbsp honey', '1/2 cup almond milk'].map((ingredient, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-300">
                      <Check className="w-4 h-4 text-green-400" />
                      {ingredient}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Instructions */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-3">Instructions</h3>
                <ol className="space-y-3">
                  {[
                    'Combine oats and milk in a bowl',
                    'Microwave for 2-3 minutes',
                    'Top with berries and honey',
                    'Enjoy your healthy breakfast!'
                  ].map((step, i) => (
                    <li key={i} className="flex gap-3 text-gray-300">
                      <span className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              <button className="w-full py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-purple-500/50 transition-all">
                Add to Meal Plan
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default Nutrition;
