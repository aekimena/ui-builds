import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/HomeScreen";
import { screenNames } from "./screenNames";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Feather from "@expo/vector-icons/Feather";
import { colors } from "../constants/colors";
import { LabelText } from "../components/textComponents/LabelText";
import AntDesign from "@expo/vector-icons/AntDesign";
import { globalStyles } from "../constants/styles";
import Tab1 from "../screens/tabs__1/Tab1";
import Tab2 from "../screens/tabs__1/Tab2";
import Tab3 from "../screens/tabs__1/Tab3";
import Tab4 from "../screens/tabs__1/Tab4";
import Tab5 from "../screens/tabs__1/Tab5";
import Entypo from "@expo/vector-icons/Entypo";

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

        switch (label) {
          case "Home":
            icon = <Feather name="home" size={16} color={iconColor} />;
            break;
          case "Statistic":
            icon = <AntDesign name="line-chart" size={16} color={iconColor} />;
            break;
          case "Cards":
            icon = <AntDesign name="credit-card" size={16} color={iconColor} />;
            break;
          case "Profile":
            icon = <Feather name="user" size={16} color={iconColor} />;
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
            {label == "scan" ? (
              <View
                style={{
                  height: 50,
                  width: 50,
                  backgroundColor: "#cefb40",
                  borderRadius: 45,
                  ...globalStyles.allCenter,
                }}
              >
                <AntDesign name="plus" size={16} color={colors.iconPrimary} />
              </View>
            ) : (
              <View
                style={{
                  ...globalStyles.allCenter,
                  height: 50,
                  width: 50,
                  borderRadius: 50,
                  backgroundColor: isFocused
                    ? "rgba(206, 251, 64, 0.08)"
                    : "transparent",
                }}
              >
                {icon}

                {/* <LabelText
                  title={label}
                  style={{ color: iconColor, fontSize: 10.5 }}
                /> */}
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
      <Tab.Screen name={"tab3"} component={Tab3} options={{ title: "scan" }} />
      <Tab.Screen name={"tab4"} component={Tab4} options={{ title: "Cards" }} />
      <Tab.Screen name={"tab5"} component={Tab5} />
    </Tab.Navigator>
  );
};

export default TabsNavigator;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#fff",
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
});
