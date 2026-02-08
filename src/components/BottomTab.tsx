import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';

import AllUsers from './HomeScreen';
import FaouriteScreen from './Favourite';

const Tab = createBottomTabNavigator();

const CreateBottomTab = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={AllUsers} />
      <Tab.Screen name="Favrite" component={FaouriteScreen} />
    </Tab.Navigator>
  );
};

export default CreateBottomTab;
