import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Card, Title, Paragraph } from 'react-native-paper';
import { mockMenu } from '../data/mockData';

const MenuScreen = () => {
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
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Meal Tabs */}
        <View style={styles.mealTabs}>
          {meals.map((meal) => (
            <TouchableOpacity
              key={meal.key}
              style={[
                styles.mealTab,
                activeMeal === meal.key && styles.activeMealTab
              ]}
              onPress={() => setActiveMeal(meal.key)}
            >
              <Text style={styles.mealIcon}>{meal.icon}</Text>
              <Text style={[
                styles.mealName,
                activeMeal === meal.key && styles.activeMealName
              ]}>
                {meal.name}
              </Text>
              <Text style={[
                styles.mealTime,
                activeMeal === meal.key && styles.activeMealTime
              ]}>
                {meal.time}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Day Selector */}
        <View style={styles.daySelector}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {days.map((day, index) => (
              <TouchableOpacity
                key={day}
                style={[
                  styles.dayButton,
                  selectedDay === day && styles.activeDayButton
                ]}
                onPress={() => setSelectedDay(day)}
              >
                <Text style={[
                  styles.dayText,
                  selectedDay === day && styles.activeDayText
                ]}>
                  {dayNames[index]}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          <Text style={styles.menuTitle}>
            {dayNames[days.indexOf(selectedDay)]} {meals.find(m => m.key === activeMeal)?.name}
          </Text>
          
          {currentMenu.map((item, index) => (
            <Card key={index} style={styles.menuItem}>
              <Card.Content>
                <View style={styles.menuItemHeader}>
                  <Title style={styles.menuItemName}>{item.name}</Title>
                  <Text style={styles.menuItemCalories}>{item.calories} cal</Text>
                </View>
              </Card.Content>
            </Card>
          ))}

          {currentMenu.length === 0 && (
            <Card style={styles.emptyCard}>
              <Card.Content>
                <Text style={styles.emptyText}>No items available for this meal</Text>
              </Card.Content>
            </Card>
          )}
        </View>

        {/* Nutritional Summary */}
        <Card style={styles.summaryCard}>
          <Card.Content>
            <Title style={styles.summaryTitle}>Nutritional Summary</Title>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Total Calories:</Text>
              <Text style={styles.summaryValue}>
                {currentMenu.reduce((sum, item) => sum + item.calories, 0)}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Items:</Text>
              <Text style={styles.summaryValue}>{currentMenu.length}</Text>
            </View>
          </Card.Content>
        </Card>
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
  mealTabs: {
    flexDirection: 'row',
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 4,
  },
  mealTab: {
    flex: 1,
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
  },
  activeMealTab: {
    backgroundColor: '#3B82F6',
  },
  mealIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  mealName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 2,
  },
  activeMealName: {
    color: '#FFFFFF',
  },
  mealTime: {
    fontSize: 10,
    color: '#9CA3AF',
  },
  activeMealTime: {
    color: '#E5E7EB',
  },
  daySelector: {
    marginBottom: 16,
  },
  dayButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  activeDayButton: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  dayText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  activeDayText: {
    color: '#FFFFFF',
  },
  menuContainer: {
    marginBottom: 16,
  },
  menuTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  menuItem: {
    marginBottom: 8,
  },
  menuItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menuItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    flex: 1,
  },
  menuItemCalories: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  emptyCard: {
    backgroundColor: '#F3F4F6',
  },
  emptyText: {
    textAlign: 'center',
    color: '#6B7280',
    fontSize: 16,
  },
  summaryCard: {
    backgroundColor: '#3B82F6',
  },
  summaryTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    color: '#E5E7EB',
    fontSize: 16,
  },
  summaryValue: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default MenuScreen;
