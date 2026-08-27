import React from 'react';

import {
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';

import { Ionicons } from '@expo/vector-icons';

import StackNavigator
  from './StackNavigator';

import AboutScreen
  from '../screens/AboutScreen';

const Tab =
  createBottomTabNavigator();

export default function TabNavigator() {

  return (

    <Tab.Navigator

      screenOptions={({ route }) => ({

        headerShown: false,

        tabBarActiveTintColor:
          '#E53935',

        tabBarInactiveTintColor:
          '#777',

        tabBarIcon:
          ({ focused, color, size }) => {

            let iconName;

            if (route.name === 'Home') {

              iconName = focused
                ? 'home'
                : 'home-outline';

            } else {

              iconName = focused
                ? 'information-circle'
                : 'information-circle-outline';

            }

            return (

              <Ionicons
                name={iconName}
                size={size}
                color={color}
              />

            );
          },

      })}

    >

      <Tab.Screen
        name="Home"
        component={StackNavigator}
      />

      <Tab.Screen
        name="About"
        component={AboutScreen}
      />

    </Tab.Navigator>

  );
}