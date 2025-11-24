import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { screenNames } from "./screenNames";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Feather from "@expo/vector-icons/Feather";
import { colors } from "../constants/colors";
import AntDesign from "@expo/vector-icons/AntDesign";
import { globalStyles } from "../constants/styles";
import Tab1 from "../screens/tabs__1/Tab1";
import Tab2 from "../screens/tabs__1/Tab2";
import Tab3 from "../screens/tabs__1/Tab3";
import Tab4 from "../screens/tabs__1/Tab4";
import Tab5 from "../screens/tabs__1/Tab5";
import Entypo from "@expo/vector-icons/Entypo";
import { colors__1 } from "../constants/colors__1";

const Tab = createBottomTabNavigator();

export function MyCustomTabBar({ state, descriptors, navigation }: any) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ ...styles.container, paddingBottom: insets.bottom }}>
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        let icon;
        const isFocused = state.index === index;
        const iconColor = isFocused
          ? colors.iconSecondary
          : colors.iconSecondary;

        const iconSize = 18;

        switch (label) {
          case "Home":
            icon = <Feather name="home" size={iconSize} color={iconColor} />;
            break;
          case "Statistic":
            icon = (
              <AntDesign name="line-chart" size={iconSize} color={iconColor} />
            );
            break;
          case "Calendar":
            icon = isFocused ? (
              <AntDesign
                name="calendar"
                size={iconSize}
                color={colors__1.primary}
              />
            ) : (
              <Entypo name="calendar" size={iconSize} color={iconColor} />
            );
            break;
          case "Profile":
            icon = <Feather name="user" size={iconSize} color={iconColor} />;
            break;
        }

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            onPress={onPress}
            style={[styles.tab]}
          >
            {label == "add" ? (
              <View style={styles.addOuterBtn}>
                <View style={styles.addInerBtn}>
                  <AntDesign name="plus" size={15} color={colors__1.success} />
                </View>
              </View>
            ) : (
              <View
                style={{
                  height: 40,
                  width: 40,
                  borderRadius: 40,
                  backgroundColor: isFocused
                    ? colors__1.primary200
                    : "transparent",
                  ...globalStyles.allCenter,
                }}
              >
                {icon}
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const TabsNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <MyCustomTabBar {...props} />}
    >
      <Tab.Screen
        name={screenNames.home}
        component={Tab1}
        options={{ title: "Home" }}
      />
      <Tab.Screen
        name={"tab2"}
        component={Tab2}
        options={{ title: "Statistic" }}
      />
      <Tab.Screen name={"tab3"} component={Tab3} options={{ title: "add" }} />
      <Tab.Screen
        name={"tab4"}
        component={Tab4}
        options={{ title: "Calendar" }}
      />
      <Tab.Screen
        name={"tab5"}
        component={Tab5}
        options={{ title: "Profile" }}
      />
    </Tab.Navigator>
  );
};

export default TabsNavigator;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: colors__1.primary100,
    // borderTopColor: "#ddd",
    // borderTopWidth: 1,
    paddingVertical: 10,
    alignItems: "center",
  },
  tab: {
    flex: 1,
    alignItems: "center",
    gap: 3,
  },
  activeTab: {
    borderTopWidth: 2,
    borderTopColor: "#673ab7",
  },
  addOuterBtn: {
    height: 50,
    width: 50,
    borderRadius: 50,
    ...globalStyles.allCenter,
    backgroundColor: colors__1.success,
  },
  addInerBtn: {
    height: 30,
    width: 30,
    borderRadius: 30,
    ...globalStyles.allCenter,
    backgroundColor: "#fff",
  },
});
