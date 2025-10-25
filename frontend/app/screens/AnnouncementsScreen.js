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
import { mockAnnouncements } from '../data/mockData';

const AnnouncementsScreen = () => {
  const [filter, setFilter] = useState('all');

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high':
        return '🔴';
      case 'medium':
        return '🟡';
      case 'low':
        return '🔵';
      default:
        return '⚪';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#FEE2E2';
      case 'medium':
        return '#FEF3C7';
      case 'low':
        return '#DBEAFE';
      default:
        return '#F3F4F6';
    }
  };

  const filteredAnnouncements = filter === 'all' 
    ? mockAnnouncements 
    : mockAnnouncements.filter(announcement => announcement.priority === filter);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Filter Tabs */}
        <View style={styles.filterTabs}>
          {[
            { key: 'all', label: 'All', count: mockAnnouncements.length },
            { key: 'high', label: 'High', count: mockAnnouncements.filter(a => a.priority === 'high').length },
            { key: 'medium', label: 'Medium', count: mockAnnouncements.filter(a => a.priority === 'medium').length },
            { key: 'low', label: 'Low', count: mockAnnouncements.filter(a => a.priority === 'low').length }
          ].map((tab) => (
            <TouchableOpacity
              key={tab.key}
              style={[
                styles.filterTab,
                filter === tab.key && styles.activeFilterTab
              ]}
              onPress={() => setFilter(tab.key)}
            >
              <Text style={[
                styles.filterTabText,
                filter === tab.key && styles.activeFilterTabText
              ]}>
                {tab.label} ({tab.count})
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Announcements List */}
        <View style={styles.announcementsList}>
          {filteredAnnouncements.map((announcement) => (
            <Card
              key={announcement.id}
              style={[
                styles.announcementCard,
                { backgroundColor: getPriorityColor(announcement.priority) }
              ]}
            >
              <Card.Content>
                <View style={styles.announcementHeader}>
                  <View style={styles.announcementTitleRow}>
                    <Text style={styles.priorityIcon}>
                      {getPriorityIcon(announcement.priority)}
                    </Text>
                    <Title style={styles.announcementTitle}>
                      {announcement.title}
                    </Title>
                  </View>
                  <View style={[
                    styles.priorityBadge,
                    { backgroundColor: announcement.priority === 'high' ? '#FEE2E2' : 
                                       announcement.priority === 'medium' ? '#FEF3C7' : '#DBEAFE' }
                  ]}>
                    <Text style={[
                      styles.priorityText,
                      { color: announcement.priority === 'high' ? '#DC2626' : 
                               announcement.priority === 'medium' ? '#D97706' : '#2563EB' }
                    ]}>
                      {announcement.priority.toUpperCase()}
                    </Text>
                  </View>
                </View>
                
                <Paragraph style={styles.announcementContent}>
                  {announcement.content}
                </Paragraph>
                
                <View style={styles.announcementFooter}>
                  <Text style={styles.announcementDate}>
                    {new Date(announcement.date).toLocaleDateString()}
                  </Text>
                </View>
              </Card.Content>
            </Card>
          ))}
        </View>

        {filteredAnnouncements.length === 0 && (
          <Card style={styles.emptyCard}>
            <Card.Content>
              <Text style={styles.emptyText}>No announcements found</Text>
            </Card.Content>
          </Card>
        )}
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
  filterTabs: {
    flexDirection: 'row',
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 4,
  },
  filterTab: {
    flex: 1,
    alignItems: 'center',
    padding: 8,
    borderRadius: 8,
  },
  activeFilterTab: {
    backgroundColor: '#3B82F6',
  },
  filterTabText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
  },
  activeFilterTabText: {
    color: '#FFFFFF',
  },
  announcementsList: {
    marginBottom: 16,
  },
  announcementCard: {
    marginBottom: 12,
  },
  announcementHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  announcementTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  priorityIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  announcementTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    flex: 1,
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: '600',
  },
  announcementContent: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
    marginBottom: 12,
  },
  announcementFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  announcementDate: {
    fontSize: 12,
    color: '#6B7280',
  },
  emptyCard: {
    backgroundColor: '#F3F4F6',
  },
  emptyText: {
    textAlign: 'center',
    color: '#6B7280',
    fontSize: 16,
  },
});

export default AnnouncementsScreen;
