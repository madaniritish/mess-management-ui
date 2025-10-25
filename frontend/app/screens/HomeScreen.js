import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Card, Title, Paragraph, Button } from 'react-native-paper';
import { useApp } from '../context/AppContext';
import { mockAnnouncements } from '../data/mockData';

const HomeScreen = ({ navigation }) => {
  const { user } = useApp();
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

  const quickActions = [
    {
      title: 'Today\'s Menu',
      subtitle: 'View menu',
      icon: '🍽️',
      onPress: () => navigation.navigate('Menu'),
    },
    {
      title: 'Scan to Enter',
      subtitle: 'QR Code entry',
      icon: '📱',
      onPress: () => navigation.navigate('QRScan'),
    },
    {
      title: 'Announcements',
      subtitle: `${mockAnnouncements.length} new`,
      icon: '📢',
      onPress: () => navigation.navigate('Announcements'),
    },
    {
      title: 'Feedback',
      subtitle: 'Share feedback',
      icon: '💬',
      onPress: () => navigation.navigate('Feedback'),
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Hello, {user?.name}!</Text>
          <Text style={styles.subtitle}>Student ID: {user?.studentId}</Text>
        </View>

        {/* Current Status */}
        <Card style={styles.statusCard}>
          <Card.Content>
            <Title style={styles.statusTitle}>Current Status</Title>
            <Paragraph style={styles.statusText}>{mealStatus}</Paragraph>
            <Paragraph style={styles.nextMealText}>{nextMeal}</Paragraph>
          </Card.Content>
        </Card>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          {quickActions.map((action, index) => (
            <TouchableOpacity
              key={index}
              style={styles.actionCard}
              onPress={action.onPress}
            >
              <Text style={styles.actionIcon}>{action.icon}</Text>
              <Text style={styles.actionTitle}>{action.title}</Text>
              <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Recent Announcements */}
        <Text style={styles.sectionTitle}>Recent Announcements</Text>
        {mockAnnouncements.slice(0, 2).map((announcement) => (
          <Card key={announcement.id} style={styles.announcementCard}>
            <Card.Content>
              <Title style={styles.announcementTitle}>{announcement.title}</Title>
              <Paragraph style={styles.announcementContent}>
                {announcement.content.substring(0, 100)}...
              </Paragraph>
              <Text style={styles.announcementDate}>
                {new Date(announcement.date).toLocaleDateString()}
              </Text>
            </Card.Content>
          </Card>
        ))}

        <TouchableOpacity
          style={styles.viewAllButton}
          onPress={() => navigation.navigate('Announcements')}
        >
          <Text style={styles.viewAllText}>View All Announcements</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  header: {
    marginBottom: 24,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 4,
  },
  statusCard: {
    marginBottom: 24,
    backgroundColor: '#3B82F6',
  },
  statusTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 16,
    marginTop: 8,
  },
  nextMealText: {
    color: '#E5E7EB',
    fontSize: 14,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  actionCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  announcementCard: {
    marginBottom: 12,
  },
  announcementTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  announcementContent: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  announcementDate: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 8,
  },
  viewAllButton: {
    backgroundColor: '#3B82F6',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  viewAllText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default HomeScreen;
