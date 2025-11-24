import React, { useState } from "react";
import { View, StyleSheet, Text, Pressable } from "react-native";
import Svg, { G, Circle, Path } from "react-native-svg";
import { ScreenLayout } from "../layouts/ScreenLayout";
import { Vspacer } from "../components/spacer/Vspacer";
import { globalStyles } from "../constants/styles";
import { LabelText } from "../components/textComponents/LabelText";
import Feather from "@expo/vector-icons/Feather";
import { colors } from "../constants/colors";

const InteractiveDoughnutChart = () => {
  const baseSize = 250;
  const baseStrokeWidth = 25;
  const activeStrokeWidth = 32;

  const padding = (activeStrokeWidth - baseStrokeWidth) / 2;
  const size = baseSize + padding * 2;

  const radius = (baseSize - baseStrokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const data = [
    { label: "Facebook", value: 45, color: "#264653" },
    { label: "TikTok", value: 30, color: "#4a5759" },
    { label: "Instagram", value: 15, color: "#dedbd2" },
    { label: "Other", value: 10, color: "#b0c4b1" },
  ];

  const total = data.reduce((sum, item) => sum + item.value, 0);
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Calculate segment positions and paths for pressable areas
  const segments = data.map((item, index) => {
    const startOffset = data
      .slice(0, index)
      .reduce((sum, seg) => sum + (seg.value / total) * circumference, 0);
    const segmentLength = (item.value / total) * circumference;

    // Calculate angles for pressable path
    const startAngle = (startOffset / circumference) * 360;
    const endAngle = startAngle + (segmentLength / circumference) * 360;

    return {
      ...item,
      startOffset,
      length: segmentLength,
      startAngle,
      endAngle,
    };
  });

  const selected = segments[selectedIndex];

  // Function to create pressable path for a segment
  const createSegmentPath = (segment) => {
    const center = size / 2;
    const innerRadius = radius - baseStrokeWidth / 2;
    const outerRadius = radius + baseStrokeWidth / 2;

    const startAngleRad = (segment.startAngle * Math.PI) / 180;
    const endAngleRad = (segment.endAngle * Math.PI) / 180;

    const x1 = center + innerRadius * Math.cos(startAngleRad);
    const y1 = center + innerRadius * Math.sin(startAngleRad);
    const x2 = center + outerRadius * Math.cos(startAngleRad);
    const y2 = center + outerRadius * Math.sin(startAngleRad);
    const x3 = center + outerRadius * Math.cos(endAngleRad);
    const y3 = center + outerRadius * Math.sin(endAngleRad);
    const x4 = center + innerRadius * Math.cos(endAngleRad);
    const y4 = center + innerRadius * Math.sin(endAngleRad);

    const largeArcFlag = segment.endAngle - segment.startAngle <= 180 ? 0 : 1;

    return [
      `M ${x1} ${y1}`,
      `L ${x2} ${y2}`,
      `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${x3} ${y3}`,
      `L ${x4} ${y4}`,
      `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${x1} ${y1}`,
      "Z",
    ].join(" ");
  };

  return (
    <ScreenLayout backgroundColor="#EEEEEE">
      <View style={{ paddingHorizontal: 20 }}>
        <Vspacer size={10} />
        <View style={{ ...globalStyles.flexRowBtw }}>
          <View>
            <LabelText
              title="Top Traffic"
              style={{ ...globalStyles.font20Semibold, fontSize: 22 }}
            />
            <LabelText
              title="Channels"
              style={{ ...globalStyles.font18Medium, color: "#9d9d9d" }}
            />
          </View>
          <Pressable style={styles.headerBtn}>
            <Feather
              name="arrow-up-right"
              size={20}
              color={colors.iconSecondary}
            />
          </Pressable>
        </View>
      </View>
      <Vspacer size={20} />
      <View style={styles.container}>
        <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <G rotation="-90" origin={`${size / 2}, ${size / 2}`}>
            <Circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke={"#f2f2f2"}
              strokeWidth={baseStrokeWidth}
              fill={"transparent"}
            />
            {segments.map((segment, index) => (
              <Circle
                key={index}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke={segment.color}
                strokeWidth={baseStrokeWidth}
                strokeDasharray={[segment.length, circumference]}
                strokeDashoffset={-segment.startOffset}
                fill={"transparent"}
                opacity={selectedIndex === index ? 0 : 0.8}
              />
            ))}
            <Circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke={selected.color}
              strokeWidth={activeStrokeWidth}
              strokeDasharray={[selected.length, circumference]}
              strokeDashoffset={-selected.startOffset}
              fill="transparent"
            />
            {segments.map((segment, index) => (
              <Path
                key={`pressable-${index}`}
                d={createSegmentPath(segment)}
                fill="transparent"
                onPress={() => setSelectedIndex(index)}
              />
            ))}
          </G>
        </Svg>
        <View style={styles.center}>
          <LabelText
            title={selected.label}
            style={{ ...globalStyles.font14Semibold, fontSize: 15 }}
          />
          <LabelText
            title={selected.value + "%"}
            style={{ ...globalStyles.font18Medium, fontSize: 40 }}
          />
        </View>
      </View>
      <Vspacer size={10} />
      <View style={{ paddingHorizontal: 20 }}>
        {data.map((item, index) => (
          <View key={index}>
            <View style={{ ...globalStyles.flexRowBtw, paddingVertical: 15 }}>
              <View style={{ ...globalStyles.flexRow, gap: 10 }}>
                <View
                  style={[styles.insightsDot, { backgroundColor: item.color }]}
                />
                <LabelText
                  title={item.label.toUpperCase()}
                  style={{ ...globalStyles.font14Semibold, fontSize: 12 }}
                />
              </View>
              <LabelText
                title={`${item.value}%`}
                style={{ ...globalStyles.font14Medium, color: "#676767" }}
              />
            </View>
            {index !== data.length - 1 && <View style={styles.separator} />}
          </View>
        ))}
      </View>
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    // flex: 1,
    width: "100%",
    height: 300,
  },
  center: {
    position: "absolute",
    alignItems: "center",
  },
  title: {
    fontSize: 15,
    color: "#555",
    fontWeight: "600",
  },
  value: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#222",
  },
  headerBtn: {
    height: 45,
    width: 45,
    borderRadius: 45,
    backgroundColor: "#fff",
    ...globalStyles.allCenter,
  },
  insightsDot: {
    height: 8,
    width: 8,
    borderRadius: 8,
  },
  separator: {
    height: 0.5,
    width: "100%",
    backgroundColor: "#737373",
    marginVertical: 5,
  },
});

export default InteractiveDoughnutChart;
