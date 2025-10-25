import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider as PaperProvider } from 'react-native-paper';
import { AppProvider } from './context/AppContext';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import MenuScreen from './screens/MenuScreen';
import AnnouncementsScreen from './screens/AnnouncementsScreen';
import FeedbackScreen from './screens/FeedbackScreen';
import QRScanScreen from './screens/QRScanScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <PaperProvider>
      <AppProvider>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="Login"
            screenOptions={{
              headerStyle: {
                backgroundColor: '#3b82f6',
              },
              headerTintColor: '#fff',
              headerTitleStyle: {
                fontWeight: 'bold',
              },
            }}
          >
            <Stack.Screen 
              name="Login" 
              component={LoginScreen} 
              options={{ headerShown: false }}
            />
            <Stack.Screen 
              name="Home" 
              component={HomeScreen} 
              options={{ title: 'Mess Management' }}
            />
            <Stack.Screen 
              name="Menu" 
              component={MenuScreen} 
              options={{ title: 'Today\'s Menu' }}
            />
            <Stack.Screen 
              name="Announcements" 
              component={AnnouncementsScreen} 
              options={{ title: 'Announcements' }}
            />
            <Stack.Screen 
              name="Feedback" 
              component={FeedbackScreen} 
              options={{ title: 'Feedback' }}
            />
            <Stack.Screen 
              name="QRScan" 
              component={QRScanScreen} 
              options={{ title: 'Scan to Enter' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </AppProvider>
    </PaperProvider>
  );
}
