import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { NavigationContainer } from '@react-navigation/native';
import AppNavigation from './src/components/Navigation';

const AppPro = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* <View style={{ flex: 1, paddingTop: 80 }}> */}
        {/* <PassGen /> */}
        {/* <FlatData/> */}
      {/* </View> */}
       {/* <View style={{ flex: 1, paddingTop: 80 }}>
        <AccessCamera/>
       </View> */}

        <NavigationContainer>
            <AppNavigation/>
        </NavigationContainer>
    </SafeAreaView>
  );
};

export default AppPro;
