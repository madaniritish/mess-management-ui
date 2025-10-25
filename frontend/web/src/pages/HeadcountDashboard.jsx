import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { Users, TrendingUp, Clock, AlertCircle } from 'lucide-react';
import { mockDashboardData } from '../data/mockDashboard';

const HeadcountDashboard = () => {
  const [headcount, setHeadcount] = useState(mockDashboardData.headcount);
  const [isLive, setIsLive] = useState(true);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      if (isLive) {
        setHeadcount(prev => ({
          ...prev,
          current: Math.max(0, Math.min(prev.total, prev.current + Math.floor(Math.random() * 6) - 3)),
          occupancy: Math.round((prev.current / prev.total) * 100 * 10) / 10
        }));
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isLive]);

  const getOccupancyColor = (percentage) => {
    if (percentage < 30) return 'text-green-600';
    if (percentage < 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getOccupancyBgColor = (percentage) => {
    if (percentage < 30) return 'bg-green-100';
    if (percentage < 70) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar userRole="admin" />
      
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Headcount Dashboard</h1>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${isLive ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                <span className="text-sm text-gray-600">
                  {isLive ? 'Live' : 'Paused'}
                </span>
              </div>
              <button
                onClick={() => setIsLive(!isLive)}
                className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors"
              >
                {isLive ? 'Pause' : 'Resume'}
              </button>
            </div>
          </div>

          {/* Main Headcount Display */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2">
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-medium text-gray-900">Current Occupancy</h3>
                    <Users className="h-6 w-6 text-gray-400" />
                  </div>
                  
                  <div className="text-center">
                    <div className="text-6xl font-bold text-gray-900 mb-2">
                      {headcount.current}
                    </div>
                    <div className="text-2xl text-gray-500 mb-4">
                      / {headcount.total}
                    </div>
                    <div className={`inline-flex items-center px-4 py-2 rounded-full text-lg font-semibold ${getOccupancyBgColor(headcount.occupancy)} ${getOccupancyColor(headcount.occupancy)}`}>
                      {headcount.occupancy}% Occupied
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-6">
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div
                        className={`h-4 rounded-full transition-all duration-500 ${
                          headcount.occupancy < 30 ? 'bg-green-500' :
                          headcount.occupancy < 70 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${headcount.occupancy}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <div className="flex items-center">
                    <TrendingUp className="h-6 w-6 text-green-600 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-gray-500">Peak Today</p>
                      <p className="text-2xl font-bold text-gray-900">156</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <div className="flex items-center">
                    <Clock className="h-6 w-6 text-blue-600 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-gray-500">Avg. Stay Time</p>
                      <p className="text-2xl font-bold text-gray-900">28 min</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <div className="flex items-center">
                    <AlertCircle className="h-6 w-6 text-yellow-600 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-gray-500">Capacity Alert</p>
                      <p className="text-sm text-gray-900">
                        {headcount.occupancy > 80 ? 'High occupancy' : 
                         headcount.occupancy > 60 ? 'Moderate occupancy' : 'Low occupancy'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Historical Data */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Today's Trends</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">142</div>
                  <div className="text-sm text-gray-500">Breakfast Peak</div>
                  <div className="text-xs text-gray-400">8:30 AM</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">189</div>
                  <div className="text-sm text-gray-500">Lunch Peak</div>
                  <div className="text-xs text-gray-400">1:15 PM</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">167</div>
                  <div className="text-sm text-gray-500">Dinner Peak</div>
                  <div className="text-xs text-gray-400">8:00 PM</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeadcountDashboard;
