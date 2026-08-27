import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

export default function LogoutScreen({ navigation }) {

  const handleLogout = () => {

    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',

      [
        {
          text: 'Cancel',
          style: 'cancel',
        },

        {
          text: 'Logout',

          style: 'destructive',

          onPress: () => {

            Alert.alert(
              'Logged Out',
              'You have been logged out successfully.'
            );

            navigation.navigate('Pokedex');
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Logout
      </Text>

      <Text style={styles.text}>
        Are you sure you want to logout?
      </Text>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={handleLogout}
      >

        <Text style={styles.buttonText}>
          Logout
        </Text>

      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,

    justifyContent: 'center',

    alignItems: 'center',

    padding: 25,

    backgroundColor: '#F5F5F5',
  },

  title: {
    fontSize: 32,

    fontWeight: 'bold',

    color: '#E53935',

    marginBottom: 15,
  },

  text: {
    fontSize: 17,

    color: '#555',

    marginBottom: 30,

    textAlign: 'center',
  },

  logoutButton: {
    backgroundColor: '#E53935',

    paddingVertical: 14,

    paddingHorizontal: 50,

    borderRadius: 10,
  },

  buttonText: {
    color: '#FFFFFF',

    fontSize: 18,

    fontWeight: 'bold',
  },

});