import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { mockMenu } from '../data/mockMenu';
import { Calendar, Clock, Utensils, Zap } from 'lucide-react';

const MenuDisplay = () => {
  const [activeMeal, setActiveMeal] = useState('breakfast');
  const [selectedDay, setSelectedDay] = useState('monday');

  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const meals = [
    { key: 'breakfast', name: 'Breakfast', time: '7:00 AM - 9:00 AM', icon: '🌅' },
    { key: 'lunch', name: 'Lunch', time: '12:00 PM - 2:00 PM', icon: '☀️' },
    { key: 'dinner', name: 'Dinner', time: '7:00 PM - 9:00 PM', icon: '🌙' }
  ];

  const currentMenu = mockMenu[activeMeal][selectedDay];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar userRole="student" />
      
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Weekly Menu</h1>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Clock className="h-4 w-4" />
              <span>Updated 2 hours ago</span>
            </div>
          </div>

          {/* Meal Tabs */}
          <div className="bg-white shadow rounded-lg mb-6">
            <div className="border-b border-gray-200">
              <nav className="-mb-px flex space-x-8 px-6" aria-label="Tabs">
                {meals.map((meal) => (
                  <button
                    key={meal.key}
                    onClick={() => setActiveMeal(meal.key)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm ${
                      activeMeal === meal.key
                        ? 'border-primary-500 text-primary-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">{meal.icon}</span>
                      <div>
                        <div>{meal.name}</div>
                        <div className="text-xs text-gray-400">{meal.time}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Day Selector */}
            <div className="lg:col-span-1">
              <div className="bg-white shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Select Day</h3>
                  <div className="space-y-2">
                    {days.map((day, index) => (
                      <button
                        key={day}
                        onClick={() => setSelectedDay(day)}
                        className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                          selectedDay === day
                            ? 'bg-primary-100 text-primary-700'
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        {dayNames[index]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Menu Items */}
            <div className="lg:col-span-3">
              <div className="bg-white shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold text-gray-900">
                      {dayNames[days.indexOf(selectedDay)]} {meals.find(m => m.key === activeMeal)?.name}
                    </h3>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <Utensils className="h-4 w-4" />
                      <span>{currentMenu.items.length} items</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentMenu.items.map((item, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="text-lg font-medium text-gray-900">{item.name}</h4>
                          <div className="flex items-center space-x-1 text-sm text-gray-500">
                            <Zap className="h-4 w-4" />
                            <span>{item.calories} cal</span>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-500">Protein:</span>
                            <span className="ml-2 font-medium text-gray-900">{item.protein}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">Carbs:</span>
                            <span className="ml-2 font-medium text-gray-900">{item.carbs}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {currentMenu.items.length === 0 && (
                    <div className="text-center py-12">
                      <Utensils className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500">No items available for this meal</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Nutritional Summary */}
          <div className="mt-6 bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Nutritional Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {currentMenu.items.reduce((sum, item) => sum + parseInt(item.calories), 0)}
                  </div>
                  <div className="text-sm text-gray-500">Total Calories</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    {currentMenu.items.reduce((sum, item) => sum + parseInt(item.protein), 0)}g
                  </div>
                  <div className="text-sm text-gray-500">Total Protein</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600 mb-2">
                    {currentMenu.items.reduce((sum, item) => sum + parseInt(item.carbs), 0)}g
                  </div>
                  <div className="text-sm text-gray-500">Total Carbs</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuDisplay;
