import {
  FlatList,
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
import Feather from "@expo/vector-icons/Feather";
import { Vspacer } from "../components/spacer/Vspacer";
import { LabelText } from "../components/textComponents/LabelText";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Entypo from "@expo/vector-icons/Entypo";
import AntDesign from "@expo/vector-icons/AntDesign";

const inSceenColors = {
  primary: "#fece01",
  secondary: "#a0b8cd",
  tertiary: "#0e0f10",
  quatenary: "#f8f8fa",
  grey: "#A7a7a7",
  quinary: "#1b0f29",
};

const users = [
  {
    id: "1",
    name: "Kelly",
    image: "https://www.loremfaces.net/96/id/1.jpg",
    hasStory: false,
  },
  {
    id: "2",
    name: "Alfred",
    image: "https://www.loremfaces.net/96/id/2.jpg",
    hasStory: true,
  },
  {
    id: "3",
    name: "Ken",
    image: "https://www.loremfaces.net/96/id/3.jpg",
    hasStory: true,
  },
  {
    id: "4",
    name: "Barry",
    image: "https://www.loremfaces.net/96/id/4.jpg",
    hasStory: false,
  },
  {
    id: "5",
    name: "Diana",
    image: "https://www.loremfaces.net/96/id/5.jpg",
    hasStory: false,
  },
  {
    id: "6",
    name: "Agie",
    image: "https://www.loremfaces.net/96/id/1.jpg",
    hasStory: false,
  },
  {
    id: "7",
    name: "Tobi",
    image: "https://www.loremfaces.net/96/id/2.jpg",
    hasStory: false,
  },
];

const posts = [
  {
    id: "1",
    owner: {
      username: "Barry",
      image: "https://www.loremfaces.net/96/id/4.jpg",
    },
    caption: "I'm in love with this place 💖",
    images: [
      "https://visitsantorini.co.uk/wp-content/uploads/2023/09/visit-santorini-1.jpg",
    ],
    likes: 152,
    comments: 40,
    createdAt: new Date(),
    isLiked: true,
  },
  {
    id: "2",
    owner: {
      username: "Ken",
      image: "https://www.loremfaces.net/96/id/3.jpg",
    },
    caption: "LM10 💖",
    images: [
      "https://static.foxnews.com/foxnews.com/content/uploads/2022/12/lionel-messi1.jpg",
    ],
    likes: 250,
    comments: 20,
    createdAt: new Date(),
    isLiked: true,
  },
];

const RenderPost = ({ item }: { item: any }) => {
  return (
    <Pressable style={{ paddingHorizontal: 20 }}>
      <View style={{ ...globalStyles.flexRow, gap: 15 }}>
        <View style={{ flex: 1, ...globalStyles.flexRow, gap: 10 }}>
          <Image
            source={{ uri: item.owner.image }}
            style={{ height: 50, width: 50, borderRadius: 50 }}
          />
          <View>
            <LabelText
              title={item.owner.username}
              style={{ ...globalStyles.font14Semibold }}
            />
            {/* <Vspacer size={1} /> */}
            <LabelText
              title="2 days ago"
              style={{
                ...globalStyles.font14Medium,
                color: inSceenColors.grey,
                fontSize: 12,
              }}
            />
          </View>
        </View>
        <Pressable>
          <Ionicons
            name="ellipsis-vertical"
            size={20}
            color={inSceenColors.quinary}
          />
        </Pressable>
      </View>
      <Vspacer size={5} />
      <View>
        <LabelText title={item.caption} />
        <Vspacer size={5} />
        <Image
          source={{ uri: item.images[0] }}
          style={{ height: 220, width: "100%", borderRadius: 20 }}
        />
      </View>
      <Vspacer size={5} />
      <View style={{ ...globalStyles.flexRow, gap: 15 }}>
        <View style={{ flex: 1, ...globalStyles.flexRow, gap: 20 }}>
          <Pressable style={{ ...globalStyles.flexRow, gap: 5 }}>
            <Entypo
              name="heart"
              size={18}
              color={item.isLiked ? "#EB4040" : inSceenColors.grey}
            />
            <LabelText
              title={item.likes}
              style={{ ...globalStyles.font14Semibold }}
            />
          </Pressable>
          <Pressable style={{ ...globalStyles.flexRow, gap: 5 }}>
            <AntDesign name="comment" size={18} color={inSceenColors.grey} />
            <LabelText
              title={item.comments}
              style={{
                ...globalStyles.font14Semibold,

                color: inSceenColors.quinary,
              }}
            />
          </Pressable>
          <Pressable>
            <Feather name="bookmark" size={18} color={inSceenColors.grey} />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
};

const UIScreen = () => {
  return (
    <ScreenLayout>
      <View style={{ flex: 1 }}>
        <FlatList
          data={posts}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => <RenderPost item={item} />}
          contentContainerStyle={{ gap: 20 }}
          ListHeaderComponent={
            <>
              <View style={{ padding: 20, ...globalStyles.flexRow, gap: 15 }}>
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      ...globalStyles.font20Bold,
                      color: inSceenColors.quinary,
                    }}
                  >
                    Social
                    <Text style={{ color: inSceenColors.primary }}>B</Text>ox
                  </Text>
                </View>
                <View style={{ ...globalStyles.flexRow, gap: 10 }}>
                  <Pressable style={styles.headerIconContainer}>
                    <Ionicons
                      name="chatbubbles"
                      size={20}
                      color={inSceenColors.quinary}
                    />
                  </Pressable>
                  <Pressable style={styles.headerIconContainer}>
                    <Feather
                      name="search"
                      size={20}
                      color={inSceenColors.quinary}
                    />
                  </Pressable>
                </View>
              </View>

              <View style={{}}>
                <View style={{ paddingHorizontal: 20 }}>
                  <View style={styles.addPostBox}>
                    <View>
                      <LabelText
                        title="Compose new post"
                        style={{
                          // color: inSceenColors.quinary,
                          color: inSceenColors.grey,
                          ...globalStyles.font14Semibold,
                          fontSize: 12,
                          // ...globalStyles.font14Light,
                        }}
                      />
                    </View>

                    <View style={styles.addPostBoxSeparator} />
                    <View style={{ ...globalStyles.flexRow, gap: 20 }}>
                      <Pressable style={{ ...globalStyles.flexRow, gap: 10 }}>
                        <MaterialIcons
                          name="add-photo-alternate"
                          size={20}
                          color={inSceenColors.grey}
                        />
                        <LabelText
                          title="Add Photo"
                          style={{
                            ...globalStyles.font14Semibold,
                            fontSize: 12,
                          }}
                        />
                      </Pressable>
                      <Pressable style={{ ...globalStyles.flexRow, gap: 10 }}>
                        <Entypo
                          name="video-camera"
                          size={15}
                          color={inSceenColors.grey}
                        />
                        <LabelText
                          title="Add Video"
                          style={{
                            ...globalStyles.font14Semibold,
                            fontSize: 12,
                          }}
                        />
                      </Pressable>
                    </View>
                  </View>
                </View>
                <Vspacer size={8} />
                <View>
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: 20 }}
                  >
                    <View style={{ ...globalStyles.flexRow, gap: 10 }}>
                      {users.map((item, index) => (
                        <View
                          key={index}
                          style={{ width: 70, ...globalStyles.allCenter }}
                        >
                          <View
                            style={{
                              ...styles.statusRing,
                              borderWidth: item.hasStory ? 2 : 0,
                            }}
                          >
                            <Image
                              source={{ uri: item.image }}
                              style={{
                                height: 60,
                                width: 60,
                                borderRadius: 70,
                              }}
                            />
                          </View>
                          <Vspacer size={1} />
                          <LabelText
                            title={item.name}
                            style={{
                              ...globalStyles.font14Semibold,
                              fontSize: 12.5,
                              textAlign: "center",
                            }}
                          />
                        </View>
                      ))}
                    </View>
                  </ScrollView>
                </View>
              </View>
            </>
          }
        />
      </View>
    </ScreenLayout>
  );
};

export default UIScreen;

const styles = StyleSheet.create({
  headerIconContainer: {
    height: 45,
    width: 45,
    borderRadius: 45,
    backgroundColor: inSceenColors.quatenary,
    ...globalStyles.allCenter,
  },
  addPostBox: {
    padding: 20,
    borderRadius: 20,
    backgroundColor: inSceenColors.quatenary,
  },
  addPostBoxSeparator: {
    marginVertical: 15,
    height: 0.5,
    width: "100%",
    backgroundColor: "#CFCFDD",
  },
  statusRing: {
    height: 70,
    width: 70,
    borderRadius: 70,
    borderWidth: 2,
    borderColor: inSceenColors.primary,
    ...globalStyles.allCenter,
  },
});
