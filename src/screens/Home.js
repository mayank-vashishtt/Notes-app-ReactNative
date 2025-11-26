import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, SafeAreaView, StatusBar } from 'react-native';
import Editor from '../components/Editor';
import Preview from '../components/Preview';

/**
 * Home Screen
 * 
 * Main screen of the Notes app that manages:
 * - Note content state
 * - Toggle between Edit and Preview modes
 * - Rendering appropriate component based on mode
 */
const Home = () => {
  // State to store the note content
  const [noteText, setNoteText] = useState('');
  
  // State to track if we're in preview mode or edit mode
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  // Function to toggle between Edit and Preview modes
  const toggleMode = () => {
    setIsPreviewMode(!isPreviewMode);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>📝 Notes App</Text>
          <Text style={styles.subtitle}>
            {isPreviewMode ? 'Preview Mode' : 'Edit Mode'}
          </Text>
        </View>
        
        {/* Toggle Button */}
        <TouchableOpacity 
          style={[styles.toggleButton, isPreviewMode && styles.toggleButtonActive]}
          onPress={toggleMode}
        >
          <Text style={[styles.toggleButtonText, isPreviewMode && styles.toggleButtonTextActive]}>
            {isPreviewMode ? '✏️ Edit' : '👁️ Preview'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content Area - Show either Editor or Preview */}
      <View style={styles.content}>
        {isPreviewMode ? (
          <Preview content={noteText} />
        ) : (
          <Editor value={noteText} onChangeText={setNoteText} />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 2,
    borderBottomColor: '#e9ecef',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#212529',
  },
  subtitle: {
    fontSize: 12,
    color: '#6c757d',
    marginTop: 2,
  },
  toggleButton: {
    backgroundColor: '#007bff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    shadowColor: '#007bff',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  toggleButtonActive: {
    backgroundColor: '#28a745',
  },
  toggleButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  toggleButtonTextActive: {
    color: '#fff',
  },
  content: {
    flex: 1,
  },
});

export default Home;
