import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { ScreenLayout } from "./src/layouts/ScreenLayout";
import { NavigationContainer } from "@react-navigation/native";
import RootNavigator from "./src/navigation/RootNavigator";
import { useFonts } from "expo-font";
import { GestureHandlerRootView } from "react-native-gesture-handler";

const App = () => {
  const [fontsLoaded] = useFonts({
    OpenSansBold: require("./src/assets/fonts/OpenSans-Bold.ttf"),
    OpenSansLight: require("./src/assets/fonts/OpenSans-Light.ttf"),
    OpenSansMedium: require("./src/assets/fonts/OpenSans-Medium.ttf"),
    OpenSansSemiBold: require("./src/assets/fonts/OpenSans-SemiBold.ttf"),
    FederoRegular: require("./src/assets/fonts/Federo-Regular.ttf"),
    PlayRegular: require("./src/assets/fonts/Play-Regular.ttf"),
  });
  if (!fontsLoaded) {
    return null; // or a splash/loading component
  }
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </GestureHandlerRootView>
  );
};

export default App;

const styles = StyleSheet.create({});
