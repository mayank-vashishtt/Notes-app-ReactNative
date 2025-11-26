import React from 'react';
import { View, TextInput, StyleSheet, Text } from 'react-native';

/**
 * Editor Component
 * 
 * A multiline text input component for editing notes in Markdown format.
 * 
 * Props:
 * - value: Current text content of the note
 * - onChangeText: Callback function when text changes
 */
const Editor = ({ value, onChangeText }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.hint}>✍️ Write your note in Markdown format</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder="Start typing your note here...&#10;&#10;Try Markdown:&#10;# Heading&#10;**Bold text**&#10;- List item"
        placeholderTextColor="#999"
        multiline
        autoFocus
        textAlignVertical="top"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  hint: {
    fontSize: 14,
    color: '#666',
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  input: {
    flex: 1,
    fontSize: 16,
    padding: 16,
    lineHeight: 24,
    fontFamily: 'monospace',
    color: '#212529',
  },
});

export default Editor;
