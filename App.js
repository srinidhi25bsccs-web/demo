import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import WelcomeScreen from './src/screens/WelcomeScreen';
import theme from './src/theme/theme';

export default function App() {
  const handleLogin = () => {
    // Navigate to Login screen
  };

  const handleRegister = () => {
    // Navigate to Register screen
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={theme.colors.background}
      />
      <WelcomeScreen onLogin={handleLogin} onRegister={handleRegister} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
});
