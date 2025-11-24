import {
  Dimensions,
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from "react-native";
import React from "react";
import { LinearGradient } from "expo-linear-gradient";
import { Vspacer } from "../components/spacer/Vspacer";
import { globalStyles } from "../constants/styles";
import { LabelText } from "../components/textComponents/LabelText";
import { colors } from "../constants/colors";
import Fontisto from "@expo/vector-icons/Fontisto";
import Entypo from "@expo/vector-icons/Entypo";
import { imageIcons } from "../assets/images";
import Ionicons from "@expo/vector-icons/Ionicons";
import Feather from "@expo/vector-icons/Feather";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import {
  capitalizeFirstLetter,
  extractTime,
  maskLastFour,
} from "../utils/helpers";

const USER = {
  name: "John Smith",
  image: "https://www.loremfaces.net/96/id/2.jpg",
};

const screenColors = {
  card: "#fff",
  error: "#ff0707",
  textSecondary: "#424546",
  grey: "#ecf0e1",
  lightGrey: "#f5f5f5",
};

const screenWidth = Dimensions.get("window").width;

const cards = [
  {
    id: "1",
    currency: "US Dollar",
    balance: 40500.8,
    accountNumber: 23456789564,
    expiryDate: "02/30",
    cardType: "visa",
    symbol: "$",
    flag: "https://static.vecteezy.com/system/resources/previews/000/532/212/original/vector-united-states-of-america-flag-usa-flag-america-flag-background.jpg",
  },
  {
    id: "2",
    currency: "Japanese Yen",
    balance: 10546.8,
    accountNumber: 23456789564,
    expiryDate: "02/30",
    cardType: "mastercard",
    symbol: "¥",
    flag: "https://cliparts.co/cliparts/pc5/ded/pc5dedXc9.png",
  },
];

const transactions = [
  {
    id: "txn_001",
    type: "transfer",
    amount: 75.5,
    currency: "USD",
    status: "completed",
    sender: "user_102",
    receiver: "user_209",
    description: "John",
    date: "2025-10-18T09:45:00Z",
  },

  {
    id: "txn_004",
    type: "transfer",
    amount: 200.0,
    currency: "USD",
    status: "pending",
    sender: "user_102",
    receiver: "user_502",
    description: "Mike",
    date: "2025-10-18T10:15:00Z",
  },
];

const HomeScreen = () => {
  const bottomSheetRef = React.useRef<BottomSheet>(null);
  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <StatusBar
        translucent
        backgroundColor={"transparent"}
        barStyle="dark-content"
      />

      <LinearGradient
        colors={["#FAFAF7", "#F1F2EC"]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={styles.container}
      >
        {/* header */}
        <Vspacer size={35} />
        <View style={{ paddingHorizontal: 20, ...globalStyles.flexRow }}>
          <View style={{ flex: 1, ...globalStyles.flexRow, gap: 10 }}>
            <Image
              source={{ uri: USER.image }}
              style={{ height: 50, width: 50, borderRadius: 45 }}
            />
            <View>
              <LabelText
                title="Welcome back 🔥"
                style={{ color: colors.textSecondary }}
              />
              <LabelText
                title={USER.name}
                style={{ ...globalStyles.font16Semibold, fontSize: 18 }}
              />
            </View>
          </View>
          <Pressable style={styles.bellContainer}>
            <Fontisto name="bell" size={18} color={colors.iconPrimary} />
            <View style={styles.bellBadge} />
          </Pressable>
        </View>
        {/* credit card section */}
        <Vspacer size={10} />
        <View>
          <View style={{ paddingHorizontal: 20 }}>
            <LabelText
              title="Credit Card"
              style={{
                ...globalStyles.font20Medium,

                color: screenColors.textSecondary,
              }}
            />
          </View>
          <Vspacer size={5} />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20 }}
          >
            <View style={{ ...globalStyles.flexRow, gap: 15 }}>
              {cards.map((item, index) => (
                <Pressable key={item.id} style={styles.cardItem}>
                  <View
                    style={{
                      ...globalStyles.flexRowBtw,
                      gap: 10,
                    }}
                  >
                    <Pressable style={styles.currencyContainer}>
                      <Image
                        style={{ height: 25, width: 25, borderRadius: 30 }}
                        source={{ uri: item.flag }}
                      />
                      <LabelText
                        title={item.currency}
                        style={{
                          ...globalStyles.font14Semibold,
                          color: screenColors.textSecondary,
                        }}
                      />
                      <View style={{ marginLeft: 3 }}>
                        <Entypo
                          name="chevron-small-down"
                          size={24}
                          color={colors.iconPrimary}
                        />
                      </View>
                    </Pressable>
                    <View>
                      <Image
                        source={imageIcons.visaLogo}
                        style={{ height: 30, width: 50, resizeMode: "contain" }}
                      />
                    </View>
                  </View>
                  <Vspacer size={10} />
                  <View>
                    <LabelText
                      title="Your balance"
                      style={{
                        color: colors.textSecondary,
                      }}
                    />

                    <View style={{ ...globalStyles.flexRow }}>
                      <View style={{ flex: 1 }}>
                        <LabelText
                          title={
                            item.symbol +
                            item.balance.toLocaleString("en-US", {
                              minimumFractionDigits: 2,
                            })
                          }
                          style={{
                            ...globalStyles.font18Bold,
                            fontSize: 30,
                            color: screenColors.textSecondary,
                          }}
                        />
                      </View>
                      <Pressable>
                        <Feather
                          name="eye-off"
                          size={18}
                          color={colors.iconSecondary}
                        />
                      </Pressable>
                    </View>
                  </View>
                  <Vspacer size={8} />
                  <View style={{ ...globalStyles.flexRow, gap: 10 }}>
                    <View style={{ flex: 1 }}>
                      <LabelText
                        title="Account Number"
                        style={{ color: colors.textSecondary, fontSize: 12 }}
                      />
                      <Vspacer size={2} />
                      <LabelText
                        title={maskLastFour(item.accountNumber.toString())}
                        style={{
                          ...globalStyles.font16Semibold,
                        }}
                      />
                    </View>
                    <View>
                      <LabelText
                        title="Valid thru"
                        style={{
                          color: colors.textSecondary,
                          fontSize: 12,
                          textAlign: "right",
                        }}
                      />
                      <LabelText
                        title={item.expiryDate}
                        style={{
                          ...globalStyles.font16Semibold,
                          textAlign: "right",
                        }}
                      />
                    </View>
                  </View>
                </Pressable>
              ))}
            </View>
          </ScrollView>
          <Vspacer size={10} />
          <View
            style={{ paddingHorizontal: 20, ...globalStyles.flexRow, gap: 10 }}
          >
            <Pressable style={styles.actionBtn}>
              <View style={styles.actionBtnIconCont}>
                <Feather
                  name="arrow-up-right"
                  size={18}
                  color={screenColors.textSecondary}
                />
              </View>
              <LabelText title="Send" style={styles.actionBtnTxt} />
            </Pressable>
            <Pressable style={styles.actionBtn}>
              <View style={styles.actionBtnIconCont}>
                <Feather
                  name="arrow-down-left"
                  size={18}
                  color={screenColors.textSecondary}
                />
              </View>
              <LabelText title="Receive" style={styles.actionBtnTxt} />
            </Pressable>
            <Pressable style={styles.actionBtn}>
              <View style={styles.actionBtnIconCont}>
                <Ionicons
                  name="add-circle-outline"
                  size={22}
                  color={screenColors.textSecondary}
                />
              </View>
              <LabelText title="Add Card" style={styles.actionBtnTxt} />
            </Pressable>
            <Pressable style={styles.actionBtn}>
              <View style={styles.actionBtnIconCont}>
                <Entypo
                  name="dots-three-horizontal"
                  size={18}
                  color={screenColors.textSecondary}
                />
              </View>
              <LabelText title="More" style={styles.actionBtnTxt} />
            </Pressable>
          </View>
          {/* sheet here */}
        </View>
      </LinearGradient>

      <BottomSheet
        snapPoints={["27%"]}
        enableDynamicSizing={false}
        enablePanDownToClose={false}
        ref={bottomSheetRef}
        backgroundStyle={{ borderTopRightRadius: 30, borderTopLeftRadius: 30 }}
        handleIndicatorStyle={{ width: 60, backgroundColor: screenColors.grey }}
      >
        <BottomSheetView style={{ flex: 1 }}>
          <View style={{ ...globalStyles.flexRowBtw, paddingHorizontal: 20 }}>
            <LabelText
              title="Transactions"
              style={{
                ...globalStyles.font16Semibold,
                fontSize: 18,
                color: "#020f11",
              }}
            />
            <LabelText
              title="View all"
              style={{
                color: screenColors.textSecondary,
                textDecorationLine: "underline",
                fontSize: 12.5,
              }}
            />
          </View>
          <Vspacer size={3} />
          {transactions.map((txn, index) => (
            <View
              key={txn.id}
              style={{ paddingHorizontal: 20, paddingVertical: 15 }}
            >
              {index == 0 && (
                <>
                  <View style={{ ...globalStyles.flexRow, gap: 3 }}>
                    <LabelText title="TODAY" style={{ fontSize: 10 }} />
                  </View>
                  <Vspacer size={7.5} />
                </>
              )}
              <Pressable style={styles.transactionItemContainer}>
                <View style={{ flex: 1, ...globalStyles.flexRow, gap: 10 }}>
                  <View style={styles.transactionLeftIcon}>
                    <Feather
                      name="arrow-up-right"
                      size={18}
                      color={screenColors.textSecondary}
                    />
                  </View>
                  <View style={{ gap: 3 }}>
                    <LabelText
                      title={"Transfer to " + txn.description}
                      style={{
                        ...globalStyles.font14Semibold,
                        fontSize: 15.5,
                      }}
                    />
                    <LabelText
                      title={extractTime(txn.date)}
                      style={{
                        fontSize: 13.5,

                        color: "#9A9A9A",
                      }}
                    />
                  </View>
                </View>
                <View>
                  <LabelText
                    title={
                      (txn.type == "receive" ? "+" : "-") +
                      `$${txn.amount.toLocaleString("en-US", {
                        maximumFractionDigits: 2,
                      })}`
                    }
                    style={{
                      ...globalStyles.font14Semibold,
                      fontSize: 15.5,
                      textAlign: "right",
                    }}
                  />
                  <LabelText
                    title={capitalizeFirstLetter(txn.type)}
                    style={{
                      fontSize: 13.5,
                      color: "#9A9A9A",
                      textAlign: "right",
                    }}
                  />
                </View>
              </Pressable>
            </View>
          ))}
        </BottomSheetView>
      </BottomSheet>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bellContainer: {
    height: 50,
    width: 50,
    borderRadius: 50,
    backgroundColor: screenColors.card,
    ...globalStyles.allCenter,
  },
  bellBadge: {
    position: "absolute",
    height: 10,
    width: 10,
    borderRadius: 10,
    backgroundColor: "#FF3B30",
    right: 3,
    top: 3,
  },
  cardItem: {
    borderRadius: 15,
    backgroundColor: screenColors.card,
    width: screenWidth * 0.8,
    padding: 15,
    paddingVertical: 25,
  },
  currencyContainer: {
    ...globalStyles.flexRow,
    gap: 8,
    // backgroundColor: screenColors.grey,
    backgroundColor: "#F5F5F5",
    padding: 10,
    paddingVertical: 8,
    borderRadius: 50,
  },
  actionBtn: {
    // height: 85,
    paddingVertical: 20,
    flex: 1,
    borderRadius: 10,
    backgroundColor: screenColors.card,
    ...globalStyles.allCenter,
    gap: 8,
  },
  actionBtnIconCont: {
    height: 35,
    width: 35,
    borderRadius: 40,
    ...globalStyles.allCenter,
    backgroundColor: screenColors.lightGrey,
  },
  actionBtnTxt: {
    ...globalStyles.font14Medium,
    fontSize: 12.5,
    color: screenColors.textSecondary,
  },
  transactionItemContainer: {
    ...globalStyles.flexRow,
    gap: 15,
    // paddingHorizontal: 20,
    // paddingVertical: 15,
  },
  transactionLeftIcon: {
    height: 40,
    width: 40,
    borderRadius: 40,
    backgroundColor: screenColors.lightGrey,
    ...globalStyles.allCenter,
  },
});
