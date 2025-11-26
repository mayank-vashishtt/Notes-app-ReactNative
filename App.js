import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import NotesList from './src/screens/NotesList';
import NoteEditor from './src/screens/NoteEditor';

const Stack = createNativeStackNavigator();

/**
 * App Component
 * 
 * Root component with React Navigation setup.
 * Screens:
 * - NotesList: Home screen showing all notes
 * - NoteEditor: Create/edit individual notes
 */
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="NotesList"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerTintColor: '#007bff',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 18,
          },
          headerShadowVisible: true,
        }}
      >
        <Stack.Screen 
          name="NotesList" 
          component={NotesList}
          options={{
            headerShown: false, // Custom header in component
          }}
        />
        <Stack.Screen 
          name="NoteEditor" 
          component={NoteEditor}
          options={{
            headerBackVisible: false, // Custom back button
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

