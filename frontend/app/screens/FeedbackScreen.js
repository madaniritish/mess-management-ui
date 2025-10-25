import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Card, Title, Paragraph, TextInput, Button } from 'react-native-paper';
import { Star } from 'react-native-vector-icons/MaterialIcons';

const FeedbackScreen = () => {
  const [formData, setFormData] = useState({
    category: '',
    rating: 0,
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const categories = [
    'Food Quality',
    'Service',
    'Menu Variety',
    'Hygiene',
    'Timing',
    'Staff Behavior',
    'Facilities',
    'Other'
  ];

  const handleSubmit = () => {
    if (formData.category && formData.rating > 0 && formData.message) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ category: '', rating: 0, message: '' });
      }, 3000);
    } else {
      Alert.alert('Error', 'Please fill in all fields');
    }
  };

  const handleRatingPress = (rating) => {
    setFormData({ ...formData, rating });
  };

  const renderStars = () => {
    return Array.from({ length: 5 }, (_, i) => (
      <TouchableOpacity
        key={i}
        onPress={() => handleRatingPress(i + 1)}
        style={styles.starButton}
      >
        <Text style={[
          styles.star,
          i < formData.rating && styles.starFilled
        ]}>
          ★
        </Text>
      </TouchableOpacity>
    ));
  };

  if (isSubmitted) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.successContainer}>
          <Text style={styles.successIcon}>✅</Text>
          <Title style={styles.successTitle}>Feedback Submitted!</Title>
          <Paragraph style={styles.successText}>
            Thank you for your feedback. We appreciate your input and will work to improve our services.
          </Paragraph>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Card style={styles.formCard}>
          <Card.Content>
            <Title style={styles.formTitle}>Submit Feedback</Title>
            
            {/* Category Selection */}
            <View style={styles.section}>
              <Text style={styles.label}>Category *</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
                {categories.map((category) => (
                  <TouchableOpacity
                    key={category}
                    style={[
                      styles.categoryButton,
                      formData.category === category && styles.selectedCategoryButton
                    ]}
                    onPress={() => setFormData({ ...formData, category })}
                  >
                    <Text style={[
                      styles.categoryText,
                      formData.category === category && styles.selectedCategoryText
                    ]}>
                      {category}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* Rating */}
            <View style={styles.section}>
              <Text style={styles.label}>Rating *</Text>
              <View style={styles.ratingContainer}>
                {renderStars()}
              </View>
              {formData.rating > 0 && (
                <Text style={styles.ratingText}>
                  {formData.rating === 1 && 'Poor'}
                  {formData.rating === 2 && 'Fair'}
                  {formData.rating === 3 && 'Good'}
                  {formData.rating === 4 && 'Very Good'}
                  {formData.rating === 5 && 'Excellent'}
                </Text>
              )}
            </View>

            {/* Message */}
            <View style={styles.section}>
              <Text style={styles.label}>Your Feedback *</Text>
              <TextInput
                style={styles.messageInput}
                value={formData.message}
                onChangeText={(text) => setFormData({ ...formData, message: text })}
                placeholder="Please share your detailed feedback..."
                multiline
                numberOfLines={4}
                mode="outlined"
              />
              <Text style={styles.characterCount}>
                {formData.message.length}/500 characters
              </Text>
            </View>

            {/* Submit Button */}
            <Button
              mode="contained"
              onPress={handleSubmit}
              disabled={!formData.category || formData.rating === 0 || !formData.message}
              style={styles.submitButton}
            >
              Submit Feedback
            </Button>
          </Card.Content>
        </Card>

        {/* Guidelines */}
        <Card style={styles.guidelinesCard}>
          <Card.Content>
            <Title style={styles.guidelinesTitle}>Feedback Guidelines</Title>
            <Paragraph style={styles.guidelineText}>• Be specific about your experience</Paragraph>
            <Paragraph style={styles.guidelineText}>• Provide constructive suggestions</Paragraph>
            <Paragraph style={styles.guidelineText}>• Focus on the service, not personal attacks</Paragraph>
            <Paragraph style={styles.guidelineText}>• Your feedback helps us improve our services</Paragraph>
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
  formCard: {
    marginBottom: 16,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 20,
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  categoryScroll: {
    marginBottom: 8,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    backgroundColor: '#F3F4F6',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  selectedCategoryButton: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  categoryText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  selectedCategoryText: {
    color: '#FFFFFF',
  },
  ratingContainer: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  starButton: {
    padding: 4,
  },
  star: {
    fontSize: 32,
    color: '#D1D5DB',
  },
  starFilled: {
    color: '#FCD34D',
  },
  ratingText: {
    fontSize: 14,
    color: '#6B7280',
    fontStyle: 'italic',
  },
  messageInput: {
    backgroundColor: '#FFFFFF',
  },
  characterCount: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'right',
    marginTop: 4,
  },
  submitButton: {
    marginTop: 8,
  },
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  successIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  successText: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
  },
  guidelinesCard: {
    backgroundColor: '#DBEAFE',
  },
  guidelinesTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E40AF',
    marginBottom: 8,
  },
  guidelineText: {
    fontSize: 14,
    color: '#1E40AF',
    marginBottom: 4,
  },
});

export default FeedbackScreen;
