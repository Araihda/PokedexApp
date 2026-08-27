import React from 'react';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';

import PokemonDetailsScreen
  from '../screens/PokemonDetailsScreen';

const Stack =
  createNativeStackNavigator();

export default function StackNavigator() {

  return (

    <Stack.Navigator>

      <Stack.Screen
        name="HomeScreen"
        component={HomeScreen}

        options={{
          title: 'Pokédex',
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="PokemonDetails"
        component={PokemonDetailsScreen}

        options={{
          title: 'Pokemon Details',

          headerStyle: {
            backgroundColor: '#E53935',
          },

          headerTintColor: '#FFFFFF',

          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      />

    </Stack.Navigator>

  );
}