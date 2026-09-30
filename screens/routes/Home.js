import { useEffect, useState } from "react";

import {
  StyleSheet,
  Image,
  View,
  Dimensions,
  Text,
  ImageBackground,
  Pressable,
  ScrollView,
  Platform,
  Modal,
  useWindowDimensions,
} from "react-native";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
import Header from "../components/Header";
import Slider from "../components/Slider";
import Footer from "../components/Footer";
import moment from "moment";
import getNotifications from "../../query/get_notification";
import getAnnouncement from "../../query/get_announcement";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

export default function Home({ navigation }) {
  const [announcementImage, setAnnouncementImage] = useState(null);
  const [announcementAspectRatio, setAnnouncementAspectRatio] = useState(2 / 3);
  const [isAnnouncementVisible, setIsAnnouncementVisible] = useState(false);
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const maxModalWidth = screenWidth * 0.9;
  const maxModalHeight = screenHeight * 0.78;
  const modalWidth = Math.min(
    maxModalWidth,
    maxModalHeight * announcementAspectRatio
  );
  const modalHeight = modalWidth / announcementAspectRatio;

  useEffect(() => {
    let isMounted = true;

    const fetchAnnouncement = async () => {
      const data = await getAnnouncement();
      const imageUrl = data?.result_data?.upload_imag;

      if (
        isMounted &&
        data?.status === 200 &&
        data?.result_data?.status === "1" &&
        imageUrl
      ) {
        Image.getSize(
          imageUrl,
          (width, height) => {
            if (!isMounted) return;

            setAnnouncementAspectRatio(width / height);
            setAnnouncementImage(imageUrl);
            setIsAnnouncementVisible(true);
          },
          () => {
            if (!isMounted) return;

            setAnnouncementImage(imageUrl);
            setIsAnnouncementVisible(true);
          }
        );
      }
    };

    fetchAnnouncement();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Header />
        <Slider />
        <View style={styles.subcontainer}>
          <View style={[styles.grid]}>
            <View style={styles.left_box}>
              <Pressable
                onPress={() => {
                  navigation.navigate("Leave_application");
                }}
              >
                <ImageBackground
                  source={require("../../assets/temp_icons/icons3.png")}
                  style={styles.icon_style}
                >
                  <View style={styles.caption}>
                    <Text style={styles.caption}>Leave Application</Text>
                  </View>
                </ImageBackground>
              </Pressable>
            </View>
            <View style={styles.right_box}>
              <Pressable
                onPress={() => {
                  navigation.navigate("Laundry");
                }}
              >
                <ImageBackground
                  source={require("../../assets/temp_icons/luandry_1.png")}
                  style={styles.icon_style}
                >
                  <View style={styles.caption}>
                    <Text
                      style={{
                        alignItems: "center",
                        fontSize: 12,
                        fontWeight: "bold",
                        marginTop:
                          Platform.OS == "ios"
                            ? Dimensions.get("window").height / 17
                            : Dimensions.get("window").height / 15,
                        lineHeight: 15,
                        letterSpacing: 0.35,
                      }}
                    >
                      Laundry
                    </Text>
                  </View>
                </ImageBackground>
              </Pressable>
            </View>
          </View>
          <View style={[styles.center_cur, { marginTop: -17 }]}>
            <View style={styles.center_cur_yellow}></View>
          </View>
          <View style={[styles.grid, { marginTop: 10 }]}>
            <View style={styles.bottom_left__box}>
              <Pressable
                onPress={() => {
                  navigation.navigate("Add_Feedback_queries");
                }}
              >
                <ImageBackground
                  source={require("../../assets/temp_icons/icons2-removebg-preview.png")}
                  style={styles.icon_style}
                >
                  <View style={styles.caption}>
                    <Text style={styles.caption}>Feedback & Queries</Text>
                  </View>
                </ImageBackground>
              </Pressable>
            </View>
            <View style={styles.bottom_right__box}>
              <Pressable
                  onPress={() => {
                    navigation.navigate("Daily_menu");
                  }}
                >
              <ImageBackground
                source={require("../../assets/temp_icons/menu_trans.png")}
                style={styles.icon_style}
              >
                <View
                  style={styles.caption}
                >
                  <Text style={styles.caption}>Daily Menu</Text>
                </View>
              </ImageBackground>
              </Pressable>
            </View>
          </View>
        </View>
      </View>
      <Footer />
      <Modal
        transparent
        animationType="fade"
        visible={isAnnouncementVisible}
        onRequestClose={() => setIsAnnouncementVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View
            style={[
              styles.announcementModal,
              { width: modalWidth, height: modalHeight },
            ]}
          >
            <Image
              source={{ uri: announcementImage }}
              resizeMode="contain"
              style={styles.announcementImage}
              onLoad={(event) => {
                const { width, height } = event.nativeEvent.source;

                if (width && height) {
                  setAnnouncementAspectRatio(width / height);
                }
              }}
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close announcement"
              hitSlop={8}
              onPress={() => setIsAnnouncementVisible(false)}
              style={styles.closeButton}
            >
              <Icon name="close" size={22} color="#601d6a" />
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
   flex:1
  },
  modalBackdrop: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0, 0, 0, 0.55)",
  },
  announcementModal: {
    backgroundColor: "transparent",
    borderRadius: 20,
    overflow: "visible",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  announcementImage: {
    width: "100%",
    height: "100%",
    borderRadius: 20,
  },
  closeButton: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  subcontainer: {
    // height: windowHeight / 2,
    // width: windowWidth / 3,
    // flexDirection: "column",
    marginBottom: 100,
  },
  grid: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
  center_cur: {
    zIndex: 2,
    height: 50,
    width: 50,
    borderRadius: 50,
    borderWidth: 10,
    borderColor: "#601d6a",
    marginLeft: "45%",
  },
  center_cur_yellow: {
    height: 30,
    width: 30,
    borderRadius: 50,
    borderWidth: 14,
    borderColor: "yellow",
    alignItems: "center",
    justifyContent: "center",
  },
  left_box: {
    width: windowWidth / 2.5,
    borderBottomLeftRadius: 40,
    borderTopRightRadius: 40,
    backgroundColor: "#f8dffd",
    padding: 5,
    marginTop: 20,
    marginRight: 10,
  },
  right_box: {
    width: windowWidth / 2.5,
    borderBottomRightRadius: 40,
    borderTopLeftRadius: 40,
    backgroundColor: "#f8dffd",
    padding: 5,
    marginTop: 20,
    marginLeft: 10,
  },
  bottom_left__box: {
    zIndex: 2,
    width: windowWidth / 2.5,
    borderTopLeftRadius: 40,
    borderBottomRightRadius: 40,
    backgroundColor: "#f8dffd",
    padding: 5,
    marginTop: -30,
    marginRight: 10,
  },
  bottom_right__box: {
    zIndex: 2,
    width: windowWidth / 2.5,
    borderBottomLeftRadius: 40,
    borderTopRightRadius: 40,
    backgroundColor: "#f8dffd",
    padding: 5,
    marginTop: -30,
    marginLeft: 10,
  },
  caption: {
    alignItems: "center",
    fontSize: 12,
    fontWeight: "bold",
    marginTop:
      Platform.OS == "ios"
        ? Dimensions.get("window").height / 18
        : Dimensions.get("window").height / 17,
    lineHeight: 15,
    letterSpacing: 0.35,
  },
  icon_style: {
    height: 130,
  },
});
