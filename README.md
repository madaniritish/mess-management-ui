# Mess Management System - Frontend UI

A complete frontend implementation for a Mess Management System with both web (React) and mobile (React Native) applications. This is a UI-only implementation with mock data - no backend connection required.

## 🚀 Features

### Web Application (React + Vite)
- **Role-based Authentication**: Student and Admin login
- **Student Dashboard**: Menu viewing, announcements, feedback submission
- **Admin Dashboard**: Headcount monitoring, analytics with charts, announcement management, feedback review
- **Real-time Headcount**: Live occupancy tracking with visual indicators
- **Menu System**: Weekly menu with nutritional information
- **Announcements**: Priority-based announcement system
- **Feedback System**: Student feedback submission and admin review
- **Analytics**: Interactive charts using Recharts

### Mobile Application (React Native + Expo)
- **Student Portal**: Clean mobile interface for students
- **QR Code Entry**: Simulated QR scanning for mess entry
- **Menu Display**: Mobile-optimized menu viewing
- **Announcements**: Mobile-friendly announcement system
- **Feedback**: Touch-optimized feedback submission

## 📁 Project Structure

```
frontend/
├── web/                    # React Web Application
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── data/          # Mock data files
│   │   ├── context/       # React Context for state
│   │   └── App.jsx        # Main app component
│   ├── package.json
│   └── vite.config.js
└── app/                   # React Native Mobile App
    ├── screens/          # Mobile screens
    ├── data/             # Mock data
    ├── context/         # App context
    ├── App.js           # Main app component
    └── package.json
```

## 🛠️ How to Run the Web App (UI Only)

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Setup Instructions

1. **Navigate to the web project folder:**
   ```bash
   cd frontend/web
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   - Go to the URL shown in the terminal (usually `http://localhost:5173`)
   - The application will automatically open in your default browser

### 🎯 How to Use the Web App

1. **Login Page:**
   - Enter any name
   - Select either "Student" or "Admin" role
   - Click "Sign In"

2. **Student Features:**
   - View today's menu with nutritional information
   - Read announcements with priority indicators
   - Submit feedback with rating system
   - See current mess status and headcount

3. **Admin Features:**
   - Monitor real-time headcount with live updates
   - View analytics dashboard with interactive charts
   - Manage announcements (create, edit, delete)
   - Review and manage student feedback
   - Track attendance trends and meal preferences

## 📱 How to Run the Mobile App

### Prerequisites
- Node.js (version 16 or higher)
- Expo CLI: `npm install -g @expo/cli`
- Expo Go app on your mobile device (iOS/Android)

### Setup Instructions

1. **Navigate to the mobile app folder:**
   ```bash
   cd frontend/app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the Expo development server:**
   ```bash
   npm start
   ```

4. **Run on device:**
   - Install Expo Go app on your phone
   - Scan the QR code shown in the terminal
   - The app will load on your device

### 🎯 Mobile App Features

1. **Student Login:**
   - Simple name-based login
   - No real authentication required

2. **Home Screen:**
   - Current mess status
   - Quick action buttons
   - Recent announcements

3. **Menu Viewing:**
   - Swipe between breakfast, lunch, dinner
   - Select different days of the week
   - Nutritional information display

4. **QR Code Entry:**
   - Simulated QR scanning
   - Entry confirmation
   - Entry history

5. **Feedback System:**
   - Category selection
   - Star rating system
   - Text feedback submission

## 🎨 UI/UX Features

### Design System
- **Colors**: Primary blue theme with semantic colors
- **Typography**: Clean, readable fonts
- **Components**: Consistent design language
- **Responsive**: Works on desktop, tablet, and mobile

### Interactive Elements
- **Real-time Updates**: Live headcount simulation
- **Charts**: Interactive data visualization
- **Animations**: Smooth transitions and hover effects
- **Touch-friendly**: Mobile-optimized interactions

## 📊 Mock Data

The application uses comprehensive mock data including:
- **Menu Data**: Weekly menu with nutritional information
- **Announcements**: Priority-based announcements
- **Feedback**: Student feedback with ratings and categories
- **Analytics**: Dashboard data with trends and statistics
- **User Data**: Student and admin profiles

## 🔧 Technical Stack

### Web Application
- **React 18** with Vite
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Recharts** for data visualization
- **Lucide React** for icons

### Mobile Application
- **React Native** with Expo
- **React Native Paper** for UI components
- **React Navigation** for navigation
- **Vector Icons** for icons

## 🚀 Quick Start (Web App Only)

If you just want to see the web application running:

```bash
# Navigate to web folder
cd frontend/web

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:5173 in your browser
```

## 📱 Mobile App Preview

The mobile app provides a native-like experience with:
- Touch-optimized interface
- Smooth navigation
- Offline-ready design
- Cross-platform compatibility

## 🎯 Key Features Demonstrated

1. **Role-based Access**: Different interfaces for students and admins
2. **Real-time Data**: Simulated live updates
3. **Interactive Charts**: Data visualization with Recharts
4. **Mobile-first Design**: Responsive and touch-friendly
5. **Mock Data Integration**: Complete application without backend
6. **Modern UI/UX**: Clean, professional design

## 📝 Notes

- This is a **UI-only implementation** with no backend connection
- All data is **hardcoded/mocked** for demonstration purposes
- The application is **fully functional** for viewing and interaction
- Perfect for **prototyping** and **UI/UX demonstration**
- Ready for **backend integration** when needed

## 🎉 Enjoy!

The Mess Management System is now ready to use. Explore the different features, try both student and admin roles, and experience the complete UI implementation!
