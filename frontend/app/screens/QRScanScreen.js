import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Card, Title, Paragraph, Button } from 'react-native-paper';

const QRScanScreen = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);

  const handleScan = () => {
    setIsScanning(true);
    
    // Simulate scanning process
    setTimeout(() => {
      setIsScanning(false);
      setScanResult({
        success: true,
        message: 'Scan Successful!',
        timestamp: new Date().toLocaleTimeString(),
        entryId: 'ENT-' + Math.random().toString(36).substr(2, 9).toUpperCase()
      });
      
      Alert.alert(
        'Entry Successful!',
        'You have successfully entered the mess. Your entry has been recorded.',
        [
          {
            text: 'OK',
            onPress: () => {
              // Reset after 3 seconds
              setTimeout(() => {
                setScanResult(null);
              }, 3000);
            }
          }
        ]
      );
    }, 2000);
  };

  const handleReset = () => {
    setScanResult(null);
    setIsScanning(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Card style={styles.scanCard}>
          <Card.Content>
            <View style={styles.scanIconContainer}>
              <Text style={styles.scanIcon}>📱</Text>
            </View>
            
            <Title style={styles.scanTitle}>QR Code Entry</Title>
            <Paragraph style={styles.scanDescription}>
              Scan the QR code at the mess entrance to record your entry
            </Paragraph>

            {!scanResult && (
              <View style={styles.scanButtonContainer}>
                <Button
                  mode="contained"
                  onPress={handleScan}
                  loading={isScanning}
                  disabled={isScanning}
                  style={styles.scanButton}
                  contentStyle={styles.scanButtonContent}
                >
                  {isScanning ? 'Scanning...' : 'Scan to Enter Mess'}
                </Button>
              </View>
            )}

            {scanResult && (
              <View style={styles.resultContainer}>
                <View style={styles.successIconContainer}>
                  <Text style={styles.successIcon}>✅</Text>
                </View>
                
                <Title style={styles.resultTitle}>{scanResult.message}</Title>
                <Paragraph style={styles.resultDetails}>
                  Entry ID: {scanResult.entryId}
                </Paragraph>
                <Paragraph style={styles.resultDetails}>
                  Time: {scanResult.timestamp}
                </Paragraph>
                
                <Button
                  mode="outlined"
                  onPress={handleReset}
                  style={styles.resetButton}
                >
                  Scan Again
                </Button>
              </View>
            )}
          </Card.Content>
        </Card>

        {/* Instructions */}
        <Card style={styles.instructionsCard}>
          <Card.Content>
            <Title style={styles.instructionsTitle}>How to Use</Title>
            <View style={styles.instructionItem}>
              <Text style={styles.instructionNumber}>1</Text>
              <Text style={styles.instructionText}>
                Position your phone camera over the QR code at the mess entrance
              </Text>
            </View>
            <View style={styles.instructionItem}>
              <Text style={styles.instructionNumber}>2</Text>
              <Text style={styles.instructionText}>
                Tap the "Scan to Enter Mess" button to start scanning
              </Text>
            </View>
            <View style={styles.instructionItem}>
              <Text style={styles.instructionNumber}>3</Text>
              <Text style={styles.instructionText}>
                Wait for the confirmation message
              </Text>
            </View>
          </Card.Content>
        </Card>

        {/* Entry History */}
        <Card style={styles.historyCard}>
          <Card.Content>
            <Title style={styles.historyTitle}>Recent Entries</Title>
            <View style={styles.historyItem}>
              <Text style={styles.historyTime}>Today, 1:15 PM</Text>
              <Text style={styles.historyStatus}>✅ Entry Recorded</Text>
            </View>
            <View style={styles.historyItem}>
              <Text style={styles.historyTime}>Yesterday, 7:30 PM</Text>
              <Text style={styles.historyStatus}>✅ Entry Recorded</Text>
            </View>
            <View style={styles.historyItem}>
              <Text style={styles.historyTime}>Yesterday, 12:45 PM</Text>
              <Text style={styles.historyStatus}>✅ Entry Recorded</Text>
            </View>
          </Card.Content>
        </Card>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  scanCard: {
    marginBottom: 16,
    backgroundColor: '#3B82F6',
  },
  scanIconContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  scanIcon: {
    fontSize: 64,
  },
  scanTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  scanDescription: {
    color: '#E5E7EB',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
  },
  scanButtonContainer: {
    alignItems: 'center',
  },
  scanButton: {
    backgroundColor: '#FFFFFF',
  },
  scanButtonContent: {
    paddingVertical: 8,
    paddingHorizontal: 24,
  },
  resultContainer: {
    alignItems: 'center',
    marginTop: 16,
  },
  successIconContainer: {
    marginBottom: 16,
  },
  successIcon: {
    fontSize: 48,
  },
  resultTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  resultDetails: {
    color: '#E5E7EB',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 4,
  },
  resetButton: {
    marginTop: 16,
    borderColor: '#FFFFFF',
  },
  instructionsCard: {
    marginBottom: 16,
  },
  instructionsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  instructionNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#3B82F6',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 24,
    fontSize: 12,
    fontWeight: 'bold',
    marginRight: 12,
  },
  instructionText: {
    flex: 1,
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
  },
  historyCard: {
    marginBottom: 16,
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  historyTime: {
    fontSize: 14,
    color: '#6B7280',
  },
  historyStatus: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '500',
  },
});

export default QRScanScreen;
