import React, { useState } from "react";
import { View, Dimensions, Pressable, Image } from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  runOnJS,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { globalStyles } from "../constants/styles";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { BlurView } from "expo-blur";
import { Vspacer } from "../components/spacer/Vspacer";
import { LabelText } from "../components/textComponents/LabelText";
import Entypo from "@expo/vector-icons/Entypo";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;
const CIRCLE_SIZE = screenWidth;
const BASE_CIRCLE_SIZE = screenWidth * 1.4;
// const INNER_CIRCLE_SIZE = 70;
const INNER_CIRCLE_SIZE = BASE_CIRCLE_SIZE * 0.14; // tweak ratio for aesthetics
const END_POSITION = 200;
const CARD_WIDTH = screenWidth - 20;
const CARD_GAP = 40;
const MAX_VISIBLE_CARDS = 3;

const cards = [
  {
    image:
      "https://www.passportandpixels.com/wp-content/uploads/2022/11/really-wildlife-nature-holiday-collab_pp.jpg",
    color: "#03071e",
  },
  {
    image:
      "https://mybayutcdn.bayut.com/mybayut/wp-content/uploads/best-7-countries-to-visit-E-22-10.ar21102020-1024x640.jpg",
    color: "#370617",
  },
  {
    image:
      "https://www.destinationanalysts.com/wp-content/uploads/2020/05/image-1030x626.png",
    color: "#370617",
  },
  {
    image:
      "https://deadsea.com/wp-content/uploads/2019/02/MOST-BUTIFUL-NATURAL-PLACES--e1622732164303.jpg",
    color: "#370617",
  },
  {
    image:
      "https://worldofwanderlust.com/wp-content/uploads/2014/10/ferdinand-stohr-W1FIkdPAB7E-unsplash-scaled.jpg",
    color: "#370617",
  },
  {
    image:
      "https://travelandwander.com/cdn/shop/articles/NatureDestinations_11_1200x1200.jpg?v=1633155290",
    color: "#370617",
  },
  {
    image:
      "https://www.tomorrowsworldtoday.com/wp-content/uploads/2023/12/Nordland-Norway-Top-Travel-Destinations-Nature-Lovers.png",
    color: "#370617",
  },
  {
    image:
      "https://i0.wp.com/theorangebackpack.nl/wp-content/uploads/2023/03/Lake-Louise-Canada-In-Summer-scaled.jpg?w=2220&ssl=1",
    color: "#370617",
  },
  {
    image:
      "https://cms.musafir.com/uploads/df9a883d_a285_4e7b_bf07_f88f796bc4da_8c5e98e9cb.jpeg",
    color: "#370617",
  },
  {
    image:
      "https://i0.wp.com/theorangebackpack.nl/wp-content/uploads/2023/04/Kirkjufell-2-scaled.jpg?w=2220&ssl=1",
    color: "#370617",
  },
  // "#03071e",
  // "#370617",
  // "#6a040f",
  // "#d00000",
  // "#e85d04",
  // "#faa307",
  // "#f48c06",
  // "#e76f51",
  // "#f4a261",
  // "#e9c46a",
  // "#264653",
];

const UIScreen = () => {
  // Dynamically adjust circle size based on number of items
  // const dynamicCircleSize = Math.max(
  //   BASE_CIRCLE_SIZE,
  //   INNER_CIRCLE_SIZE * cards.length
  // );
  const dynamicCircleSize = BASE_CIRCLE_SIZE;

  const radius = dynamicCircleSize / 2 - INNER_CIRCLE_SIZE / 2;

  const circleRotateZ = useSharedValue(0);
  const scrollOffsetX = useSharedValue(0);
  const scrollIndex = useSharedValue(0);
  const isScrollLeft = useSharedValue(false);
  const isScrollRight = useSharedValue(false);
  const currentIndex = useSharedValue(0);

  const frontCardTranslateX = useSharedValue(0);
  const cardsStackedAnim = useSharedValue(0);
  // const [currentIndex, setCurrentIndex] = useState(0);

  const panGesture = Gesture.Pan()
    .onUpdate((e) => {
      if (Math.abs(e.translationX) < CARD_WIDTH / 1.5) {
        // console.log("panning...");
        frontCardTranslateX.value = e.translationX;
      }
    })
    .onEnd((e) => {
      if (e.translationX < 0 && Math.abs(e.translationX) > CARD_WIDTH * 0.2) {
        // isScrollLeft.value = true;
        // isScrollRight.value = false;
        // frontCardTranslateX.value = withTiming(0, { duration: 300 });

        // cardsStackedAnim.value = withTiming(1, { duration: 300 });
        // cardsStackedAnim.value = 0;
        if (currentIndex.value == cards.length - 1) return;
        currentIndex.value = withTiming(currentIndex.value + 1, {
          duration: 300,
        });
        // slide the card here
      } else if (
        e.translationX > 0 &&
        Math.abs(e.translationX) > CARD_WIDTH * 0.2
      ) {
        // isScrollLeft.value = false;
        // isScrollRight.value = true;
        // frontCardTranslateX.value = withTiming(0, { duration: 300 });
        if (currentIndex.value == 0) return;
        currentIndex.value = withTiming(currentIndex.value - 1, {
          duration: 300,
        });
      } else {
        frontCardTranslateX.value = withTiming(0, { duration: 100 });
        isScrollLeft.value = false;
        isScrollRight.value = false;
      }

      // if (e.translationX > 0 && Math.abs(e.translationX) > CARD_WIDTH * 0.2) {
      //   isScrollRight.value = true;
      //   // slide the card here
      // } else {
      //   frontCardTranslateX.value = withTiming(0, { duration: 100 });
      //   isScrollRight.value = false;
      // }
    });

  const cardsScrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollOffsetX.value = event.contentOffset.x;
    },
  });

  const animatedBaseCircle = useAnimatedStyle(() => {
    const anglePerItem = 360 / cards.length;
    const baseCircleRotateZ = -currentIndex.value * anglePerItem; // rotate one slice per index

    return {
      transform: [{ rotateZ: `${baseCircleRotateZ}deg` }],
    };
  });

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#E1E1E1",
        // justifyContent: "center",
        alignItems: "center",
      }}
    >
      <View
        style={{
          height: screenHeight * 0.15,
          justifyContent: "center",
          paddingHorizontal: 20,
          ...globalStyles.flexRowBtw,
          width: "100%",
        }}
      >
        <LabelText
          title="Places"
          style={{ ...globalStyles.font20Bold, fontSize: 26 }}
        />
        <Entypo name="chevron-thin-down" size={20} color="black" />
      </View>
      <View
        style={{
          width: screenWidth,
          height: screenHeight * 0.65,
          // backgroundColor: "grey",

          // paddingBottom: 30,
        }}
      >
        {/* <Vspacer /> */}
        <GestureDetector gesture={panGesture}>
          {/* <View> */}

          <View
            style={{ ...globalStyles.allCenter, height: "100%", width: "100%" }}
          >
            {cards.map((item, index) => {
              const rotate = useDerivedValue(() => {
                if (index == currentIndex.value)
                  return withTiming(0, { duration: 300 });
                if (currentIndex.value + 1 == index)
                  return withTiming(4, { duration: 500 });
                return withTiming(0, { duration: 300 });
              });

              const cardStyle = useAnimatedStyle(() => {
                return {
                  position: "absolute",
                  transform: [
                    {
                      translateY: interpolate(
                        currentIndex.value,
                        [index - 1, index, index + 1],
                        [-CARD_GAP * 1.5, 0, 0]
                      ),
                    },

                    {
                      translateX: interpolate(
                        currentIndex.value,
                        [index - 1, index, index + 1],
                        [0, 0, -CARD_WIDTH - 10]
                      ),
                    },

                    {
                      rotateZ: `${rotate.value}deg`,
                    },
                    {
                      scale: interpolate(
                        currentIndex.value,
                        [index - 1, index, index + 1],
                        [0.8, 1, 1]
                      ),
                    },
                  ],
                  opacity: interpolate(
                    currentIndex.value,
                    [index - 1, index, index + 1],
                    [1 - 1 / MAX_VISIBLE_CARDS, 1, 1]
                  ),
                };
              });
              return (
                <Animated.View
                  key={index}
                  style={[
                    {
                      borderRadius: 20,

                      width: screenWidth - 20,
                      height: 350,

                      zIndex: cards.length - index,

                      // backgroundColor: item, // Red
                      overflow: "hidden",
                    },
                    // style,
                    cardStyle,
                  ]}
                >
                  <Image
                    source={{
                      uri: item.image,
                    }}
                    style={{ height: "100%", width: "100%" }}
                  />
                </Animated.View>
              );
            })}
          </View>
        </GestureDetector>
        {/* </View> */}
      </View>
      <Animated.View
        style={[
          {
            height: dynamicCircleSize,
            width: dynamicCircleSize,
            borderRadius: dynamicCircleSize / 2,
            // backgroundColor: "grey",
            justifyContent: "center",

            alignItems: "center",
            position: "absolute",

            top: screenHeight * 0.8,
            // transform: [{ rotateZ: "0deg" }],
            // top: screenHeight * 0.9 - (dynamicCircleSize - BASE_CIRCLE_SIZE) / 4,
            // 0deg = 0 index
            // 360deg = card length - 1
          },
          animatedBaseCircle,
        ]}
      >
        {cards.map((item, index) => {
          const angle = (index / cards.length) * 2 * Math.PI - Math.PI / 2; // start from top
          const x = radius * Math.cos(angle);
          const y = radius * Math.sin(angle);

          return (
            <Pressable
              onPress={() => {
                if (currentIndex.value == index) return;

                currentIndex.value = withTiming(index, { duration: 300 });
              }}
              key={index}
              style={[
                {
                  position: "absolute",
                  height: INNER_CIRCLE_SIZE,
                  width: INNER_CIRCLE_SIZE,
                  borderRadius: INNER_CIRCLE_SIZE / 2,
                  backgroundColor: item.color,
                  transform: [{ translateX: x }, { translateY: y }],
                  overflow: "hidden",
                },
              ]}
            >
              {/* <View style={{ height: "100%", width: "100%" }}>
                <Image
                  source={{ uri: item.image }}
                  style={{
                    height: "100%",
                    width: "100%",
                    position: "absolute",
                  }}
                />
                <BlurView
                  intensity={70}
                  tint="dark"
                  experimentalBlurMethod="dimezisBlurView"
                  style={{
                    height: "100%",
                    width: "100%",
                    backgroundColor: "rgba(0,0,0,0.2)",
                    ...globalStyles.allCenter,
                    position: "absolute",
                  }}
                >
          
                </BlurView>
              </View> */}
              <View style={{ height: "100%", width: "100%" }}>
                <Image
                  source={{ uri: item.image }}
                  blurRadius={70}
                  style={{
                    height: "100%",
                    width: "100%",
                    position: "absolute",
                  }}
                />
                <View
                  style={{
                    height: "100%",
                    width: "100%",
                    backgroundColor: "rgba(0,0,0,0.2)",
                    ...globalStyles.allCenter,
                  }}
                >
                  {/* content here */}
                </View>
              </View>
            </Pressable>
          );
        })}
      </Animated.View>
    </View>
  );
};

export default UIScreen;
