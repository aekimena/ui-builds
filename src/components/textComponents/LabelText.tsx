import { StyleSheet, Text, TextStyle, View } from "react-native";
import React from "react";
import { colors } from "../../constants/colors";
import { globalStyles } from "../../constants/styles";

export const LabelText = ({
  title,
  style,
  numberOfLines,
}: {
  title: string;
  style?: TextStyle;
  numberOfLines?: number;
}) => {
  return (
    <Text
      numberOfLines={numberOfLines || undefined}
      style={{
        color: colors.textPrimary,
        ...globalStyles.font14Medium,
        ...style,
      }}
    >
      {title}
    </Text>
  );
};

const styles = StyleSheet.create({});
