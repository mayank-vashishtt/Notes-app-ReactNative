# 📝 React Native Notes App - Enhanced

A beautiful and feature-rich notes application built with React Native and Expo. Write notes in Markdown format, preview them with beautiful formatting, and manage multiple notes with persistent storage.

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## ✨ Features

### 🏠 Home Screen
- **Notes List**: View all your notes in beautiful card layouts
- **Smart Previews**: See title and content preview for each note
- **Note Count**: Track total number of notes
- **Empty State**: Helpful guidance when starting fresh

### ➕ Create & Edit
- **Floating Action Button**: Quick access to create new notes
- **Markdown Editor**: Write notes with full Markdown support
- **Live Preview**: Toggle between edit and preview modes
- **Auto-save**: Smart save with unsaved changes detection

### 💾 Data Management
- **Persistent Storage**: Notes saved with AsyncStorage
- **Delete Notes**: Remove unwanted notes with confirmation
- **Smart Timestamps**: Shows "5m ago", "2h ago", or date
- **Auto-sort**: Notes sorted by last updated

### 🎨 Beautiful UI
- Modern card-based design
- Smooth navigation animations
- Professional color scheme
- Responsive layouts
- Shadow effects and visual polish

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **Expo Go** app on your phone:
  - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
  - [Android Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/rn-assignment-<your-name>.git
   cd rn-assignment-<your-name>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npx expo start
   ```

4. **Open on your phone**
   - **iOS**: Open Camera app and scan the QR code
   - **Android**: Open Expo Go app and scan the QR code

### Alternative: Run on Emulator

```bash
# iOS Simulator (Mac only)
npx expo start --ios

# Android Emulator
npx expo start --android

# Web Browser
npx expo start --web
```

## 📦 Tech Stack

- **Framework**: React Native with Expo SDK 52
- **Navigation**: React Navigation 7.x
- **Storage**: AsyncStorage
- **Markdown**: react-native-markdown-display
- **Language**: JavaScript (ES6+)

## 📁 Project Structure

```
rn-notes-app/
├── App.js                          # Navigation setup
├── src/
│   ├── components/
│   │   ├── Editor.js              # Markdown text editor
│   │   ├── Preview.js             # Markdown preview renderer
│   │   └── NoteItem.js            # Note list item component
│   └── screens/
│       ├── NotesList.js           # Home screen with notes list
│       └── NoteEditor.js          # Note editing screen
├── package.json
├── README.md
└── notes.md                        # Technical documentation
```

## 🎯 Markdown Support

The app supports full Markdown formatting:

```markdown
# Headers (H1-H4)
**Bold** and *Italic* text
- Bullet lists
1. Numbered lists
`Inline code`
> Blockquotes
---
Horizontal rules
[Links](https://example.com)
```

## 📱 Screenshots

### Home Screen
- Clean list of all notes
- Floating + button for new notes
- Note count in header

### Note Editor
- Markdown text editor
- Toggle between Edit and Preview
- Save button with confirmation
- Back navigation with unsaved changes warning

## 🎓 Assignment Details

**Course**: React Native Development  
**Assignment**: Assignment D - Simple Notes App with Markdown Preview  
**Enhanced Features**: Multi-screen navigation, persistent storage, professional UI

### Requirements Met ✅

- ✅ Create/edit notes
- ✅ Toggle between edit and preview modes
- ✅ Markdown rendering with custom styling
- ✅ Clean folder structure
- ✅ Well-commented code
- ✅ Professional UI/UX

### Bonus Features ⭐

- ✅ Multiple notes support
- ✅ AsyncStorage persistence
- ✅ React Navigation
- ✅ Delete functionality
- ✅ Smart timestamps
- ✅ Empty state handling
- ✅ Unsaved changes detection

## 📚 Documentation

- **[notes.md](./notes.md)**: Complete technical documentation explaining every command, component, and concept used in the app
- **Code Comments**: Comprehensive JSDoc comments throughout the codebase

## 🛠️ Development

### Available Scripts

```bash
# Start development server
npm start

# Start with cache clear
npx expo start -c

# Run on iOS
npx expo start --ios

# Run on Android
npx expo start --android

# Run on web
npx expo start --web
```

### Key Dependencies

```json
{
  "expo": "~52.0.0",
  "react": "18.3.1",
  "react-native": "0.76.5",
  "@react-navigation/native": "^7.x",
  "@react-navigation/native-stack": "^7.x",
  "@react-native-async-storage/async-storage": "^2.x",
  "react-native-markdown-display": "^7.0.2"
}
```

## 🐛 Troubleshooting

**App won't start?**
- Ensure you're in the project directory
- Run `npm install` to install dependencies
- Try clearing cache: `npx expo start -c`

**QR code not working?**
- Ensure phone and computer are on same WiFi
- Try typing the URL manually in Expo Go
- Use tunnel mode: `npx expo start --tunnel`

**Notes not saving?**
- Check AsyncStorage permissions
- Look for errors in Metro bundler console
- Try clearing app data and restarting

## 🤝 Contributing

This is an educational project created for a React Native course assignment. Feel free to fork and experiment!

## 📄 License

This project is created for educational purposes.

## 👨‍💻 Author

**Assignment Submission**: React Native Course - Assignment Day  
**Date**: November 2025

---

**Enjoy taking beautiful notes!** ✨📝

For detailed technical documentation, see [notes.md](./notes.md)
