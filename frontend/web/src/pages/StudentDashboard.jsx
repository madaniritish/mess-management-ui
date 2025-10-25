import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { Calendar, Bell, MessageSquare, Utensils, Clock, Users } from 'lucide-react';

const StudentDashboard = () => {
  const currentTime = new Date();
  const currentHour = currentTime.getHours();
  
  let mealStatus = '';
  let nextMeal = '';
  
  if (currentHour >= 7 && currentHour < 9) {
    mealStatus = 'Breakfast is being served';
    nextMeal = 'Lunch at 12:00 PM';
  } else if (currentHour >= 12 && currentHour < 14) {
    mealStatus = 'Lunch is being served';
    nextMeal = 'Dinner at 7:00 PM';
  } else if (currentHour >= 19 && currentHour < 21) {
    mealStatus = 'Dinner is being served';
    nextMeal = 'Breakfast tomorrow at 7:00 AM';
  } else {
    mealStatus = 'Mess is currently closed';
    nextMeal = currentHour < 7 ? 'Breakfast at 7:00 AM' : 
                currentHour < 12 ? 'Lunch at 12:00 PM' : 'Dinner at 7:00 PM';
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar userRole="student" />
      
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Student Dashboard</h1>
          
          {/* Current Status */}
          <div className="bg-white overflow-hidden shadow rounded-lg mb-8">
            <div className="px-4 py-5 sm:p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-primary-600 mr-3" />
                <div>
                  <h3 className="text-lg font-medium text-gray-900">Current Status</h3>
                  <p className="text-gray-600">{mealStatus}</p>
                  <p className="text-sm text-gray-500 mt-1">{nextMeal}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Link
              to="/student/menu"
              className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow"
            >
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Utensils className="h-8 w-8 text-primary-600" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Today's Menu
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        View Menu
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </Link>

            <Link
              to="/student/announcements"
              className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow"
            >
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Bell className="h-8 w-8 text-yellow-600" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Announcements
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        5 New
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </Link>

            <Link
              to="/student/feedback"
              className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow"
            >
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <MessageSquare className="h-8 w-8 text-green-600" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Feedback
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        Submit
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </Link>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Users className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Current Headcount
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        87/200
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Announcements */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                Recent Announcements
              </h3>
              <div className="space-y-3">
                <div className="border-l-4 border-primary-500 pl-4">
                  <p className="text-sm font-medium text-gray-900">Mess Timings Update</p>
                  <p className="text-sm text-gray-500">Please note that mess timings have been updated...</p>
                  <p className="text-xs text-gray-400 mt-1">2 hours ago</p>
                </div>
                <div className="border-l-4 border-yellow-500 pl-4">
                  <p className="text-sm font-medium text-gray-900">Special Menu for Republic Day</p>
                  <p className="text-sm text-gray-500">We will be serving a special menu on Republic Day...</p>
                  <p className="text-xs text-gray-400 mt-1">1 day ago</p>
                </div>
              </div>
              <div className="mt-4">
                <Link
                  to="/student/announcements"
                  className="text-primary-600 hover:text-primary-500 text-sm font-medium"
                >
                  View all announcements →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
