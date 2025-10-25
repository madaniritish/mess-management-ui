import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Users, Shield } from 'lucide-react';

const Login = () => {
  const [selectedRole, setSelectedRole] = useState('');
  const [name, setName] = useState('');
  const { login } = useApp();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (selectedRole && name) {
      login({
        name,
        role: selectedRole,
        id: selectedRole === 'admin' ? 'admin001' : 'student001'
      });
      
      if (selectedRole === 'admin') {
        navigate('/admin');
      } else {
        navigate('/student');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Mess Management System
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Sign in to your account
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500 focus:z-10 sm:text-sm"
                placeholder="Enter your name"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Select Role
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedRole('student')}
                  className={`p-4 border-2 rounded-lg text-center transition-colors ${
                    selectedRole === 'student'
                      ? 'border-primary-500 bg-primary-50 text-primary-700'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <Users className="h-8 w-8 mx-auto mb-2" />
                  <div className="font-medium">Student</div>
                  <div className="text-sm text-gray-500">View menu, feedback</div>
                </button>
                
                <button
                  type="button"
                  onClick={() => setSelectedRole('admin')}
                  className={`p-4 border-2 rounded-lg text-center transition-colors ${
                    selectedRole === 'admin'
                      ? 'border-primary-500 bg-primary-50 text-primary-700'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <Shield className="h-8 w-8 mx-auto mb-2" />
                  <div className="font-medium">Admin</div>
                  <div className="text-sm text-gray-500">Manage system</div>
                </button>
              </div>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={!selectedRole || !name}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Sign In
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
