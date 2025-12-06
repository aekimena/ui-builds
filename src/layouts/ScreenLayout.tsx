import { StatusBar, StyleSheet, Text, View } from "react-native";
import React from "react";
import { colors } from "../constants/colors";
import { Vspacer } from "../components/spacer/Vspacer";

export const ScreenLayout = ({
  children,
  backgroundColor,
  translucent = false,
  statusBarBackgroundColor,
}: {
  children: React.ReactNode;
  backgroundColor?: string;
  statusBarBackgroundColor?: string;
  translucent?: boolean;
}) => {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: backgroundColor || colors.background,
      }}
    >
      <StatusBar
        translucent={translucent}
        backgroundColor={statusBarBackgroundColor || "transparent"}
        barStyle="light-content"
      />
      <View style={{ marginTop: StatusBar?.currentHeight || 20 }} />
      {children}
    </View>
  );
};

const styles = StyleSheet.create({});
