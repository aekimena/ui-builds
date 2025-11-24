import {
  Dimensions,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React from "react";
import { globalStyles } from "../constants/styles";
import Animated, {
  Extrapolation,
  interpolate,
  scrollTo,
  useAnimatedRef,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
} from "react-native-reanimated";
import { Vspacer } from "../components/spacer/Vspacer";
import { LabelText } from "../components/textComponents/LabelText";
import { colors } from "../constants/colors";
import { ScreenLayout } from "../layouts/ScreenLayout";
import Feather from "@expo/vector-icons/Feather";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const screenWidth = Dimensions.get("window").width;

const cards = [
  {
    id: "1",
    title: "Deadpool & Wolverine",
    description:
      "Wade Wilson / Deadpool finds himself in a fight for the survival of his home-world and must convince a reluctant Wolverine to help him. The first R-rated MCU film. :contentReference[oaicite:1]{index=1}",
    genre: ["Action", "Adventure", "Superhero"],
    date_released: "2024-07-26",
    imdb_rating: "7.5",
    image:
      "https://i.pinimg.com/originals/6f/4a/b8/6f4ab823d4a61e08724d647c14daa888.jpg",
  },
  {
    id: "2",
    title: "Captain America: Brave New World",
    description:
      "Sam Wilson as Captain America investigates a conspiracy involving U.S. President Thaddeus Ross. :contentReference[oaicite:2]{index=2}",
    genre: ["Action", "Adventure", "Superhero"],
    date_released: "2025-02-14",
    imdb_rating: "6.8",
    image: "https://posterspy.com/wp-content/uploads/2024/02/bravenewworld.jpg",
  },
  {
    id: "3",
    title: "Thunderbolts*",
    description:
      "A team of reformed villains are recruited by Valentina Allegra de Fontaine to carry out government missions. Final film of Phase Five. :contentReference[oaicite:3]{index=3}",
    genre: ["Action", "Superhero", "Thriller"],
    date_released: "2025-05-02",
    imdb_rating: "6.9",
    image:
      "https://static1.srcdn.com/wordpress/wp-content/uploads/2025/05/01685606_poster_w780.jpg",
  },
  {
    id: "4",
    title: "The Marvels",
    description:
      "Carol Danvers (Captain Marvel) has her powers entangled with Kamala Khan and Monica Rambeau; the unlikely trio must team up to save the universe. :contentReference[oaicite:4]{index=4}",
    genre: ["Action", "Adventure", "Superhero"],
    date_released: "2023-11-10",
    imdb_rating: "5.5",
    image:
      "https://www.posterhub.com.sg/images/detailed/140/111969_The_Marvels_Final_B.jpg",
  },
  {
    id: "5",
    title: "Guardians of the Galaxy Vol. 3",
    description:
      "The Guardians must rally to save one of their own and face the threat of the High Evolutionary, possibly leading to the end of the team as we know it. :contentReference[oaicite:5]{index=5}",
    genre: ["Action", "Adventure", "Comedy", "Superhero"],
    date_released: "2023-05-05",
    imdb_rating: "7.9",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6508d53d-9f08-4740-a8a1-d26e4506f78a/detgxzi-6277fddb-9d41-4d09-8854-5f3407b3efa6.jpg/v1/fill/w_1280,h_1811,q_75,strp/guardians_of_the_galaxy_vol_3_poster_by_marvelmango_detgxzi-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTgxMSIsInBhdGgiOiJcL2ZcLzY1MDhkNTNkLTlmMDgtNDc0MC1hOGExLWQyNmU0NTA2Zjc4YVwvZGV0Z3h6aS02Mjc3ZmRkYi05ZDQxLTRkMDktODg1NC01ZjM0MDdiM2VmYTYuanBnIiwid2lkdGgiOiI8PTEyODAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.yeJTCLtpExnAbGlzWCsXBcOgXzj1yYVXZeNOwDE-nc8",
  },
];

const SPACING = 15;
const CARD_WIDTH = screenWidth * 0.8;
const CARD_HEIGHT = 500;

const UIScreen = () => {
  const offsetX = useSharedValue(0);

  const animatedRef = useAnimatedRef<Animated.ScrollView>();
  const scroll = useSharedValue<number>(0);

  useDerivedValue(() => {
    scrollTo(animatedRef, scroll.value * (CARD_WIDTH + SPACING), 0, true);
  });

  const cardsScrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      offsetX.value = event.contentOffset.x;
    },
  });

  const onCardPress = (index: number) => {
    scroll.value = index;
  };
  return (
    <ScreenLayout backgroundColor="#ECECEC" statusBarBackgroundColor="#ECECEC">
      <View style={{ flex: 1 }}>
        <Vspacer size={10} />
        <View style={{ paddingHorizontal: 20 }}>
          <View
            style={{
              height: 45,
              width: "100%",
              borderRadius: 10,
              backgroundColor: "#fff",
              ...globalStyles.flexRowBtw,
              paddingHorizontal: 15,
            }}
          >
            <LabelText
              title="Search"
              style={{ fontSize: 15, color: colors.textSecondary }}
            />
            <Feather name="search" size={20} color="#5A82D8" />
          </View>
          <Vspacer size={15} />
          <LabelText
            title="Now Playing"
            style={{ ...globalStyles.font18SemiBold, fontSize: 24 }}
          />
        </View>
        <Vspacer size={10} />
        <Animated.ScrollView
          ref={animatedRef}
          onScroll={cardsScrollHandler}
          horizontal
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={16}
          snapToInterval={CARD_WIDTH + SPACING}
          decelerationRate="fast"
          contentContainerStyle={{
            paddingHorizontal: SPACING,
          }}
        >
          {cards.map((card, index) => {
            const inputRange = [
              (index - 1) * (CARD_WIDTH + SPACING),
              index * (CARD_WIDTH + SPACING),
              (index + 1) * (CARD_WIDTH + SPACING),
            ];
            const animatedStyle = useAnimatedStyle(() => {
              const scale = interpolate(
                offsetX.value,
                inputRange,
                [0.8, 1, 0.8],
                Extrapolation.CLAMP
              );

              const marginRight = interpolate(
                offsetX.value,
                inputRange,
                [SPACING, 2, SPACING],
                Extrapolation.CLAMP
              );

              return {
                transform: [{ scale }],
                marginRight: index == cards.length - 2 ? 2 : marginRight,
              };
            });

            const cardInfoAnimatedStyle = useAnimatedStyle(() => {
              const opacity = interpolate(
                offsetX.value,
                inputRange,
                [0, 1, 0],
                Extrapolation.CLAMP
              );
              return { opacity };
            });
            return (
              <AnimatedPressable
                onPress={() => onCardPress(index)}
                key={index}
                style={[
                  {
                    width: CARD_WIDTH,

                    overflow: "hidden",
                  },
                  animatedStyle,
                ]}
              >
                <Animated.Image
                  source={{ uri: card.image }}
                  style={{
                    height: CARD_HEIGHT,
                    width: "100%",
                    borderRadius: 20,
                    shadowColor: "#000",
                    shadowRadius: 20,
                  }}
                />
                <Vspacer size={10} />
                <Animated.View style={[cardInfoAnimatedStyle]}>
                  <View style={{ ...globalStyles.flexRow, gap: 5 }}>
                    <View
                      style={{
                        padding: 1,
                        borderRadius: 3,
                        paddingHorizontal: 2,
                        borderWidth: 1,
                        borderColor: colors.textSecondary,
                      }}
                    >
                      <LabelText
                        title="IMDb"
                        style={{ fontSize: 11, color: colors.textSecondary }}
                      />
                    </View>
                    <LabelText
                      title={card.imdb_rating}
                      style={{ fontSize: 12.5, color: colors.textSecondary }}
                    />
                  </View>
                  <Vspacer size={2} />
                  <LabelText
                    title={card.title}
                    style={{ ...globalStyles.font18SemiBold }}
                    numberOfLines={1}
                  />
                  <Vspacer size={1} />
                  <LabelText
                    title={card.genre.join(", ")}
                    style={{ color: colors.textSecondary, fontSize: 13 }}
                  />
                </Animated.View>
              </AnimatedPressable>
            );
          })}
        </Animated.ScrollView>
      </View>
    </ScreenLayout>
  );
};

export default UIScreen;

const styles = StyleSheet.create({});
