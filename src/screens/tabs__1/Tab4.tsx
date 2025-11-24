import {
  Dimensions,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useEffect } from "react";
import { ScreenLayout } from "../../layouts/ScreenLayout";
import { globalStyles } from "../../constants/styles";
import Entypo from "@expo/vector-icons/Entypo";
import IonIcons from "@expo/vector-icons/Ionicons";
import { Vspacer } from "../../components/spacer/Vspacer";
import { colors__1 } from "../../constants/colors__1";
import { LabelText } from "../../components/textComponents/LabelText";
import AntDesign from "@expo/vector-icons/AntDesign";
import {
  extractAmPm,
  extractHour,
  extractHourMinutes,
  getCalendarGrid,
} from "../../utils/helpers";
import { scheduleByHour } from "../../constants/data";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

const days = ["M", "T", "W", "T", "F", "S", "S"];

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const screenWidth = Dimensions.get("window").width;

const toMondayIndex = (jsDay) => (jsDay === 0 ? 6 : jsDay - 1);

const Header = () => {
  return (
    <View style={{ ...globalStyles.flexRowBtw, paddingHorizontal: 20 }}>
      <Pressable style={styles.headerLeft}>
        <Entypo name="chevron-thin-left" size={18} color={colors__1.primary} />
      </Pressable>
      <Pressable style={{ ...globalStyles.flexRow, gap: 5 }}>
        <LabelText
          title="November 2025"
          style={{ ...globalStyles.font16Semibold }}
        />
        <Entypo
          name="chevron-thin-down"
          size={15}
          color={colors__1.iconPrimary}
        />
      </Pressable>
      <Pressable style={styles.headerRight}>
        <AntDesign name="plus" size={18} color={colors__1.primary} />
      </Pressable>
    </View>
  );
};

const Tab4 = () => {
  const [selectedDate, setSelectedDate] = React.useState<Date>(new Date());
  const [selectedDay, setSelectedDay] = React.useState<Date>(null);
  return (
    <ScreenLayout backgroundColor={colors__1.primary100}>
      <View style={{ flex: 1 }}>
        <Vspacer size={5} />
        <Header />

        <Vspacer size={15} />
        <View>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
          >
            {getCalendarGrid(2025, 10).map((week, index) => (
              <View style={styles.weekContainer} key={index}>
                {week.map((day, index2) => (
                  <Pressable
                    onPress={() => {
                      if (day) {
                        setSelectedDay(day);
                      }
                    }}
                    key={index2}
                    style={{
                      flex: 1,
                      alignItems: "center",
                    }}
                  >
                    {day && (
                      <>
                        <LabelText
                          // title={days[new Date(day).getDay() - 1]}
                          title={days[toMondayIndex(new Date(day).getDay())]}
                          style={{
                            ...globalStyles.font14Semibold,
                            color:
                              String(selectedDay) == String(day)
                                ? colors__1.textPrimary
                                : colors__1.textSecondary,
                          }}
                        />

                        <Vspacer size={5} />

                        <View key={index2} style={styles.dayContainer}>
                          <>
                            <View
                              style={{
                                backgroundColor:
                                  String(selectedDay) == String(day)
                                    ? colors__1.success
                                    : colors__1.primary300,
                                ...styles.activeIndicator,
                              }}
                            />
                            <View
                              key={index2}
                              style={{
                                backgroundColor:
                                  String(selectedDay) == String(day)
                                    ? colors__1.primary
                                    : colors__1.primary200,
                                ...styles.dateContainer,
                              }}
                            >
                              <LabelText
                                title={new Date(day).getDate().toString()}
                                style={{
                                  color:
                                    String(selectedDay) == String(day)
                                      ? "#fff"
                                      : colors__1.textSecondary,
                                  fontSize: 12,
                                }}
                              />
                            </View>
                          </>
                        </View>
                      </>
                    )}
                  </Pressable>
                ))}
              </View>
            ))}
          </ScrollView>
        </View>
        <Vspacer size={10} />
        <View style={{ flex: 1, paddingHorizontal: 20 }}>
          <View style={styles.tasksContainer}>
            <Vspacer size={10} />
            {scheduleByHour.map((hourTime, index) => (
              <View
                key={index}
                style={{
                  ...globalStyles.flexRow,
                  alignItems: "flex-start",
                }}
              >
                <View
                  style={{
                    width: 50,
                    ...globalStyles.allCenter,
                  }}
                >
                  <Text style={styles.leftTime}>
                    {extractHour(hourTime.hour) + "\n"}
                    <Text
                      style={{
                        fontSize: 10,
                        color: colors__1.textSecondary,
                      }}
                    >
                      {extractAmPm(hourTime.hour)}
                    </Text>
                  </Text>
                </View>
                <View
                  style={{
                    ...styles.tasksRightBox,

                    // borderColor: getCurrentHour(hourTime.hour)
                    //   ? colors__1.primary
                    //   : colors__1.primary100,
                    borderLeftColor:
                      index == 0 ? colors__1.primary : colors__1.primary100,
                  }}
                >
                  {hourTime.data.map((time, index2) => (
                    <Pressable
                      key={index2}
                      style={{
                        ...styles.taskHighlighter,

                        // backgroundColor: [
                        //   getCurrentHour(time.timeStart),
                        //   getCurrentHour(time.timeEnd),
                        // ].includes(true)
                        //   ? colors__1.primary200
                        //   : "transparent",
                        backgroundColor:
                          index2 == 1 && index == 0
                            ? colors__1.primary200
                            : "transparent",
                      }}
                    >
                      <View
                        style={{
                          ...styles.taskHighlighterLeftIconContainer,

                          backgroundColor: time.color,
                        }}
                      >
                        <MaterialIcons name="task-alt" size={15} color="#fff" />
                      </View>
                      <View style={{ flex: 1 }}>
                        <LabelText
                          title={time.title}
                          numberOfLines={1}
                          style={{
                            ...globalStyles.font12Semibold,
                          }}
                        />
                        <Vspacer size={2} />
                        <LabelText
                          title={`${extractHourMinutes(
                            time.timeStart
                          )} - ${extractHourMinutes(time.timeEnd)}`}
                          style={{
                            color: colors__1.textSecondary,
                            fontSize: 12,
                          }}
                        />
                      </View>
                      <Pressable>
                        {time.completed == true && (
                          <IonIcons
                            name="checkbox"
                            size={18}
                            color={time.color}
                          />
                        )}
                        {!time.completed && (
                          <IonIcons
                            name="square-outline"
                            size={18}
                            color={time.color}
                          />
                        )}
                      </Pressable>
                    </Pressable>
                  ))}
                </View>
              </View>
            ))}
            <Vspacer size={15} />
          </View>
        </View>
      </View>
    </ScreenLayout>
  );
};

export default Tab4;

const styles = StyleSheet.create({
  headerLeft: {
    height: 40,
    width: 40,
    borderRadius: 30,
    backgroundColor: "#fff",
    ...globalStyles.allCenter,
  },
  headerRight: {
    height: 40,
    width: 40,
    borderRadius: 30,
    backgroundColor: colors__1.primary200,
    ...globalStyles.allCenter,
  },
  weekContainer: {
    width: screenWidth,
    paddingHorizontal: 20,
    ...globalStyles.flexRow,
    gap: 5,
  },
  dayContainer: {
    height: 80,
    width: "100%",
    borderRadius: 20,
    backgroundColor: colors__1.primary200,
    justifyContent: "space-between",
    alignItems: "center",
    // paddingVertical: 10,
  },
  activeIndicator: {
    height: 7,
    width: 7,
    borderRadius: 10,

    marginTop: 10,
  },
  dateContainer: {
    height: 30,
    width: 30,
    borderRadius: 30,

    ...globalStyles.allCenter,
    marginBottom: 5,
  },
  tasksContainer: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 20,
  },
  leftTime: {
    ...globalStyles.font14Semibold,
    color: colors__1.textPrimary,
    textAlign: "right",
    lineHeight: 21,
    fontSize: 12,
  },
  tasksRightBox: {
    flex: 1,

    paddingVertical: 15,
    gap: 5,
    paddingLeft: 10,
    borderLeftWidth: 2,
    // borderColor: getCurrentHour(hourTime.hour)
    //   ? colors__1.primary
    //   : colors__1.primary100,
    // borderLeftColor:
    //   index == 0 ? colors__1.primary : colors__1.primary100,
    borderBottomWidth: 2,
    borderBottomColor: colors__1.primary100,
  },
  taskHighlighter: {
    ...globalStyles.flexRow,
    gap: 10,
    paddingHorizontal: 10,
    paddingVertical: 10,
    // backgroundColor: [
    //   getCurrentHour(time.timeStart),
    //   getCurrentHour(time.timeEnd),
    // ].includes(true)
    //   ? colors__1.primary200
    //   : "transparent",
    // backgroundColor:
    //   index2 == 1 && index == 0
    //     ? colors__1.primary200
    //     : "transparent",
    borderRadius: 50,
  },
  taskHighlighterLeftIconContainer: {
    height: 40,
    width: 40,
    borderRadius: 50,

    ...globalStyles.allCenter,
  },
});
