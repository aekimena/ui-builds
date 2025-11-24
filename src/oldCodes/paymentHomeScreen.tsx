import {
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
import { LabelText } from "../components/textComponents/LabelText";
import { colors } from "../constants/colors";
import { globalStyles } from "../constants/styles";
import Ionicons from "@expo/vector-icons/Ionicons";
import Feather from "@expo/vector-icons/Feather";
import { formatDate, maskString } from "../utils/helpers";
import { LinearGradient } from "expo-linear-gradient";

const WAL_BALANCE = 19938;
const ACCT_NUMBER = 675377908754;
const ACHIEVED_SAVINGS = 72892.5;
const SAVING_GOAL = 150500.5;
const MONTHLY_SAVING = 2300;
const USER_NAME = "Tobi Newman";
const LINEAR_GRADIENT_1 = ["#010143", "#33334E", "#55568B"];
const LINEAR_GRADIENT_2 = ["#9495AE", "#55568B"];

const receipients = [
  {
    id: "1",
    name: "Kelly",
    image: "https://www.loremfaces.net/96/id/1.jpg",
  },
  {
    id: "2",
    name: "Alfred",
    image: "https://www.loremfaces.net/96/id/2.jpg",
  },
  {
    id: "3",
    name: "Ken",
    image: "https://www.loremfaces.net/96/id/3.jpg",
  },
  {
    id: "4",
    name: "Barry",
    image: "https://www.loremfaces.net/96/id/4.jpg",
  },
  {
    id: "5",
    name: "Diana",
    image: "https://www.loremfaces.net/96/id/5.jpg",
  },
  {
    id: "6",
    name: "Agie",
    image: "https://www.loremfaces.net/96/id/1.jpg",
  },
  {
    id: "7",
    name: "Tobi",
    image: "https://www.loremfaces.net/96/id/2.jpg",
  },
];

const upcomingPayments = [
  {
    id: "pay_001",
    title: "Netflix Subscription",
    amount: 15.99,
    currency: "USD",
    dueDate: "2025-10-05",
    status: "pending",
    category: "Entertainment",
    paymentMethod: "Visa **** 2345",
  },
  {
    id: "pay_002",
    title: "Spotify Premium",
    amount: 9.99,
    currency: "USD",
    dueDate: "2025-10-07",
    status: "pending",
    category: "Music",
    paymentMethod: "Mastercard **** 5678",
  },
  {
    id: "pay_003",
    title: "Gym Membership",
    amount: 40.0,
    currency: "USD",
    dueDate: "2025-10-10",
    status: "pending",
    category: "Health",
    paymentMethod: "Wallet Balance",
  },
  {
    id: "pay_004",
    title: "Electricity Bill",
    amount: 75.5,
    currency: "USD",
    dueDate: "2025-10-12",
    status: "pending",
    category: "Utilities",
    paymentMethod: "Bank Transfer",
  },
  {
    id: "pay_005",
    title: "Internet Bill",
    amount: 50.0,
    currency: "USD",
    dueDate: "2025-10-15",
    status: "pending",
    category: "Utilities",
    paymentMethod: "Visa **** 7890",
  },
  {
    id: "pay_006",
    title: "Car Insurance",
    amount: 120.0,
    currency: "USD",
    dueDate: "2025-10-20",
    status: "pending",
    category: "Insurance",
    paymentMethod: "Debit Card **** 3456",
  },
];

const HomeScreen = () => {
  const [hideBal, setHideBal] = useState(false);
  return (
    <ScreenLayout>
      <View style={{ flex: 1 }}>
        <ScrollView>
          {/* header */}
          <Vspacer size={30} />
          <View style={{ paddingHorizontal: 20, ...globalStyles.flexRow }}>
            <View style={{ flex: 1 }}>
              <LabelText
                title="Good morning"
                style={{
                  color: "#aaaaaa",
                  ...globalStyles.font14Semibold,
                }}
              />
              <Vspacer size={2} />

              <LabelText
                title={`${USER_NAME} 👋`}
                style={{ ...globalStyles.font18SemiBold }}
              />
            </View>
            <Pressable style={styles.notificationCont}>
              <Ionicons
                name="notifications-outline"
                size={25}
                color={colors.iconPrimary}
              />
            </Pressable>
          </View>
          {/* bal section */}
          <Vspacer size={10} />
          <View style={{ paddingHorizontal: 20 }}>
            <LinearGradient
              colors={LINEAR_GRADIENT_1}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{
                borderRadius: 15,
                padding: 20,
              }}
            >
              <View>
                <LabelText
                  title="Total Balance"
                  style={{ color: colors.textSecondary, fontSize: 12 }}
                />
                <Vspacer size={10} />
                <View style={{ ...globalStyles.flexRow }}>
                  <View style={{ flex: 1 }}>
                    <Text
                      style={{
                        color: colors.white,
                        ...globalStyles.font20Bold,
                        fontSize: 40,
                      }}
                    >
                      <Text
                        style={{ ...globalStyles.font18Medium, fontSize: 24 }}
                      >
                        $
                      </Text>
                      {WAL_BALANCE.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                      })}
                    </Text>
                  </View>
                  <Pressable>
                    <Ionicons name={"eye"} color={colors.white} size={22} />
                  </Pressable>
                </View>
                <Vspacer size={5} />
                <View style={{ ...globalStyles.flexRow, gap: 10 }}>
                  <LabelText
                    title={maskString(ACCT_NUMBER.toString())}
                    style={{
                      ...globalStyles.font14Medium,
                      color: colors.textSecondary,
                      fontSize: 12,
                    }}
                  />
                  <Ionicons name="copy" size={15} color={colors.white} />
                </View>
                <Vspacer size={15} />
                {/* saving summary box */}
                <LinearGradient
                  colors={LINEAR_GRADIENT_2}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={{
                    padding: 15,
                    borderRadius: 12,
                  }}
                >
                  {/* Your card content here */}

                  <View>
                    <LabelText
                      title="Your Saving Goals"
                      style={{
                        color: colors.white,
                        ...globalStyles.font14Semibold,
                      }}
                    />
                    <Vspacer size={5} />
                    <View>
                      <View style={{ ...globalStyles.flexRowBtw }}>
                        <LabelText
                          title={
                            "$" +
                            ACHIEVED_SAVINGS.toLocaleString("en-US", {
                              minimumFractionDigits: 2,
                            })
                          }
                          style={{ color: colors.textSecondary, fontSize: 12 }}
                        />
                        <LabelText
                          title={
                            "$" +
                            SAVING_GOAL.toLocaleString("en-US", {
                              minimumFractionDigits: 2,
                            })
                          }
                          style={{ color: colors.textSecondary, fontSize: 12 }}
                        />
                      </View>
                      <Vspacer size={5} />
                      <View style={styles.progressBarContainer}>
                        <View style={styles.progressBar} />
                      </View>
                      <Vspacer size={5} />
                      <LabelText
                        title={
                          "Your saving in a month " +
                          "$" +
                          MONTHLY_SAVING.toLocaleString()
                        }
                        style={{ color: colors.textSecondary, fontSize: 12 }}
                      />
                    </View>
                  </View>
                </LinearGradient>

                <Vspacer size={15} />
                {/* action buttons */}
                <View style={{ ...globalStyles.flexRow, gap: 10 }}>
                  <View style={{ flex: 1, ...globalStyles.flexRow, gap: 10 }}>
                    <Pressable style={styles.send_receive_btn}>
                      <Feather
                        name="arrow-up-right"
                        size={22}
                        color={colors.iconPrimary}
                      />
                      <LabelText
                        title="Send"
                        style={{ ...globalStyles.font14Semibold }}
                      />
                    </Pressable>
                    <Pressable style={styles.send_receive_btn}>
                      <Feather
                        name="arrow-down-left"
                        size={22}
                        color={colors.iconPrimary}
                      />
                      <LabelText
                        title="Receive"
                        style={{ ...globalStyles.font14Semibold }}
                      />
                    </Pressable>
                  </View>
                  <Pressable style={styles.scanIconCont}>
                    <Ionicons
                      name="scan-sharp"
                      size={24}
                      color={colors.iconPrimary}
                    />
                  </Pressable>
                </View>
              </View>
            </LinearGradient>
          </View>
          <Vspacer />
          {/* last transaction section */}
          <View style={{}}>
            <View style={{ ...globalStyles.flexRowBtw, paddingHorizontal: 20 }}>
              <LabelText
                title="Last Transactions"
                style={{ ...globalStyles.font16Semibold }}
              />
              <View style={{ ...globalStyles.flexRow, gap: 3 }}>
                <LabelText title="See All" style={{}} />
                <Ionicons
                  name={"chevron-forward"}
                  color={colors.iconPrimary}
                  size={15}
                />
              </View>
            </View>
            <Vspacer size={10} />
            <View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 20 }}
              >
                <View style={{ ...globalStyles.flexRow, gap: 15 }}>
                  {receipients.map((item, index) => (
                    <Pressable
                      key={index}
                      style={{ ...globalStyles.allCenter, gap: 5 }}
                    >
                      <View
                        style={{
                          height: 60,
                          width: 60,
                          borderRadius: 50,
                        }}
                      >
                        <Image
                          source={{ uri: item.image }}
                          style={{ height: 60, width: 60, borderRadius: 60 }}
                        />
                      </View>
                      <LabelText title={item.name} style={{ fontSize: 12 }} />
                    </Pressable>
                  ))}
                </View>
              </ScrollView>
            </View>
          </View>
          <Vspacer />
          {/* upcoming payments */}
          <View>
            <View style={{ ...globalStyles.flexRowBtw, paddingHorizontal: 20 }}>
              <LabelText
                title="Upcoming Payments"
                style={{ ...globalStyles.font16Semibold }}
              />
              <View style={{ ...globalStyles.flexRow, gap: 3 }}>
                <LabelText title="See All" style={{}} />
                <Ionicons
                  name={"chevron-forward"}
                  color={colors.iconPrimary}
                  size={15}
                />
              </View>
            </View>
            <Vspacer size={5} />
            <View>
              {upcomingPayments.slice(0, 5).map((item, index) => (
                <Pressable
                  style={{
                    paddingHorizontal: 20,
                    paddingVertical: 15,
                    ...globalStyles.flexRow,
                  }}
                  key={index}
                >
                  <View style={{ flex: 1 }}>
                    <View
                      style={{
                        flex: 1,
                        gap: 5,
                        ...globalStyles.flexRow,
                        rowGap: 10,
                      }}
                    >
                      <View
                        style={{
                          height: 60,
                          width: 60,
                          borderRadius: 10,
                          backgroundColor: colors.card,
                        }}
                      />
                      <View>
                        <LabelText
                          title={item.title}
                          style={{ ...globalStyles.font16Semibold }}
                        />
                        <Vspacer size={3} />
                        <LabelText
                          title={formatDate(item.dueDate)}
                          style={{ color: "#aaaaaa" }}
                        />
                      </View>
                    </View>
                  </View>
                  <View>
                    <LabelText
                      title={"$" + item.amount.toLocaleString()}
                      style={{ ...globalStyles.font16Semibold }}
                    />
                  </View>
                </Pressable>
              ))}
            </View>
          </View>
          {/* footer */}
          <Vspacer />
        </ScrollView>
      </View>
    </ScreenLayout>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  send_receive_btn: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 50,
    ...globalStyles.flexRow,
    gap: 5,
    padding: 10,
    ...globalStyles.allCenter,
    height: 45,
  },
  notificationCont: {
    backgroundColor: colors.card,
    height: 45,
    width: 45,
    borderRadius: 45,
    ...globalStyles.allCenter,
  },
  progressBarContainer: {
    height: 5,
    borderRadius: 50,
    backgroundColor: "#bbbbbb",
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    borderRadius: 50,
    width: `${(ACHIEVED_SAVINGS / SAVING_GOAL) * 100}%`,
    backgroundColor: colors.white,
  },
  scanIconCont: {
    height: 45,
    width: 45,
    borderRadius: 45,
    ...globalStyles.allCenter,
    backgroundColor: colors.white,
  },
});
