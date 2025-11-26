import React from 'react';
import { View, ScrollView, StyleSheet, Text } from 'react-native';
import Markdown from 'react-native-markdown-display';

/**
 * Preview Component
 * 
 * Renders Markdown content with custom styling.
 * 
 * Props:
 * - content: Markdown text to be rendered
 */
const Preview = ({ content }) => {
  // Show a message if there's no content
  if (!content || content.trim() === '') {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>👁️ Preview will appear here</Text>
        <Text style={styles.emptySubtext}>Switch to Edit mode to start writing</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Markdown style={markdownStyles}>
        {content}
      </Markdown>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    padding: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  emptyText: {
    fontSize: 18,
    color: '#6c757d',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#adb5bd',
  },
});

// Custom styles for Markdown elements
const markdownStyles = {
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: '#212529',
  },
  heading1: {
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 12,
    color: '#1a1a1a',
    borderBottomWidth: 2,
    borderBottomColor: '#e9ecef',
    paddingBottom: 8,
  },
  heading2: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 10,
    color: '#2a2a2a',
  },
  heading3: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 14,
    marginBottom: 8,
    color: '#3a3a3a',
  },
  heading4: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 6,
    color: '#4a4a4a',
  },
  paragraph: {
    marginBottom: 12,
    lineHeight: 24,
  },
  strong: {
    fontWeight: 'bold',
    color: '#000',
  },
  em: {
    fontStyle: 'italic',
  },
  bullet_list: {
    marginBottom: 12,
  },
  ordered_list: {
    marginBottom: 12,
  },
  list_item: {
    marginBottom: 6,
  },
  code_inline: {
    backgroundColor: '#f8f9fa',
    color: '#e83e8c',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    fontFamily: 'monospace',
    fontSize: 14,
  },
  code_block: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#007bff',
    marginBottom: 12,
    fontFamily: 'monospace',
    fontSize: 14,
  },
  fence: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#007bff',
    marginBottom: 12,
    fontFamily: 'monospace',
    fontSize: 14,
  },
  blockquote: {
    backgroundColor: '#f8f9fa',
    borderLeftWidth: 4,
    borderLeftColor: '#6c757d',
    paddingLeft: 12,
    paddingVertical: 8,
    marginBottom: 12,
    fontStyle: 'italic',
  },
  hr: {
    backgroundColor: '#dee2e6',
    height: 2,
    marginVertical: 16,
  },
  link: {
    color: '#007bff',
    textDecorationLine: 'underline',
  },
};

export default Preview;
