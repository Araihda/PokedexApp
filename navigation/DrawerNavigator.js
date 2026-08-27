import React from 'react';

import {
  createDrawerNavigator,
} from '@react-navigation/drawer';

import { Ionicons } from '@expo/vector-icons';

import TabNavigator
  from './TabNavigator';

import SettingsScreen
  from '../screens/SettingsScreen';

import HelpScreen
  from '../screens/HelpScreen';

import LogoutScreen
  from '../screens/LogoutScreen';

const Drawer =
  createDrawerNavigator();

export default function DrawerNavigator() {

  return (

    <Drawer.Navigator

      screenOptions={{
        headerShown: true,

        drawerActiveTintColor:
          '#E53935',
      }}

    >

      <Drawer.Screen

        name="Pokedex"

        component={TabNavigator}

        options={{

          drawerIcon:
            ({ color, size }) => (

              <Ionicons
                name="home-outline"
                size={size}
                color={color}
              />

            ),

        }}

      />

      <Drawer.Screen

        name="Settings"

        component={SettingsScreen}

        options={{

          drawerIcon:
            ({ color, size }) => (

              <Ionicons
                name="settings-outline"
                size={size}
                color={color}
              />

            ),

        }}

      />

      <Drawer.Screen

        name="Help & Support"

        component={HelpScreen}

        options={{

          drawerIcon:
            ({ color, size }) => (

              <Ionicons
                name="help-circle-outline"
                size={size}
                color={color}
              />

            ),

        }}

      />

      <Drawer.Screen

        name="Logout"

        component={LogoutScreen}

        options={{

          drawerIcon:
            ({ color, size }) => (

              <Ionicons
                name="log-out-outline"
                size={size}
                color={color}
              />

            ),

        }}

      />

    </Drawer.Navigator>

  );
}