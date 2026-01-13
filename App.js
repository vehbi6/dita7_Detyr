import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './screens/HomeScreen';
import ListScreen from './screens/ListScreen';

const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="HomeScreen">
        <Stack.Screen 
          name="HomeScreen" 
          component={HomeScreen}
          options={{ title: 'Add User' }}
        />
        <Stack.Screen 
          name="ListScreen" 
          component={ListScreen}
          options={{ title: 'Users List' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;