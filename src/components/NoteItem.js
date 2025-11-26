import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

/**
 * NoteItem Component
 * 
 * Displays a single note in the notes list with title, preview, and timestamp.
 * 
 * Props:
 * - note: Object containing { id, title, content, createdAt, updatedAt }
 * - onPress: Function called when note is tapped
 * - onDelete: Function called when delete button is pressed
 */
const NoteItem = ({ note, onPress, onDelete }) => {
  // Extract title from first line of content
  const getTitle = () => {
    if (!note.content) return 'Untitled Note';
    const firstLine = note.content.split('\n')[0];
    // Remove markdown heading symbols
    const title = firstLine.replace(/^#+\s*/, '').trim();
    return title || 'Untitled Note';
  };

  // Get preview text (first 2 lines, max 100 chars)
  const getPreview = () => {
    if (!note.content) return 'No content';
    const lines = note.content.split('\n').filter(line => line.trim());
    const preview = lines.slice(0, 2).join(' ');
    return preview.length > 100 ? preview.substring(0, 100) + '...' : preview;
  };

  // Format timestamp
  const getFormattedDate = () => {
    const date = new Date(note.updatedAt || note.createdAt);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {getTitle()}
        </Text>
        <Text style={styles.preview} numberOfLines={2}>
          {getPreview()}
        </Text>
        <Text style={styles.timestamp}>{getFormattedDate()}</Text>
      </View>
      
      <TouchableOpacity 
        style={styles.deleteButton} 
        onPress={(e) => {
          e.stopPropagation();
          onDelete();
        }}
      >
        <Text style={styles.deleteText}>🗑️</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 6,
  },
  preview: {
    fontSize: 14,
    color: '#6c757d',
    lineHeight: 20,
    marginBottom: 8,
  },
  timestamp: {
    fontSize: 12,
    color: '#adb5bd',
  },
  deleteButton: {
    padding: 8,
    marginLeft: 8,
  },
  deleteText: {
    fontSize: 20,
  },
});

export default NoteItem;
