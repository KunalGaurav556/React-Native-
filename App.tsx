import React from "react";
import {  Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const App =()=>{
  let a = 10;
  console.log("the value of a is  --->",a)
  return (
    <SafeAreaView>
      <View>
        <Text>Hello there</Text>
        <Text>Hello there</Text>
        <Text>Hello there</Text>
        <Text>Hello there{a}</Text>
        <Text>Hello there</Text>
      </View>
    </SafeAreaView>
  )
}
export default App;