import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './LoginScreen';
import AnaClara from './Alunos/AnaClara';
import Cauan from './Alunos/Cauan';
import Mateus from './Alunos/Mateus';
import Savila from './Alunos/Savila';
import Isau from './Alunos/Isau';
import Carlos from './Alunos/Carlos';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen 
          name="Login" 
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="AnaClara" component={AnaClara} />
        <Stack.Screen name="Cauan" component={Cauan} />
        <Stack.Screen name="Mateus" component={Mateus} />
        <Stack.Screen name="Savila" component={Savila} />
        <Stack.Screen name="Isau" component={Isau} />
        <Stack.Screen name="Carlos" component={Carlos} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}