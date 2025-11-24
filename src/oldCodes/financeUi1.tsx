import {
  Dimensions,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import React, { act } from "react";
import { ScreenLayout } from "../layouts/ScreenLayout";
import { Vspacer } from "../components/spacer/Vspacer";
import { globalStyles } from "../constants/styles";
import { LabelText } from "../components/textComponents/LabelText";
import Feather from "@expo/vector-icons/Feather";
import { colors } from "../constants/colors";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import Entypo from "@expo/vector-icons/Entypo";
import {
  capitalizeFirstLetter,
  extractTime,
  getInitials,
  maskLastFour,
} from "../utils/helpers";
import Ionicons from "@expo/vector-icons/Ionicons";
import Octicons from "@expo/vector-icons/Octicons";

const screenWidth = Dimensions.get("window").width;

const screenColors = {
  primary: "#A3D08C",
  background: "#E6E6E6",
  grey: "#F6F8F7",
  textPrimary: "#",
  purple: "#A9A2E6",
  textSecondary: "#474747",
  // card: "#E9EFEA",
  card: "#F2F5F2",
};

const ACCOUNT_NUMBER = 1234567890123456;
const ACCOUNT_BAL = 86290.49;

const promos = [
  {
    id: "1",
    title: "Discount up to 80%",
    subtitle: "Festive Season Gift",
  },
  {
    id: "2",
    title: "Cashback 20%",
    subtitle: "On all purchases",
  },
  {
    id: "3",
    title: "Travel Offers",
    subtitle: "Exclusive deals for you",
  },
  {
    id: "4",
    title: "New Arrivals",
    subtitle: "Check out the latest products",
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
    id: "txn_002",
    type: "receive",
    amount: 120.0,
    currency: "USD",
    status: "completed",
    sender: "user_334",
    receiver: "user_102",
    description: "Sarah",
    date: "2025-10-17T14:30:00Z",
  },
  {
    id: "txn_003",
    type: "purchase",
    amount: 49.99,
    currency: "USD",
    status: "completed",
    user: "user_102",
    merchant: "Amazon",
    description: "Amazon",
    date: "2025-10-16T18:20:00Z",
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
  {
    id: "txn_005",
    type: "receive",
    amount: 35.0,
    currency: "USD",
    status: "completed",
    sender: "user_412",
    receiver: "user_102",
    description: "Emma",
    date: "2025-10-15T11:00:00Z",
  },
];

// Array of colors that go well with Forest Green (#228B22)
const matchingColors = [
  "#F5F5DC", // Beige
  "#FFD700", // Gold
  "#8B4513", // Saddle Brown
  "#FFFFFF", // White
  "#B0C4DE", // Light Steel Blue
  "#FA8072", // Salmon
  "#EEE8AA", // Pale Goldenrod
  "#A9A9A9", // Dark Gray
  "#D2B48C", // Tan
  "#C0C0C0", // Silver
];

let availableColors = [...matchingColors]; // copy of the array

function getRandomColor() {
  // if all colors have been used, reset the pool
  if (availableColors.length === 0) {
    availableColors = [...matchingColors];
  }

  // pick a random index
  const randomIndex = Math.floor(Math.random() * availableColors.length);

  // remove and return the selected color
  const [selectedColor] = availableColors.splice(randomIndex, 1);

  return selectedColor;
}

const ViewAllHeader = ({ title }: { title: string }) => {
  return (
    <View style={{ paddingHorizontal: 20, ...globalStyles.flexRowBtw }}>
      <LabelText title={title} style={{ ...globalStyles.font16Semibold }} />
      <Pressable style={{ ...globalStyles.flexRow, gap: 5 }}>
        <LabelText
          title="View all"
          style={{ color: screenColors.textSecondary }}
        />
        <Entypo
          name="chevron-thin-right"
          size={14}
          color={colors.iconSecondary}
        />
      </Pressable>
    </View>
  );
};

const HomeScreen = () => {
  return (
    <ScreenLayout
      backgroundColor="#fff"
      translucent
      statusBarBackgroundColor={screenColors.card}
    >
      <View style={{ flex: 1 }}>
        <ScrollView>
          <View style={styles.myAccountSection}>
            <Vspacer size={10} />
            <View style={{ ...globalStyles.flexRowBtw }}>
              <Pressable style={styles.iconContainer}>
                <FontAwesome6
                  name="bars-staggered"
                  size={16}
                  color={colors.iconPrimary}
                />
              </Pressable>
              <LabelText
                title="My Account"
                style={{ ...globalStyles.font16Semibold }}
              />
              <View style={{ height: 50, width: 50 }}>
                <Pressable style={styles.iconContainer}>
                  <Feather name="bell" size={18} color={colors.iconPrimary} />
                </Pressable>
                <View style={styles.badgeIcon}>
                  <LabelText
                    title="2"
                    style={{
                      ...globalStyles.font12Semibold,
                      color: colors.iconPrimary,
                    }}
                  />
                </View>
              </View>
            </View>
            <Vspacer size={10} />
            <View style={styles.balanceSectionAccountNumber}>
              <Entypo
                name="credit-card"
                size={22}
                color={screenColors.primary}
              />
              <LabelText
                title={maskLastFour(ACCOUNT_NUMBER.toString())}
                style={{
                  ...globalStyles.font14Semibold,
                  fontSize: 12.5,
                  color: colors.textSecondary,
                }}
              />
              <Entypo
                name="chevron-thin-down"
                size={14}
                color={colors.textSecondary}
              />
            </View>
            <Vspacer size={10} />
            <View style={{ ...globalStyles.allCenter }}>
              <LabelText
                title="Your Balance"
                style={{
                  textAlign: "center",
                  ...globalStyles.font14Semibold,
                  color: colors.textSecondary,
                }}
              />
              <LabelText
                title={
                  "$" +
                  ACCOUNT_BAL.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })
                }
                style={{
                  ...globalStyles.font20Semibold,
                  fontSize: 40,
                  textAlign: "center",
                }}
              />
            </View>
            <Vspacer size={5} />
            <View style={styles.savingInfoContainer}>
              <Ionicons name="balloon" size={15} color={screenColors.purple} />
              <LabelText
                title="You saved $290 in the last month"
                style={{
                  ...globalStyles.font14Medium,
                  fontSize: 12,
                  color: screenColors.purple,
                }}
              />
            </View>
            <Vspacer size={15} />
            <View style={{ ...globalStyles.flexRow, gap: 15 }}>
              <Pressable style={styles.actionButtonContainer}>
                <View
                  style={{
                    ...styles.actionButton,
                    backgroundColor: screenColors.primary,
                  }}
                >
                  <Feather
                    name="arrow-up-right"
                    size={20}
                    color={colors.iconPrimary}
                  />
                </View>
                <LabelText title="Send" style={styles.actionButtonText} />
              </Pressable>
              <Pressable style={styles.actionButtonContainer}>
                <View style={styles.actionButton}>
                  <Feather
                    name="arrow-down-left"
                    size={20}
                    color={colors.iconSecondary}
                  />
                </View>
                <LabelText title="Request" style={styles.actionButtonText} />
              </Pressable>
              <Pressable style={styles.actionButtonContainer}>
                <View style={styles.actionButton}>
                  <Octicons
                    name="arrow-switch"
                    size={20}
                    color={colors.iconSecondary}
                  />
                </View>
                <LabelText title="Exchange" style={styles.actionButtonText} />
              </Pressable>
              <Pressable style={styles.actionButtonContainer}>
                <View style={styles.actionButton}>
                  <Entypo
                    name="dots-three-horizontal"
                    size={20}
                    color={colors.iconSecondary}
                  />
                </View>
                <LabelText title="More" style={styles.actionButtonText} />
              </Pressable>
            </View>
          </View>
          <Vspacer size={10} />
          <ViewAllHeader title="Top Merchants" />
          <Vspacer size={10} />
          <View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 20 }}
            >
              <View style={{ ...globalStyles.flexRow, gap: 15 }}>
                {promos.map((promo, index) => (
                  <Pressable key={promo.id} style={styles.box}>
                    <View style={{ flex: 1, zIndex: 3 }}>
                      <LabelText
                        title={promo.title}
                        style={{ ...globalStyles.font16Semibold, fontSize: 15 }}
                      />
                      <Vspacer size={3} />
                      <LabelText
                        title={promo.subtitle}
                        style={{ fontSize: 12.5, color: "#878787" }}
                      />
                    </View>
                    <View>
                      <Image
                        source={{
                          uri: "https://img.icons8.com/clouds/100/gift.png",
                        }}
                        style={{ height: 100, width: 100 }}
                      />
                    </View>
                    <View style={styles.overlayCircle} />
                  </Pressable>
                ))}
              </View>
            </ScrollView>
          </View>
          <Vspacer size={10} />
          <ViewAllHeader title="Transaction History" />
          <View>
            {transactions.map((txn, index) => (
              <View
                key={txn.id}
                style={{ paddingHorizontal: 20, paddingVertical: 15 }}
              >
                {index == 0 && (
                  <>
                    <View style={{ ...globalStyles.flexRow, gap: 3 }}>
                      <LabelText title="TODAY" style={{ fontSize: 10 }} />
                      <View style={styles.createdAtLine} />
                    </View>
                    <Vspacer size={7.5} />
                  </>
                )}
                <Pressable style={styles.transactionItemContainer}>
                  <View style={{ flex: 1, ...globalStyles.flexRow, gap: 10 }}>
                    <View
                      style={{
                        ...styles.transactionInitials,
                        backgroundColor: getRandomColor(),
                      }}
                    >
                      <LabelText
                        title={getInitials(txn.description)}
                        style={{ ...globalStyles.font18Medium }}
                      />
                    </View>
                    <View style={{ gap: 3 }}>
                      <LabelText
                        title={txn.description}
                        style={{
                          ...globalStyles.font14Semibold,
                          fontSize: 15.5,
                        }}
                      />
                      <LabelText
                        title={extractTime(txn.date)}
                        style={{ fontSize: 13.5, color: "#878787" }}
                      />
                    </View>
                    {/* <View></View> */}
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
                        color: "#878787",
                        textAlign: "right",
                      }}
                    />
                  </View>
                </Pressable>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </ScreenLayout>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  iconContainer: {
    height: 50,
    width: 50,
    borderRadius: 45,
    backgroundColor: "#fff",
    ...globalStyles.allCenter,
  },
  balanceSectionAccountNumber: {
    alignSelf: "center",
    padding: 7,
    borderRadius: 10,
    backgroundColor: "#fff",
    ...globalStyles.flexRow,
    gap: 10,
  },
  savingInfoContainer: {
    ...globalStyles.flexRow,
    gap: 5,
    justifyContent: "center",
    padding: 5,
    paddingHorizontal: 8,
    backgroundColor: "rgba(154, 146, 225, 0.1)",
    alignSelf: "center",
    borderRadius: 50,
  },
  actionButton: {
    height: 45,
    width: "100%",
    borderRadius: 30,
    backgroundColor: "#fff",
    ...globalStyles.allCenter,
  },
  actionButtonContainer: { ...globalStyles.allCenter, gap: 4, flex: 1 },
  actionButtonText: {
    ...globalStyles.font14Medium,
    fontSize: 13,
    color: colors.textPrimary,
  },
  myAccountSection: {
    padding: 20,
    backgroundColor: screenColors.card,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  badgeIcon: {
    position: "absolute",
    height: 18,
    paddingHorizontal: 5,
    backgroundColor: screenColors.primary,
    right: -3,
    borderRadius: 5,
    ...globalStyles.allCenter,
  },
  box: {
    padding: 15,
    height: 100,
    borderRadius: 15,
    backgroundColor: screenColors.card,
    width: screenWidth * 0.8,
    ...globalStyles.flexRow,
    overflow: "hidden",
  },
  overlayCircle: {
    height: 100,
    width: 100,
    borderRadius: 50,
    // backgroundColor: "#E9EFEA",
    backgroundColor: "#E9EEE9",
    position: "absolute",
    left: -20,
    bottom: -20,
  },
  transactionItemContainer: {
    ...globalStyles.flexRow,
    gap: 15,
    // paddingHorizontal: 20,
    // paddingVertical: 15,
  },
  transactionInitials: {
    height: 50,
    width: 50,
    borderRadius: 45,

    ...globalStyles.allCenter,
  },
  createdAtLine: {
    flex: 1,
    height: 0.5,
    backgroundColor: "#D6D6D6",
  },
});
