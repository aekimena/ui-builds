import { StyleSheet, Text, View } from "react-native";
import React from "react";
import {
  createBottomTabNavigator,
  useBottomTabBarHeight,
} from "@react-navigation/bottom-tabs";
import { screenNames } from "./screenNames";
import HomeScreen from "../screens/HomeScreen";
import InsightsScreen from "../screens/InsightsScreen";
import CardsScreen from "../screens/CardsScreen";
import AccountScreen from "../screens/AccountScreen";
import Ionicons from "@expo/vector-icons/Ionicons";
import Feather from "@expo/vector-icons/Feather";
import Entypo from "@expo/vector-icons/Entypo";
import { colors } from "../constants/colors";
import { globalStyles } from "../constants/styles";
import { LabelText } from "../components/textComponents/LabelText";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import AntDesign from "@expo/vector-icons/AntDesign";
import { BlurView } from "expo-blur";

const DummyScreen = () => {
  return <View style={{ flex: 1 }}></View>;
};

const inscreenColors = {
  primary: "#69CB6D",
  antiWhite: "#ececec",
  white: "#fff",
};

const Tab = createBottomTabNavigator();
const TabsNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { ...styles.tabBarStyle },
        tabBarItemStyle: {
          // paddingTop: 10,
        },
        tabBarBackground: () => (
          <BlurView
            tint="dark"
            intensity={50}
            style={{
              flex: 1,
              // backgroundColor: "rgba(28,28,28,0.85)",
              backgroundColor: "rgba(0,0,0,0.2)",
            }}
            experimentalBlurMethod="dimezisBlurView"
          />
        ),

        tabBarInactiveTintColor: inscreenColors.antiWhite,
        tabBarActiveTintColor: inscreenColors.primary,
        tabBarLabel: (val) => (
          <LabelText
            title={val.children}
            style={{
              ...globalStyles.font14Medium,
              fontSize: 8,
              color: inscreenColors.antiWhite,
            }}
          />
        ),
      }}
      // screenOptions={{
      //   headerShown: false,
      //   tabBarStyle: {
      //     position: "absolute",
      //     bottom: 50,
      //     left: 20,
      //     right: 20,
      //     borderRadius: 25,
      //     height: 60,
      //     backgroundColor: "rgba(255,255,255,0.9)",
      //     borderTopWidth: 0,
      //     elevation: 5, // Android shadow
      //     shadowColor: "#000",
      //     shadowOpacity: 0.1,
      //     shadowOffset: { width: 0, height: 2 },
      //     shadowRadius: 10,
      //   },
      // }}
    >
      <Tab.Screen
        name={screenNames.home}
        component={HomeScreen}
        options={{
          title: "Explore",
          tabBarIcon: (val) => (
            // <Feather name="home" color={val.color} size={17} />
            <Ionicons name="navigate-circle" size={22} color={val.color} />
          ),
        }}
      />
      <Tab.Screen
        name={"screen-3"}
        component={DummyScreen}
        options={{
          title: "Trip plan",
          tabBarIcon: (val) => (
            // <Feather name="home" color={val.color} size={17} />
            <Feather name="calendar" color={val.color} size={17} />
          ),
        }}
      />
      <Tab.Screen
        name={"screen-2"}
        component={DummyScreen}
        options={{
          title: "My trip",
          tabBarIcon: (val) => (
            // <Feather name="home" color={val.color} size={17} />
            <Feather name="plus" color={val.color} size={17} />
          ),
        }}
      />
      <Tab.Screen
        name={"screen-4"}
        component={DummyScreen}
        options={{
          title: "Favorite",
          tabBarIcon: (val) => (
            // <Feather name="home" color={val.color} size={17} />
            <Feather name="heart" color={val.color} size={17} />
          ),
        }}
      />
      <Tab.Screen
        name={"screen-5"}
        component={DummyScreen}
        options={{
          title: "Messages",
          tabBarIcon: (val) => (
            // <Feather name="home" color={val.color} size={17} />
            <Feather name="mail" color={val.color} size={17} />
          ),
        }}
      />

      {/* <Tab.Screen
        name={screenNames.insights}
        component={InsightsScreen}
        options={{
          title: "Insight",
          tabBarIcon: (val) => (
            <MaterialIcons name="query-stats" color={val.color} size={17} />
          ),
        }}
      />
      <Tab.Screen
        name={screenNames.cards}
        component={CardsScreen}
        options={{
          title: "Cards",
          tabBarIcon: (val) => (
            <AntDesign name="credit-card" color={val.color} size={17} />
          ),
        }}
      />
      <Tab.Screen
        name={screenNames.account}
        component={AccountScreen}
        options={{
          title: "Account",
          tabBarIcon: (val) => (
            <Feather name="user" color={val.color} size={17} />
          ),
        }}
      /> */}
    </Tab.Navigator>
  );
};

export default TabsNavigator;

const styles = StyleSheet.create({
  tabBarStyle: {
    // display: "none",
    elevation: 0,
    borderTopWidth: 0,
    // height: 100,
    // borderRadius: 50,
    borderTopRightRadius: 30,
    overflow: "hidden",
    borderTopLeftRadius: 30,
    position: "absolute",
    // backgroundColor: "rgba(103, 103, 103, 1)",
  },
});
