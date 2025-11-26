# React Native Notes App - Complete Technical Documentation

This document explains **every command, component, tag, hook, and concept** used in building this React Native Notes app with Markdown preview functionality.

---

## Table of Contents
1. [Commands Used](#commands-used)
2. [React Native Components](#react-native-components)
3. [React Hooks](#react-hooks)
4. [Third-Party Libraries](#third-party-libraries)
5. [JavaScript Concepts](#javascript-concepts)
6. [Markdown Syntax Guide](#markdown-syntax-guide)
7. [Project Structure](#project-structure)
8. [How the App Works](#how-the-app-works)

---

## Commands Used

### 1. `npx create-expo-app@latest rn-notes-app --template blank`
**What it does**: Creates a new Expo React Native project
- `npx`: Executes npm packages without installing them globally
- `create-expo-app`: Official Expo project creation tool
- `@latest`: Uses the latest version
- `rn-notes-app`: Name of your project folder
- `--template blank`: Uses a minimal template (no extra boilerplate)

### 2. `npm install react-native-markdown-display`
**What it does**: Installs the markdown rendering library
- `npm install`: Node Package Manager command to add dependencies
- `react-native-markdown-display`: Library that converts Markdown text to React Native components

### 3. `mkdir -p src/components src/screens`
**What it does**: Creates folder structure
- `mkdir`: Make directory command
- `-p`: Creates parent directories if they don't exist
- `src/components`: Folder for reusable UI components
- `src/screens`: Folder for full-screen views

### 4. `npx expo start`
**What it does**: Starts the development server
- Opens Metro bundler (JavaScript bundler for React Native)
- Generates QR code for testing on physical devices
- Enables hot reloading (auto-refresh when you save files)

---

## React Native Components

### 1. **View**
```javascript
import { View } from 'react-native';
```
**Purpose**: Container component (like `<div>` in HTML)
- Used to group other components
- Supports flexbox layout
- Can have styles applied

**Example**:
```javascript
<View style={styles.container}>
  {/* Other components go here */}
</View>
```

### 2. **Text**
```javascript
import { Text } from 'react-native';
```
**Purpose**: Display text content
- **IMPORTANT**: All text in React Native MUST be inside `<Text>` tags
- Cannot use plain text outside `<Text>` (unlike HTML)

**Example**:
```javascript
<Text style={styles.title}>Notes App</Text>
```

### 3. **TextInput**
```javascript
import { TextInput } from 'react-native';
```
**Purpose**: Input field for user text entry
- **Props used**:
  - `value`: Current text value (controlled component)
  - `onChangeText`: Function called when text changes
  - `placeholder`: Hint text shown when empty
  - `multiline`: Allows multiple lines (like `<textarea>` in HTML)
  - `autoFocus`: Automatically focuses when component mounts
  - `textAlignVertical`: Aligns text to top (for multiline)

**Example**:
```javascript
<TextInput
  value={noteText}
  onChangeText={setNoteText}
  placeholder="Start typing..."
  multiline
/>
```

### 4. **TouchableOpacity**
```javascript
import { TouchableOpacity } from 'react-native';
```
**Purpose**: Touchable button with opacity feedback
- Reduces opacity when pressed (visual feedback)
- **Props used**:
  - `onPress`: Function called when tapped
  - `style`: Styling for the button

**Example**:
```javascript
<TouchableOpacity onPress={toggleMode}>
  <Text>Preview</Text>
</TouchableOpacity>
```

### 5. **ScrollView**
```javascript
import { ScrollView } from 'react-native';
```
**Purpose**: Scrollable container
- Allows content to scroll when it exceeds screen height
- **Props used**:
  - `contentContainerStyle`: Styles for the inner content

**Example**:
```javascript
<ScrollView style={styles.container}>
  <Markdown>{content}</Markdown>
</ScrollView>
```

### 6. **SafeAreaView**
```javascript
import { SafeAreaView } from 'react-native';
```
**Purpose**: Ensures content doesn't overlap with device notches/status bars
- Automatically adds padding for iPhone notch, Android status bar, etc.
- **CRITICAL** for modern devices with irregular screens

**Example**:
```javascript
<SafeAreaView style={styles.container}>
  {/* Your app content */}
</SafeAreaView>
```

### 7. **StatusBar**
```javascript
import { StatusBar } from 'react-native';
import { StatusBar } from 'expo-status-bar'; // Expo version
```
**Purpose**: Controls the device status bar (time, battery, signal)
- **Props used**:
  - `barStyle`: "dark-content" or "light-content"
  - `backgroundColor`: Background color (Android only)
  - `style`: "auto", "light", or "dark" (Expo version)

---

## React Hooks

### 1. **useState**
```javascript
import { useState } from 'react';
```
**Purpose**: Manages component state (data that changes over time)

**Syntax**:
```javascript
const [value, setValue] = useState(initialValue);
```

**Breakdown**:
- `value`: Current state value
- `setValue`: Function to update the state
- `initialValue`: Starting value

**Examples in our app**:
```javascript
const [noteText, setNoteText] = useState('');
// noteText: current note content
// setNoteText: function to update note content
// '': starts with empty string

const [isPreviewMode, setIsPreviewMode] = useState(false);
// isPreviewMode: true/false for preview mode
// setIsPreviewMode: function to toggle mode
// false: starts in edit mode
```

**How it works**:
1. When you call `setValue(newValue)`, React re-renders the component
2. The component gets the new value
3. UI updates automatically

---

## Third-Party Libraries

### react-native-markdown-display

**Purpose**: Renders Markdown text as styled React Native components

**Import**:
```javascript
import Markdown from 'react-native-markdown-display';
```

**Usage**:
```javascript
<Markdown style={customStyles}>
  {markdownText}
</Markdown>
```

**What it does**:
- Converts Markdown syntax to React Native components
- `# Heading` → Large bold text
- `**bold**` → Bold text
- `- item` → Bullet list
- `` `code` `` → Inline code with background

**Custom Styling**:
```javascript
const markdownStyles = {
  heading1: { fontSize: 32, fontWeight: 'bold' },
  paragraph: { marginBottom: 12 },
  code_inline: { backgroundColor: '#f8f9fa' },
  // ... more styles
};
```

---

## JavaScript Concepts

### 1. **Arrow Functions**
```javascript
const toggleMode = () => {
  setIsPreviewMode(!isPreviewMode);
};
```
**Explanation**:
- Modern JavaScript function syntax
- `() =>` is equivalent to `function()`
- Shorter and cleaner

### 2. **Destructuring**
```javascript
const { value, onChangeText } = props;
```
**Explanation**:
- Extracts properties from objects
- Instead of `props.value`, you can use `value` directly

### 3. **Template Literals**
```javascript
const message = `Current mode: ${isPreviewMode ? 'Preview' : 'Edit'}`;
```
**Explanation**:
- Use backticks `` ` `` instead of quotes
- `${}` inserts JavaScript expressions

### 4. **Ternary Operator**
```javascript
{isPreviewMode ? <Preview /> : <Editor />}
```
**Explanation**:
- Shorthand for if-else
- `condition ? ifTrue : ifFalse`

### 5. **Spread Operator**
```javascript
style={[styles.button, isActive && styles.buttonActive]}
```
**Explanation**:
- Combines multiple styles
- `&&` means "if isActive is true, also apply buttonActive style"

---

## Markdown Syntax Guide

### Headers
```markdown
# Heading 1
## Heading 2
### Heading 3
```

### Text Formatting
```markdown
**Bold text**
*Italic text*
~~Strikethrough~~
```

### Lists
```markdown
- Bullet item 1
- Bullet item 2

1. Numbered item 1
2. Numbered item 2
```

### Code
```markdown
Inline `code` with backticks

```
Code block
with multiple lines
```
```

### Blockquotes
```markdown
> This is a quote
```

### Links
```markdown
[Link text](https://example.com)
```

### Horizontal Rule
```markdown
---
```

---

## Project Structure

```
rn-notes-app/
├── App.js                    # Root component
├── package.json              # Dependencies and scripts
├── src/
│   ├── components/
│   │   ├── Editor.js         # Text input component
│   │   └── Preview.js        # Markdown preview component
│   └── screens/
│       └── Home.js           # Main screen with state management
```

### File Responsibilities

**App.js**: Entry point, renders Home screen

**Home.js**: 
- Manages state (noteText, isPreviewMode)
- Handles toggle between modes
- Renders header and content area

**Editor.js**:
- Receives `value` and `onChangeText` as props
- Displays multiline TextInput
- Shows helpful placeholder

**Preview.js**:
- Receives `content` as prop
- Renders Markdown with custom styles
- Shows empty state when no content

---

## How the App Works

### 1. **App Initialization**
```
App.js loads → Renders Home.js
```

### 2. **State Management Flow**
```
User types in Editor
    ↓
onChangeText called
    ↓
setNoteText updates state
    ↓
Component re-renders
    ↓
Editor receives new value
```

### 3. **Toggle Flow**
```
User presses Toggle button
    ↓
toggleMode() called
    ↓
setIsPreviewMode(!isPreviewMode)
    ↓
Component re-renders
    ↓
Ternary operator chooses Preview or Editor
```

### 4. **Component Communication (Props)**
```
Home (parent)
    ↓ passes props
Editor (child)
    ↑ calls onChangeText
Home updates state
```

---

## StyleSheet API

### Creating Styles
```javascript
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
```

**Why use StyleSheet.create()**:
- Validates style properties
- Optimizes performance
- Provides better error messages

### Common Style Properties

**Layout**:
- `flex`: Flexbox sizing (1 = take all available space)
- `flexDirection`: 'row' or 'column'
- `justifyContent`: 'center', 'space-between', etc.
- `alignItems`: 'center', 'flex-start', etc.

**Spacing**:
- `padding`: Space inside element
- `margin`: Space outside element
- `paddingHorizontal`: Left + right padding
- `paddingVertical`: Top + bottom padding

**Text**:
- `fontSize`: Size in pixels
- `fontWeight`: 'bold', 'normal', '600', etc.
- `color`: Text color
- `lineHeight`: Space between lines

**Border**:
- `borderWidth`: Border thickness
- `borderColor`: Border color
- `borderRadius`: Rounded corners

**Background**:
- `backgroundColor`: Background color

---

## Key Differences: React Native vs Web

| Concept | Web (HTML/CSS) | React Native |
|---------|---------------|--------------|
| Container | `<div>` | `<View>` |
| Text | Plain text or `<p>` | Must use `<Text>` |
| Button | `<button>` | `<TouchableOpacity>` |
| Input | `<input>` or `<textarea>` | `<TextInput>` |
| Styling | CSS files | JavaScript StyleSheet |
| Scrolling | Automatic | Must use `<ScrollView>` |
| Units | px, em, rem, % | Only numbers (density-independent pixels) |

---

## Common Patterns Used

### 1. **Controlled Components**
```javascript
<TextInput
  value={noteText}           // State controls the value
  onChangeText={setNoteText} // Updates state on change
/>
```

### 2. **Conditional Rendering**
```javascript
{isPreviewMode ? (
  <Preview content={noteText} />
) : (
  <Editor value={noteText} onChangeText={setNoteText} />
)}
```

### 3. **Props Passing**
```javascript
// Parent
<Editor value={noteText} onChangeText={setNoteText} />

// Child
const Editor = ({ value, onChangeText }) => {
  return <TextInput value={value} onChangeText={onChangeText} />;
};
```

---

## Performance Considerations

### Why We Use These Patterns

**1. Controlled Components**:
- Single source of truth (state)
- Easier to validate and manipulate data
- Predictable behavior

**2. Component Separation**:
- Reusability (Editor and Preview can be used elsewhere)
- Easier testing
- Better organization

**3. StyleSheet.create()**:
- Styles are created once, not on every render
- Better performance

---

## Debugging Tips

### 1. **Console Logging**
```javascript
console.log('Current note:', noteText);
```
- View in Metro bundler terminal
- Helps track state changes

### 2. **React DevTools**
- Install React Native Debugger
- Inspect component tree
- View state and props

### 3. **Common Errors**

**"Text strings must be rendered within a <Text> component"**
- Solution: Wrap all text in `<Text>` tags

**"undefined is not an object (evaluating 'props.value')"**
- Solution: Check if props are being passed correctly

**"Invariant Violation: Element type is invalid"**
- Solution: Check import statements and component names

---

## Expo-Specific Features

### 1. **Hot Reloading**
- Save file → App automatically refreshes
- Preserves state (usually)

### 2. **QR Code Testing**
- Scan QR code with Expo Go app
- Test on real device without cables

### 3. **expo-status-bar**
- Cross-platform status bar component
- Easier than React Native's StatusBar

---

## Extension Ideas (Not Implemented)

### 1. **AsyncStorage Persistence**
```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';

// Save note
await AsyncStorage.setItem('note', noteText);

// Load note
const savedNote = await AsyncStorage.getItem('note');
```

### 2. **Multiple Notes**
- Array of notes instead of single note
- FlatList to display all notes
- Navigation to edit individual notes

### 3. **Export Functionality**
- Share note as text file
- Copy to clipboard
- Email note

---

## Summary

This app demonstrates:
✅ **State management** with useState  
✅ **Component composition** (Editor, Preview, Home)  
✅ **Props passing** (parent to child communication)  
✅ **Conditional rendering** (toggle between modes)  
✅ **Third-party library integration** (Markdown)  
✅ **Styling** with StyleSheet  
✅ **User input handling** with TextInput  
✅ **Touch interactions** with TouchableOpacity  

**Core React Native concepts covered**:
- Components (View, Text, TextInput, ScrollView, SafeAreaView)
- Hooks (useState)
- Props and state
- Styling
- Event handling

**Assignment requirements met**:
✅ Create/edit a single note  
✅ Toggle between edit and preview mode  
✅ Markdown rendering with react-native-markdown-display  
✅ Clean folder structure  
✅ Well-commented code  

---

## Questions & Answers

**Q: Why use useState instead of regular variables?**  
A: Regular variables don't trigger re-renders. useState tells React to update the UI when data changes.

**Q: Why separate Editor and Preview into different files?**  
A: Modularity, reusability, and easier maintenance. Each component has a single responsibility.

**Q: Can I use CSS files?**  
A: No, React Native uses JavaScript objects for styling, not CSS files.

**Q: Why SafeAreaView?**  
A: Modern phones have notches and rounded corners. SafeAreaView prevents content from being hidden.

**Q: What's the difference between View and ScrollView?**  
A: View is static, ScrollView allows scrolling when content is larger than screen.

---

**End of Documentation** 📚
