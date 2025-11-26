import React, { useState, useEffect } from 'react';
import { 
  View, 
  StyleSheet, 
  TouchableOpacity, 
  Text, 
  SafeAreaView, 
  StatusBar,
  Alert 
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Editor from '../components/Editor';
import Preview from '../components/Preview';

/**
 * NoteEditor Screen
 * 
 * Screen for creating and editing notes.
 * Features:
 * - Create new notes or edit existing ones
 * - Toggle between Edit and Preview modes
 * - Auto-save on back navigation
 * - Save button for manual save
 */
const NoteEditor = ({ navigation, route }) => {
  const { noteId } = route.params || {};
  const [noteText, setNoteText] = useState('');
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  // Load note if editing existing note
  useEffect(() => {
    if (noteId) {
      loadNote();
    }
  }, [noteId]);

  // Set up header buttons
  useEffect(() => {
    navigation.setOptions({
      headerLeft: () => (
        <TouchableOpacity onPress={handleBack} style={styles.headerButton}>
          <Text style={styles.headerButtonText}>← Back</Text>
        </TouchableOpacity>
      ),
      headerRight: () => (
        <TouchableOpacity onPress={saveNote} style={styles.headerButton}>
          <Text style={[styles.headerButtonText, styles.saveButton]}>Save</Text>
        </TouchableOpacity>
      ),
      title: noteId ? 'Edit Note' : 'New Note',
    });
  }, [navigation, noteText, hasChanges]);

  // Load existing note
  const loadNote = async () => {
    try {
      const notesJson = await AsyncStorage.getItem('notes');
      if (notesJson) {
        const notes = JSON.parse(notesJson);
        const note = notes.find(n => n.id === noteId);
        if (note) {
          setNoteText(note.content);
        }
      }
    } catch (error) {
      console.error('Error loading note:', error);
      Alert.alert('Error', 'Failed to load note');
    }
  };

  // Save note to AsyncStorage
  const saveNote = async () => {
    if (!noteText.trim()) {
      Alert.alert('Empty Note', 'Please write something before saving');
      return;
    }

    try {
      const notesJson = await AsyncStorage.getItem('notes');
      let notes = notesJson ? JSON.parse(notesJson) : [];

      if (noteId) {
        // Update existing note
        notes = notes.map(note => 
          note.id === noteId 
            ? { ...note, content: noteText, updatedAt: Date.now() }
            : note
        );
      } else {
        // Create new note
        const newNote = {
          id: Date.now().toString(),
          content: noteText,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };
        notes.unshift(newNote);
      }

      await AsyncStorage.setItem('notes', JSON.stringify(notes));
      setHasChanges(false);
      Alert.alert('Success', 'Note saved successfully', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      console.error('Error saving note:', error);
      Alert.alert('Error', 'Failed to save note');
    }
  };

  // Handle back navigation
  const handleBack = () => {
    if (hasChanges && noteText.trim()) {
      Alert.alert(
        'Unsaved Changes',
        'Do you want to save your changes?',
        [
          { text: 'Discard', style: 'destructive', onPress: () => navigation.goBack() },
          { text: 'Cancel', style: 'cancel' },
          { text: 'Save', onPress: saveNote }
        ]
      );
    } else {
      navigation.goBack();
    }
  };

  // Toggle between Edit and Preview modes
  const toggleMode = () => {
    setIsPreviewMode(!isPreviewMode);
  };

  // Handle text change
  const handleTextChange = (text) => {
    setNoteText(text);
    setHasChanges(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Mode Toggle Bar */}
      <View style={styles.toolbar}>
        <View style={styles.modeIndicator}>
          <Text style={styles.modeText}>
            {isPreviewMode ? '👁️ Preview Mode' : '✏️ Edit Mode'}
          </Text>
        </View>
        
        <TouchableOpacity 
          style={[styles.toggleButton, isPreviewMode && styles.toggleButtonActive]}
          onPress={toggleMode}
        >
          <Text style={styles.toggleButtonText}>
            {isPreviewMode ? 'Edit' : 'Preview'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content Area */}
      <View style={styles.content}>
        {isPreviewMode ? (
          <Preview content={noteText} />
        ) : (
          <Editor value={noteText} onChangeText={handleTextChange} />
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
  headerButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  headerButtonText: {
    fontSize: 16,
    color: '#007bff',
  },
  saveButton: {
    fontWeight: 'bold',
  },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  modeIndicator: {
    flex: 1,
  },
  modeText: {
    fontSize: 14,
    color: '#6c757d',
  },
  toggleButton: {
    backgroundColor: '#007bff',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 6,
  },
  toggleButtonActive: {
    backgroundColor: '#28a745',
  },
  toggleButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
});

export default NoteEditor;
