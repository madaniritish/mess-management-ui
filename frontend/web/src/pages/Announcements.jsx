import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { mockAnnouncements } from '../data/mockAnnouncements';
import { Bell, AlertTriangle, Info, Calendar, User } from 'lucide-react';

const Announcements = () => {
  const [filter, setFilter] = useState('all');

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'medium':
        return <Bell className="h-5 w-5 text-yellow-500" />;
      case 'low':
        return <Info className="h-5 w-5 text-blue-500" />;
      default:
        return <Bell className="h-5 w-5 text-gray-500" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'border-red-200 bg-red-50';
      case 'medium':
        return 'border-yellow-200 bg-yellow-50';
      case 'low':
        return 'border-blue-200 bg-blue-50';
      default:
        return 'border-gray-200 bg-white';
    }
  };

  const filteredAnnouncements = filter === 'all' 
    ? mockAnnouncements 
    : mockAnnouncements.filter(announcement => announcement.priority === filter);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar userRole="student" />
      
      <div className="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Announcements</h1>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Bell className="h-4 w-4" />
              <span>{mockAnnouncements.length} announcements</span>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="bg-white shadow rounded-lg mb-6">
            <div className="px-4 py-3 border-b border-gray-200">
              <nav className="flex space-x-8" aria-label="Tabs">
                {[
                  { key: 'all', label: 'All', count: mockAnnouncements.length },
                  { key: 'high', label: 'High Priority', count: mockAnnouncements.filter(a => a.priority === 'high').length },
                  { key: 'medium', label: 'Medium Priority', count: mockAnnouncements.filter(a => a.priority === 'medium').length },
                  { key: 'low', label: 'Low Priority', count: mockAnnouncements.filter(a => a.priority === 'low').length }
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setFilter(tab.key)}
                    className={`py-2 px-1 border-b-2 font-medium text-sm ${
                      filter === tab.key
                        ? 'border-primary-500 text-primary-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {tab.label} ({tab.count})
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Announcements List */}
          <div className="space-y-4">
            {filteredAnnouncements.map((announcement) => (
              <div
                key={announcement.id}
                className={`border rounded-lg p-6 ${getPriorityColor(announcement.priority)}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    {getPriorityIcon(announcement.priority)}
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {announcement.title}
                        </h3>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          announcement.priority === 'high' ? 'bg-red-100 text-red-800' :
                          announcement.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {announcement.priority.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-gray-700 mb-4">{announcement.content}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <User className="h-4 w-4" />
                          <span>{announcement.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(announcement.date).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredAnnouncements.length === 0 && (
            <div className="text-center py-12">
              <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No announcements found for the selected filter</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Announcements;
