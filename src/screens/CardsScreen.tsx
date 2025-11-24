import {
  Dimensions,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React from "react";
import { ScreenLayout } from "../layouts/ScreenLayout";
import { globalStyles } from "../constants/styles";

import Ionicons from "@expo/vector-icons/Ionicons";
import AntDesign from "@expo/vector-icons/AntDesign";
import { colors } from "../constants/colors";
import { LabelText } from "../components/textComponents/LabelText";
import Feather from "@expo/vector-icons/Feather";
import { Vspacer } from "../components/spacer/Vspacer";
import Entypo from "@expo/vector-icons/Entypo";
import Animated, {
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { maskString } from "../utils/helpers";
import { LineChart } from "react-native-gifted-charts";
import { imageIcons } from "../assets/images";
import { LinearGradient } from "expo-linear-gradient";

const WAL_BALANCE = 19938;
const SCREEN_WIDTH = Dimensions.get("window").width;
const CARD_WIDTH = SCREEN_WIDTH - 60;
const SPACING = 5; // gap between cards
const MONTH_EXPENSE = 1729;
const paymentCards = [
  {
    id: "1",
    cardNumber: 675377908754,
    balance: WAL_BALANCE * 0.5,
    gradient: ["#010143", "#0AA3B5", "#55568B"],
  },
  {
    id: "2",
    cardNumber: 675377908754,
    balance: WAL_BALANCE * 0.28,
    gradient: ["#010143", "#33334E", "#00C6FF"],
  },
  {
    id: "3",
    cardNumber: 675377908754,
    balance: WAL_BALANCE * 0.22,
    gradient: ["#0B1F5A", "#33334E", "#FF8A6B"],
  },
];
const monthlyExpenses = [
  { value: 450, label: "Jan" },
  { value: 380, label: "Feb" },
  { value: 204, label: "Mar" },
  { value: 420, label: "Apr" },
  { value: 300, label: "May" },
  { value: 550, label: "Jun" },
  { value: 480, label: "Jul" },
  { value: 700, label: "Aug" },
  { value: 620, label: "Sep" },
  { value: 510, label: "Oct" },
  { value: 580, label: "Nov" },
  { value: 650, label: "Dec" },
];

const AnimatedCard = ({
  item,
  index,
  offsetX,
  CARD_WIDTH,
  SPACING,

  gradient,
  balance,
  cardNumber,
}) => {
  const inputRange = [
    (index - 1) * (CARD_WIDTH + SPACING),
    index * (CARD_WIDTH + SPACING),
    (index + 1) * (CARD_WIDTH + SPACING),
  ];

  const animatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      offsetX.value,
      inputRange,
      [0.9, 1, 0.9],
      "clamp"
    );
    const opacity = interpolate(
      offsetX.value,
      inputRange,
      [0.5, 1, 0.5],
      "clamp"
    );
    return { transform: [{ scale }], opacity };
  });

  return (
    <Animated.View
      style={[
        { height: 190, width: CARD_WIDTH, marginRight: SPACING },
        animatedStyle,
      ]}
    >
      {/* Your LinearGradient and inner content here */}
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          padding: 15,
          width: "100%",
          height: "100%",
          borderRadius: 15,
          justifyContent: "space-between",
        }}
      >
        <View style={{ ...globalStyles.flexRowBtw, gap: 10 }}>
          <Image
            source={imageIcons?.visaIcon}
            style={{
              height: 30,
              width: 50,
            }}
            resizeMode="contain"
          />
          <View style={{ transform: [{ rotateZ: "90deg" }] }}>
            <AntDesign name="wifi" size={20} color={colors.white} />
          </View>
        </View>

        <View style={{ ...globalStyles.flexRowBtw }}>
          <Text
            style={{
              color: colors.white,
              ...globalStyles.font20Semibold,
            }}
          >
            <Text
              style={{
                ...globalStyles.font18Medium,
                fontSize: 15,
              }}
            >
              $
            </Text>
            {balance.toLocaleString("en-US", {
              minimumFractionDigits: 2,
            })}
          </Text>

          <View style={{ ...globalStyles.flexRow, gap: 10 }}>
            <Text
              style={{
                ...globalStyles.font14Medium,
                color: "#dddddd",
              }}
            >
              {maskString(cardNumber.toString())}
            </Text>
            <Ionicons name="copy" size={15} color={colors.white} />
          </View>
        </View>
      </LinearGradient>
    </Animated.View>
  );
};

const CardsScreen = () => {
  const offsetX = useSharedValue(0);

  const cardsScrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      offsetX.value = event.contentOffset.x;
    },
  });
  return (
    <ScreenLayout>
      <View style={{ flex: 1 }}>
        <View style={styles.header}>
          <Pressable>
            <AntDesign name="arrow-left" size={20} color={colors.iconPrimary} />
          </Pressable>
          <LabelText
            title="My Cards"
            style={{ ...globalStyles.font16Semibold }}
          />
          <Feather name="search" size={20} color={colors.iconPrimary} />
        </View>
        <ScrollView>
          <View>
            <Vspacer size={10} />

            <View>
              <LabelText
                title="Total Balance"
                style={{ color: colors.textSecondary, textAlign: "center" }}
              />
              <Vspacer size={5} />
              <Text
                style={{
                  ...globalStyles.font20Semibold,
                  fontSize: 35,
                  textAlign: "center",
                }}
              >
                <Text style={{ ...globalStyles.font18Medium, fontSize: 24 }}>
                  $
                </Text>
                {WAL_BALANCE.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                })}
              </Text>
            </View>
          </View>
          <View>
            <Vspacer size={10} />
            <View style={{ paddingHorizontal: 20, ...globalStyles.flexRowBtw }}>
              <LabelText
                title="Cards"
                style={{ ...globalStyles.font16Semibold }}
              />
              <Pressable>
                <Entypo name="plus" size={20} color={colors.iconPrimary} />
              </Pressable>
            </View>
            <View>
              <Vspacer size={5} />
              <Animated.ScrollView
                onScroll={cardsScrollHandler}
                horizontal
                showsHorizontalScrollIndicator={false}
                scrollEventThrottle={16}
                snapToInterval={CARD_WIDTH + SPACING}
                decelerationRate="fast"
                contentContainerStyle={{ paddingHorizontal: 20 }}
              >
                {paymentCards.map((item, index) => (
                  <AnimatedCard
                    key={item.id || index}
                    item={item}
                    index={index}
                    offsetX={offsetX}
                    CARD_WIDTH={CARD_WIDTH}
                    SPACING={SPACING}
                    balance={item.balance}
                    cardNumber={item.cardNumber}
                    gradient={item.gradient}
                  />
                ))}
              </Animated.ScrollView>
            </View>
          </View>
          <View>
            <Vspacer size={15} />
            <View style={{ paddingHorizontal: 20, ...globalStyles.flexRowBtw }}>
              <LabelText
                title="Activity"
                style={{ ...globalStyles.font16Semibold }}
              />
              <Pressable style={{ ...globalStyles.flexRow, gap: 5 }}>
                <LabelText title="Expense" />
                <Ionicons
                  name="chevron-down"
                  size={15}
                  color={colors.iconSecondary}
                />
              </Pressable>
            </View>
            <Vspacer size={5} />
            <View style={{ paddingHorizontal: 20 }}>
              <View style={{ borderRadius: 20, backgroundColor: "#fafafa" }}>
                <View
                  style={{
                    ...globalStyles.flexRow,
                    gap: 10,
                    paddingHorizontal: 15,
                    paddingTop: 15,
                  }}
                >
                  <View style={{ flex: 1 }}>
                    <LabelText
                      title={"$" + MONTH_EXPENSE.toLocaleString()}
                      style={{ ...globalStyles.font18Medium }}
                    />
                    <Vspacer size={2} />
                    <Text
                      style={{
                        color: colors.textSecondary,
                        ...globalStyles.font14Medium,
                      }}
                    >
                      <Text style={{ color: colors.success200 }}>+4%</Text> vs
                      last month
                    </Text>
                  </View>
                  <Pressable
                    style={{
                      ...globalStyles.flexRow,
                      gap: 5,
                      paddingHorizontal: 15,
                      paddingVertical: 8,
                      backgroundColor: colors.white,
                      borderRadius: 50,
                    }}
                  >
                    <LabelText
                      title="Monthly"
                      style={{ ...globalStyles.font14Medium }}
                    />
                    <Ionicons
                      name="chevron-down"
                      size={15}
                      color={colors.iconSecondary}
                    />
                  </Pressable>
                </View>
                {/* graph */}
                <View style={{ paddingBottom: 15 }}>
                  <Vspacer size={5} />
                  <LineChart
                    data={monthlyExpenses}
                    curved
                    thickness={1.5}
                    hideDataPoints
                    color={colors.iconPrimary}
                    initialSpacing={20}
                    noOfSections={5}
                    height={150}
                    hideRules
                    hideYAxisText
                    xAxisLabelTextStyle={{
                      ...globalStyles.font14Light,
                      fontSize: 12,
                      color: colors.textPrimary,
                    }}
                    yAxisThickness={0}
                    xAxisThickness={0}
                  />
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </ScreenLayout>
  );
};

export default CardsScreen;

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    ...globalStyles.flexRowBtw,
    gap: 10,
  },
});
