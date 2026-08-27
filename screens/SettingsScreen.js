import React, { useState } from 'react';

import {
  View,
  Text,
  Switch,
  StyleSheet,
  Alert,
} from 'react-native';

export default function SettingsScreen() {

  const [notifications, setNotifications] = useState(true);

  const [darkMode, setDarkMode] = useState(false);

  const toggleNotifications = () => {
    setNotifications((previous) => !previous);
  };

  const toggleDarkMode = () => {
    setDarkMode((previous) => !previous);
  };

  return (
    <View
      style={[
        styles.container,
        darkMode && styles.darkContainer,
      ]}
    >

      <Text
        style={[
          styles.title,
          darkMode && styles.darkText,
        ]}
      >
        Settings
      </Text>

      {/* Notifications */}

      <View
        style={[
          styles.settingRow,
          darkMode && styles.darkCard,
        ]}
      >

        <View style={styles.settingInfo}>

          <Text
            style={[
              styles.settingTitle,
              darkMode && styles.darkText,
            ]}
          >
            Notifications
          </Text>

          <Text
            style={[
              styles.description,
              darkMode && styles.darkDescription,
            ]}
          >
            Receive notifications from the app
          </Text>

        </View>

        <Switch
          value={notifications}
          onValueChange={toggleNotifications}
        />

      </View>

      {/* Dark Mode */}

      <View
        style={[
          styles.settingRow,
          darkMode && styles.darkCard,
        ]}
      >

        <View style={styles.settingInfo}>

          <Text
            style={[
              styles.settingTitle,
              darkMode && styles.darkText,
            ]}
          >
            Dark Mode
          </Text>

          <Text
            style={[
              styles.description,
              darkMode && styles.darkDescription,
            ]}
          >
            Change the appearance of the settings screen
          </Text>

        </View>

        <Switch
          value={darkMode}
          onValueChange={toggleDarkMode}
        />

      </View>

      {/* App Information */}

      <View
        style={[
          styles.infoCard,
          darkMode && styles.darkCard,
        ]}
      >

        <Text
          style={[
            styles.infoTitle,
            darkMode && styles.darkText,
          ]}
        >
          Current Settings
        </Text>

        <Text
          style={[
            styles.infoText,
            darkMode && styles.darkDescription,
          ]}
        >
          Notifications:{' '}
          {notifications ? 'Enabled' : 'Disabled'}
        </Text>

        <Text
          style={[
            styles.infoText,
            darkMode && styles.darkDescription,
          ]}
        >
          Dark Mode:{' '}
          {darkMode ? 'Enabled' : 'Disabled'}
        </Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,

    padding: 20,

    backgroundColor: '#F5F5F5',
  },

  darkContainer: {
    backgroundColor: '#1E1E1E',
  },

  title: {
    fontSize: 32,

    fontWeight: 'bold',

    color: '#E53935',

    marginBottom: 25,
  },

  settingRow: {
    backgroundColor: '#FFFFFF',

    padding: 18,

    borderRadius: 15,

    marginBottom: 15,

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'space-between',

    elevation: 2,
  },

  darkCard: {
    backgroundColor: '#2C2C2C',
  },

  settingInfo: {
    flex: 1,

    marginRight: 15,
  },

  settingTitle: {
    fontSize: 19,

    fontWeight: 'bold',

    color: '#222',

    marginBottom: 5,
  },

  description: {
    fontSize: 14,

    color: '#777',

    lineHeight: 20,
  },

  darkText: {
    color: '#FFFFFF',
  },

  darkDescription: {
    color: '#BBBBBB',
  },

  infoCard: {
    backgroundColor: '#FFFFFF',

    padding: 20,

    borderRadius: 15,

    marginTop: 10,

    elevation: 2,
  },

  infoTitle: {
    fontSize: 19,

    fontWeight: 'bold',

    color: '#222',

    marginBottom: 15,
  },

  infoText: {
    fontSize: 16,

    color: '#555',

    marginBottom: 10,
  },

});