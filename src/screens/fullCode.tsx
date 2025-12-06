import {
  Dimensions,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useState } from "react";
import { ScreenLayout } from "../layouts/ScreenLayout";
import { Vspacer } from "../components/spacer/Vspacer";
import { globalStyles } from "../constants/styles";
import { LabelText } from "../components/textComponents/LabelText";
import AntDesign from "@expo/vector-icons/AntDesign";
import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
import { BlurView } from "expo-blur";
import { imageIcons } from "../assets/images";
import { formatCardNumber, maskString } from "../utils/helpers";

const inScreenColors = {
  background: "#24262A",
  textPrimary: "#fff",
  textSecondary: "#999",
  iconSecondary: "#999",
  iconPrimary: "#fff",
  card: "#3D4147",
  primary: "#4D9FFF",
  positive: "#4CCB72",
};

const screenW = Dimensions.get("window").width;

const LEFT_CIRCLE_SIZE = (screenW - 15) * 0.5;
const RIGHT_CIRCLE_SIZE = (screenW - 15) * 0.6;
const BALANCE = 6421.52;
const CARD_NUMBER = 6753779087547745;

const filterBtns = ["Period", "Amount", "Product", "Type"];

export const transactions = [
  {
    id: "1",
    title: "ATM, 375 Canal St",
    date: "2025-03-23",
    amount: 300,
    type: "debit",
    category: "Cash Withdrawal",
  },
  {
    id: "2",
    title: "Coorg Trip",
    date: "2025-03-23",
    amount: 513,
    type: "debit",
    category: "Travel",
  },
  {
    id: "3",
    title: "Burger King",
    date: "2025-03-22",
    amount: 1342,
    type: "debit",
    category: "Food",
  },
  {
    id: "4",
    title: "Salary Deposit",
    date: "2025-03-21",
    amount: 6421.52,
    type: "credit",
    category: "Income",
  },
  {
    id: "5",
    title: "Netflix Subscription",
    date: "2025-03-21",
    amount: 15,
    type: "debit",
    category: "Entertainment",
  },
  {
    id: "6",
    title: "Amazon Purchase",
    date: "2025-03-20",
    amount: 249,
    type: "debit",
    category: "Shopping",
  },
  {
    id: "7",
    title: "Zara Clothing",
    date: "2025-03-20",
    amount: 89,
    type: "debit",
    category: "Shopping",
  },
  {
    id: "8",
    title: "Electricity Bill",
    date: "2025-03-19",
    amount: 72,
    type: "debit",
    category: "Utilities",
  },
  {
    id: "9",
    title: "PayPal Transfer",
    date: "2025-03-19",
    amount: 210,
    type: "credit",
    category: "Transfer",
  },
  {
    id: "10",
    title: "Uber Ride",
    date: "2025-03-18",
    amount: 34,
    type: "debit",
    category: "Transport",
  },
];

const UiScreen__2 = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const getTotalForDay = (targetDate) => {
    const total = transactions
      .filter((t) => t.date === targetDate)
      .reduce((sum, t) => {
        const value = t.type === "debit" ? -t.amount : t.amount;
        return sum + value;
      }, 0);

    // If negative, place minus before dollar sign
    if (total < 0) {
      return `-$ ${Math.abs(total)}`;
    }

    return `$ ${total}`;
  };
  return (
    <ScreenLayout translucent backgroundColor={inScreenColors.background}>
      <View style={{ flex: 1 }}>
        <View
          style={{
            height: screenW,
            width: screenW,
            ...globalStyles.allCenter,
            // backgroundColor: "green",
          }}
        >
          <View
            style={{
              width: screenW,
              height: screenW,
              alignSelf: "center",
              //   backgroundColor: "red",
              transform: [{ rotateZ: "-35deg" }],
              ...globalStyles.allCenter,
            }}
          >
            <View style={{ ...globalStyles.flexRow }}>
              <View style={styles.leftCircle} />
              <View style={styles.rightCircle} />
            </View>
          </View>

          <BlurView
            intensity={100}
            tint="prominent"
            style={styles.card}
            experimentalBlurMethod="dimezisBlurView"
          >
            <View style={{ ...globalStyles.flexRowBtw }}>
              <Image
                source={imageIcons.visaIcon}
                style={{ width: 50, aspectRatio: 1 }}
              />
            </View>

            <LabelText
              title={formatCardNumber(CARD_NUMBER)}
              style={{
                color: "#fff",
                ...globalStyles.font20Semibold,
                fontFamily: "PlayRegular",
                fontSize: 22,
              }}
            />
            <View style={{ ...globalStyles.flexRowBtw }}>
              <LabelText
                title="05/26"
                style={{
                  color: "#fff",
                  ...globalStyles.font20Semibold,
                  fontFamily: "PlayRegular",
                  fontSize: 22,
                }}
              />
              <Pressable style={styles.cvvBtn}>
                <LabelText
                  title="Show CVV"
                  style={{
                    color: "#fff",
                    fontFamily: "PlayRegular",
                    fontSize: 12,
                  }}
                />
              </Pressable>
            </View>
          </BlurView>

          <View style={styles.headerCont}>
            <AntDesign
              name="close"
              size={15}
              color={inScreenColors.iconPrimary}
            />

            <LabelText
              title="Your Wallet"
              style={{
                ...globalStyles.font16Semibold,
                color: inScreenColors.textPrimary,
              }}
            />
          </View>
          <View style={styles.indicators}>
            {[...Array(3)].map((_, index) => (
              <View
                key={index}
                style={{
                  ...styles.indicator,
                  backgroundColor:
                    index == currentIndex ? "#fff" : inScreenColors.card,
                }}
              />
            ))}
          </View>
        </View>
        <View
          style={{ ...globalStyles.flexRow, paddingHorizontal: 20, gap: 20 }}
        >
          <View style={styles.balanceCont}>
            <View style={{ flex: 1 }}>
              <LabelText
                title="Balance"
                style={{ color: inScreenColors.textSecondary, fontSize: 12 }}
              />
              <Vspacer size={3} />
              <Text
                style={{
                  ...globalStyles.font20Semibold,
                  fontSize: 24,
                  color: inScreenColors.textPrimary,
                }}
              >
                <Text style={{ fontSize: 14 }}>$</Text>
                {BALANCE.toLocaleString("en-US", { maximumFractionDigits: 2 })}
              </Text>
            </View>
            <Feather
              name="trending-up"
              size={24}
              color={inScreenColors.positive}
            />
          </View>
          <View style={styles.settingsCont}>
            <Entypo name="shield" size={30} color={inScreenColors.primary} />
            <Vspacer size={5} />
            <LabelText
              title="Settings"
              style={{ color: inScreenColors.textPrimary, fontSize: 10 }}
            />
          </View>
        </View>
        <Vspacer size={15} />
        <View style={{ flex: 1, paddingHorizontal: 20 }}>
          <View
            style={{
              flex: 1,
              borderRadius: 20,
              backgroundColor: inScreenColors.card,
              //   padding: 15,
            }}
          >
            <Vspacer size={7.5} />
            <View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 10, paddingHorizontal: 15 }}
              >
                <View style={styles.searchIcon}>
                  <Feather
                    name="search"
                    size={15}
                    color={inScreenColors.iconSecondary}
                  />
                </View>
                {filterBtns.map((item, index) => (
                  <Pressable key={index} style={styles.filterBtn}>
                    <LabelText
                      title={item}
                      style={{
                        color: inScreenColors.textSecondary,
                        fontSize: 12,
                      }}
                    />
                  </Pressable>
                ))}
              </ScrollView>
            </View>
            <View style={{}}>
              {transactions.map((txn, index) => (
                <Pressable key={index} style={{ padding: 15 }}>
                  {transactions[index].date !==
                    transactions[index - 1]?.date && (
                    <>
                      <View style={{ ...globalStyles.flexRowBtw }}>
                        <LabelText
                          title={txn.date}
                          style={{
                            fontSize: 10,
                            color: inScreenColors.textSecondary,
                          }}
                        />
                        <LabelText
                          title={`${getTotalForDay(txn.date)}`}
                          style={{
                            fontSize: 12,
                            color: inScreenColors.textSecondary,
                          }}
                        />
                      </View>
                      <Vspacer size={5} />
                    </>
                  )}
                  <View
                    style={{
                      ...globalStyles.flexRow,
                      gap: 10,
                      alignItems: "flex-start",
                    }}
                  >
                    <View style={{ flex: 1, ...globalStyles.flexRow, gap: 10 }}>
                      <View
                        style={{
                          height: 40,
                          width: 40,
                          borderRadius: 5,
                          backgroundColor: inScreenColors.background,
                          ...globalStyles.allCenter,
                        }}
                      >
                        {txn.type == "debit" && (
                          <Feather
                            name="arrow-down-left"
                            size={15}
                            color={inScreenColors.iconSecondary}
                          />
                        )}
                        {txn.type == "credit" && (
                          <Feather
                            name="arrow-up-right"
                            size={15}
                            color={inScreenColors.iconSecondary}
                          />
                        )}
                      </View>
                      <View>
                        <LabelText
                          title={txn.title}
                          style={{
                            ...globalStyles.font14Semibold,
                            color: inScreenColors.textPrimary,
                            // fontSize: 15,
                          }}
                        />
                        <Vspacer size={3} />
                        <LabelText
                          title={txn.category}
                          style={{
                            fontSize: 10,
                            color: inScreenColors.textSecondary,
                          }}
                        />
                      </View>
                    </View>
                    <LabelText
                      title={
                        (txn.type == "debit" ? "-" : "") +
                        "$ " +
                        txn.amount.toLocaleString()
                      }
                      style={{
                        ...globalStyles.font14Semibold,
                        color: inScreenColors.textPrimary,
                        fontSize: 15,
                      }}
                    />
                  </View>
                </Pressable>
              ))}
            </View>
          </View>
        </View>
      </View>
    </ScreenLayout>
  );
};

export default UiScreen__2;

const styles = StyleSheet.create({
  card: {
    // width: '100%',
    height: 230,
    // borderRadius: 20,
    padding: 20,

    position: "absolute",
    justifyContent: "space-between",

    width: screenW - 40,
    borderRadius: 15,
    overflow: "hidden",

    // backgroundColor: "rgba(86, 92, 101, 0.4)",
    // backgroundColor: "rgba(61, 65, 71, 0.5)",
    backgroundColor: "rgba(61, 65, 71, 0.2)",
  },
  leftCircle: {
    height: LEFT_CIRCLE_SIZE,
    width: LEFT_CIRCLE_SIZE,
    borderRadius: LEFT_CIRCLE_SIZE,
    backgroundColor: "#687BFF",
  },
  rightCircle: {
    height: RIGHT_CIRCLE_SIZE,
    width: RIGHT_CIRCLE_SIZE,
    borderRadius: RIGHT_CIRCLE_SIZE,
    backgroundColor: "#A8C6D3",
  },
  cvvBtn: {
    paddingHorizontal: 10,
    paddingVertical: 10,
    backgroundColor: "#6F7682",
    borderRadius: 5,
  },
  headerCont: {
    position: "absolute",
    ...globalStyles.flexRow,
    gap: 10,
    left: 20,
    top: 35,
  },
  indicators: {
    ...globalStyles.flexRow,
    position: "absolute",
    justifyContent: "center",
    gap: 5,
    bottom: 30,
  },
  indicator: {
    height: 5,
    width: 5,
    borderRadius: 5,
  },
  balanceCont: {
    borderRadius: 20,
    backgroundColor: inScreenColors.card,
    padding: 15,
    flex: 1,
    ...globalStyles.flexRow,
    alignItems: "flex-start",
    height: 100,
  },
  settingsCont: {
    borderRadius: 20,
    backgroundColor: inScreenColors.card,
    padding: 15,
    paddingHorizontal: 20,
    height: 100,
    ...globalStyles.allCenter,
  },
  searchIcon: {
    height: 30,
    width: 30,
    borderRadius: 50,
    borderWidth: 0.5,
    borderColor: inScreenColors.iconSecondary,
    ...globalStyles.allCenter,
  },
  filterBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 50,
    borderWidth: 0.5,
    borderColor: inScreenColors.iconSecondary,
  },
});
