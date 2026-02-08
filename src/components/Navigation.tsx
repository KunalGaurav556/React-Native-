import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import CreateBottomTab from './BottomTab';

const Stack = createNativeStackNavigator();

const AppNavigation = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* <CreateBottomTab/> */}
      <Stack.Screen name='tab' component={CreateBottomTab}></Stack.Screen>
    </Stack.Navigator>
  );
};

export default AppNavigation;
