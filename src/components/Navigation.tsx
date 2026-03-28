import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStack } from '../constants/types';
import CoverScreen from '../screens/CoverScreen';
import SelectorScreen from '../screens/SelectorScreen';
import StoryScreen from '../screens/StoryScreen';

const Stack = createNativeStackNavigator<RootStack>();

export default function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Cover"
        screenOptions={{
          headerShown: false,
          animation: 'fade',
          contentStyle: { backgroundColor: '#09090a' },
        }}
      >
        <Stack.Screen name="Cover"    component={CoverScreen} />
        <Stack.Screen name="Selector" component={SelectorScreen} />
        <Stack.Screen name="Story"    component={StoryScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
