import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import UIScreen from "../screens/UIScreen";
import { screenNames } from "./screenNames";
import UiScreen__2 from "../screens/UiScreen__2";

const Stack = createNativeStackNavigator();

const ScreenNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* <Stack.Screen name="UI_SCREEN" component={UIScreen} /> */}
      <Stack.Screen name={screenNames.uiScreen} component={UiScreen__2} />
    </Stack.Navigator>
  );
};

export default ScreenNavigator;

const styles = StyleSheet.create({});
