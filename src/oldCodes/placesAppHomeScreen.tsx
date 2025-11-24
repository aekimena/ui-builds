import {
  Dimensions,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import React from "react";
import { ScreenLayout } from "../layouts/ScreenLayout";
import { Vspacer } from "../components/spacer/Vspacer";
import { globalStyles } from "../constants/styles";
import { LabelText } from "../components/textComponents/LabelText";
import Feather from "@expo/vector-icons/Feather";
import Octicons from "@expo/vector-icons/Octicons";
import AntDesign from "@expo/vector-icons/AntDesign";
import { colors } from "../constants/colors";

const homeColors = {
  card: "#F7F7F7",
  iconPrimary: "#252525",
  iconSecondary: "#9e9e9e",
  textPrimary: "#252525",
  textSecondary: "#9e9e9e",

  border: "#d3d3d3",
  primary: "#69CB6D",
  overlay: "rgba(0,0,0,0.15)",
  overlay200: "rgba(0,0,0,0.2)",
  star: "#FFD700",
  antiWhite: "#ececec",
};
const screenWidth = Dimensions.get("window").width;

const packages = [
  {
    id: "1",
    title: "All Package",
    value: "all",
  },
  { id: "2", title: "Flight Package", value: "flight" },
  { id: "3", title: "Hotel Package", value: "hotel" },
  { id: "4", title: "Tour Package", value: "tour" },
  { id: "5", title: "Cruise Package", value: "cruise" },
  { id: "6", title: "Car Rental", value: "car" },
];

const popularDestinations = [
  {
    id: "2",
    name: "Eiffel Tower",
    location: "France",
    image:
      "https://www.cnet.com/a/img/resize/ac600002b0da27a1db4e0eb7787b72b2f25ca1a3/hub/2015/02/25/49752f72-14d6-4033-af9c-88d40611d3c7/eiffel1.jpg?auto=webp&fit=crop&height=1200&width=1200",
    rating: 4.7,
    reviews: 980,
  },
  {
    id: "1",
    name: "Mount Fuji",
    location: "Japan",
    image: "https://d.ibtimes.com/en/full/801779/mount-fuji-symbol-japan.jpg",
    rating: 4.8,
    reviews: 1200,
  },
  // {
  //   id: "3",
  //   name: "Great Wall",
  //   location: "China",
  //   // image: require("../../assets/images/great-wall.jpg"),
  //   rating: 4.6,
  //   reviews: 860,
  // },
  // {
  //   id: "4",
  //   name: "Grand Canyon",
  //   location: "USA",
  //   // image: require("../../assets/images/grand-canyon.jpg"),
  //   rating: 4.9,
  //   reviews: 1500,
  // },
  // {
  //   id: "5",
  //   name: "Sydney Opera House",
  //   location: "Australia",
  //   // image: require("../../assets/images/sydney-opera-house.jpg"),
  //   rating: 4.5,
  //   reviews: 720,
  // },
];

const beautifulNaturePlaces = [
  {
    id: "4",
    name: "Patagonia",
    location: "Argentina",
    rating: 4.9,
    reviews: 1500,
    image:
      "https://www.ecocamp.travel/hubfs/Lazo%20Weber%20IG%20(15%20of%201).jpg#keepProtocol",
  },
  {
    id: "1",
    name: "Yosemite",
    location: "USA",
    rating: 4.8,
    reviews: 1200,
    image:
      "https://cdn.aarp.net/content/dam/aarp/travel/destinations/2020/09/1140-yosemite-hero.imgcache.rev204addd79229484fa9c5278665cd40ef.jpg",
  },
  {
    id: "2",
    name: "Banff",
    location: "Canada",
    rating: 4.7,
    reviews: 980,
    image:
      "https://tnphotos.s3.ca-central-1.amazonaws.com/uploads/2024/01/Banff-1-1024x693.jpg",
  },
  {
    id: "3",
    name: "Swiss Alps",
    location: "Switzerland",
    rating: 4.6,
    reviews: 860,
    image:
      "https://www.sherpany.com/hubfs/Blog%20Images/Switzerland%20Alps.jpg",
  },

  // {
  //   id: "5",
  //   name: "New Zealand",
  //   location: "New Zealand",
  //   rating: 4.5,
  //   reviews: 720,
  //   image: ''
  // },
];

const SubHeader = ({ title }: { title: string }) => {
  return (
    <View
      style={{
        paddingHorizontal: 20,
        ...globalStyles.flexRowBtw,
        gap: 15,
      }}
    >
      <LabelText
        title={title}
        style={{
          ...globalStyles.font16Medium,
          color: homeColors.textPrimary,
        }}
      />
      <Pressable>
        <LabelText
          title="View All"
          style={{
            ...globalStyles.font14Medium,
            fontSize: 12,
            color: homeColors.textSecondary,
          }}
        />
      </Pressable>
    </View>
  );
};

const PackageItem = ({ item, selectedPackage, setSelectedPackage }: any) => {
  return (
    <Pressable
      style={{
        ...styles.packageCard,

        paddingLeft: selectedPackage === item.value ? 1 : 15,

        backgroundColor:
          selectedPackage === item.value ? "transparent" : homeColors.card,
        borderWidth: selectedPackage === item.value ? 1.5 : 0,
      }}
      onPress={() => setSelectedPackage(item.value)}
    >
      {selectedPackage === item.value && (
        <View style={styles.packageCardInnerCircle}>
          <Feather name="grid" size={15} color={homeColors.iconPrimary} />
        </View>
      )}

      <LabelText
        title={item.title}
        style={{
          ...globalStyles.font14Semibold,
          fontSize: 12,
          color:
            selectedPackage === item.value
              ? homeColors.textPrimary
              : homeColors.textSecondary,
        }}
      />
    </Pressable>
  );
};

const HomeScreen = () => {
  const [selectedPackage, setSelectedPackage] = React.useState("all");
  return (
    <ScreenLayout backgroundColor={"#ffffff"}>
      <View style={{ flex: 1 }}>
        <ScrollView>
          <Vspacer size={20} />
          {/* header */}
          <View
            style={{ paddingHorizontal: 20, ...globalStyles.flexRow, gap: 15 }}
          >
            <View style={{ flex: 1 }}>
              <LabelText
                title="Find your favorite place"
                style={{ ...globalStyles.font20Semibold, fontSize: 25 }}
              />
            </View>
            <Pressable style={styles.bellContainer}>
              <Feather name="bell" size={20} color={homeColors.iconPrimary} />
            </Pressable>
          </View>
          <Vspacer size={15} />
          {/* search */}
          <View
            style={{ ...globalStyles.flexRow, gap: 15, paddingHorizontal: 20 }}
          >
            <View style={styles.searchInputContainer}>
              <Feather
                name="search"
                size={18}
                color={homeColors.iconSecondary}
              />
              <View style={{ flex: 1 }}>
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search destination, place"
                />
              </View>
            </View>
            <Pressable
              style={{ ...styles.bellContainer, height: 50, width: 50 }}
            >
              <Octicons
                name="sliders"
                size={18}
                color={homeColors.iconSecondary}
              />
            </Pressable>
          </View>
          {/* categories */}
          <Vspacer size={15} />
          <View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 20 }}
            >
              <View style={{ ...globalStyles.flexRow, gap: 15 }}>
                {packages.map((item, index) => (
                  // <Pressable
                  //   key={item.id}
                  //   style={{
                  //     ...styles.packageCard,

                  //     paddingLeft: selectedPackage === item.value ? 1 : 15,

                  //     backgroundColor:
                  //       selectedPackage === item.value
                  //         ? "transparent"
                  //         : homeColors.card,
                  //     borderWidth: selectedPackage === item.value ? 1.5 : 0,
                  //   }}
                  //   onPress={() => setSelectedPackage(item.value)}
                  // >
                  //   {selectedPackage === item.value && (
                  //     <View style={styles.packageCardInnerCircle}>
                  //       <Feather
                  //         name="grid"
                  //         size={15}
                  //         color={homeColors.iconPrimary}
                  //       />
                  //     </View>
                  //   )}

                  //   <LabelText
                  //     title={item.title}
                  //     style={{
                  //       ...globalStyles.font14Semibold,
                  //       fontSize: 12,
                  //       color:
                  //         selectedPackage === item.value
                  //           ? homeColors.textPrimary
                  //           : homeColors.textSecondary,
                  //     }}
                  //   />
                  // </Pressable>
                  <PackageItem
                    key={item.id}
                    item={item}
                    selectedPackage={selectedPackage}
                    setSelectedPackage={setSelectedPackage}
                  />
                ))}
              </View>
            </ScrollView>
          </View>
          {/* trending */}
          <Vspacer size={15} />
          <View>
            <SubHeader title="Spend little time in nature" />
            <Vspacer size={5} />
            <View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 20 }}
              >
                <View style={{ ...globalStyles.flexRow, gap: 15 }}>
                  {beautifulNaturePlaces.map((item, index) => (
                    <Pressable key={item.id} style={styles.naturePlacesCard}>
                      <View style={styles.layer} />
                      <Image
                        source={{ uri: item.image }}
                        style={{ height: "100%", width: "100%" }}
                      />
                      <View style={styles.placesCardFooter}>
                        <LabelText
                          title={item.name}
                          style={{
                            ...globalStyles.font14Medium,
                            // fontSize: 12.5,
                            color: "#fff",
                          }}
                          numberOfLines={1}
                        />
                        <View style={{ ...globalStyles.flexRowBtw, gap: 10 }}>
                          <View style={{ flex: 1 }}>
                            <LabelText
                              title={item.location}
                              numberOfLines={1}
                              style={styles.NaturePlacesCardFooterTexts}
                            />
                          </View>
                          <View style={{ ...globalStyles.flexRow, gap: 3 }}>
                            <AntDesign
                              name={"star"}
                              size={10}
                              color={homeColors.star}
                            />
                            <LabelText
                              title={item.rating.toString()}
                              style={styles.NaturePlacesCardFooterTexts}
                            />
                          </View>
                        </View>
                      </View>
                    </Pressable>
                  ))}
                </View>
              </ScrollView>
            </View>
          </View>
          {/* popular destinations */}
          <Vspacer size={15} />
          <View>
            <SubHeader title="Popular Destinations" />
            <Vspacer size={5} />

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 20 }}
            >
              <View style={{ ...globalStyles.flexRow, gap: 15 }}>
                {popularDestinations.map((item, index) => (
                  <Pressable key={item.id} style={styles.destinationCard}>
                    <View style={styles.layer} />
                    <Image
                      source={{ uri: item.image }}
                      style={{ height: "100%", width: "100%" }}
                    />
                    <View style={styles.destinationCardHeader}>
                      <View style={{ ...globalStyles.flexRowBtw }}>
                        <View style={styles.destinationCardRating}>
                          <AntDesign
                            name={"star"}
                            size={15}
                            color={homeColors.star}
                          />
                          <LabelText
                            title={item.rating.toString()}
                            style={{ color: "#fff", fontSize: 12.5 }}
                          />
                        </View>
                        <Pressable style={styles.destinationCardlike}>
                          <Feather name="heart" size={15} color="#fff" />
                        </Pressable>
                      </View>
                    </View>
                    <View
                      style={{
                        ...styles.destinationCardHeader,
                        top: undefined,
                        bottom: 15,
                      }}
                    >
                      <LabelText
                        title={item.name}
                        style={{
                          ...globalStyles.font16Medium,

                          color: "#fff",
                        }}
                        numberOfLines={1}
                      />

                      <View style={{ flex: 1 }}>
                        <LabelText
                          title={item.location}
                          numberOfLines={1}
                          style={{
                            ...globalStyles.font14Medium,
                            color: homeColors.antiWhite,
                          }}
                        />
                      </View>
                    </View>
                  </Pressable>
                ))}
              </View>
            </ScrollView>
          </View>
          <Vspacer size={100} />
        </ScrollView>
      </View>
    </ScreenLayout>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  bellContainer: {
    height: 60,
    width: 60,
    borderRadius: 50,
    ...globalStyles.allCenter,
    backgroundColor: homeColors.card,
  },
  searchInputContainer: {
    flex: 1,
    ...globalStyles.flexRow,
    gap: 10,
    paddingHorizontal: 15,
    height: 50,
    backgroundColor: homeColors.card,
    borderRadius: 50,
  },
  searchInput: {
    height: "100%",
    ...globalStyles.font14Medium,
    color: colors.textPrimary,
    fontSize: 13,
  },
  packageCard: {
    height: 45,

    paddingRight: 15,

    borderRadius: 50,
    ...globalStyles.flexRow,
    ...globalStyles.allCenter,

    borderColor: homeColors.border,
    gap: 8,
  },
  packageCardInnerCircle: {
    height: 40,
    width: 40,
    borderRadius: 40,
    backgroundColor: homeColors.primary,
    ...globalStyles.allCenter,
  },
  layer: {
    position: "absolute",
    // height: "100%",
    // width: "100%",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    // backgroundColor: 'rgba(0,0,0,0.2)',
    backgroundColor: homeColors.overlay,
    borderRadius: 20,
    zIndex: 2,
  },
  placesCardFooter: {
    position: "absolute",
    width: "100%",
    bottom: 10,
    paddingHorizontal: 10,
    zIndex: 3,
  },
  naturePlacesCard: {
    height: 200,
    width: 180 * 0.8,
    borderRadius: 20,
    // padding: 10,
    overflow: "hidden",
  },
  destinationCard: {
    borderWidth: 0.5,
    borderColor: homeColors.border,
    height: 200,
    width: screenWidth * 0.8,
    borderRadius: 20,
    overflow: "hidden",
  },
  destinationCardHeader: {
    position: "absolute",
    width: "100%",
    top: 15,
    paddingHorizontal: 15,
    zIndex: 3,
  },
  destinationCardRating: {
    ...globalStyles.flexRow,
    gap: 5,
    backgroundColor: homeColors.overlay200,
    height: 30,
    paddingHorizontal: 10,
    borderRadius: 50,
  },
  destinationCardlike: {
    backgroundColor: homeColors.overlay200,
    height: 30,
    width: 30,
    borderRadius: 30,
    ...globalStyles.allCenter,
  },
  NaturePlacesCardFooterTexts: {
    ...globalStyles.font14Medium,
    fontSize: 10.5,
    color: homeColors.antiWhite,
  },
});
