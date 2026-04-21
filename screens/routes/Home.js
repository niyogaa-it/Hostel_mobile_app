import { useState } from "react";
import React, { useEffect, useContext } from "react";

import {
  StyleSheet,
  Image,
  SafeAreaView,
  View,
  Dimensions,
  Text,
  ImageBackground,
  Pressable,
  ScrollView,
  Platform,
} from "react-native";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
import Header from "../components/Header";
import Slider from "../components/Slider";
import Footer from "../components/Footer";
import moment from "moment";
import react from "react";
import getNotifications from "../../query/get_notification";

export default function Home({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Header />
        <Slider />
        <View style={styles.subcontainer}>
          <View style={[styles.grid]}>
            <View style={styles.left_box}>
              <ImageBackground
                source={require("../../assets/temp_icons/icons3.png")}
                style={styles.icon_style}
              >
                <Pressable
                  style={styles.caption}
                  onPress={() => {
                    navigation.navigate("Leave_application");
                  }}
                >
                  <Text style={styles.caption}>Leave Application</Text>
                </Pressable>
              </ImageBackground>
            </View>
            <View style={styles.right_box}>
              <ImageBackground
                source={require("../../assets/temp_icons/luandry_1.png")}
                style={styles.icon_style}
              >
                <Pressable
                  style={styles.caption}
                  onPress={() => {
                    navigation.navigate("Laundry");
                  }}
                >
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
                </Pressable>
              </ImageBackground>
            </View>
          </View>
          <View style={[styles.center_cur, { marginTop: -17 }]}>
            <View style={styles.center_cur_yellow}></View>
          </View>
          <View style={[styles.grid, { marginTop: 10 }]}>
            <View style={styles.bottom_left__box}>
              <ImageBackground
                source={require("../../assets/temp_icons/icons2-removebg-preview.png")}
                style={styles.icon_style}
              >
                <Pressable
                  style={styles.caption}
                  onPress={() => {
                    navigation.navigate("Add_Feedback_queries");
                  }}
                >
                  <Text style={styles.caption}>Feedback & Queries</Text>
                </Pressable>
              </ImageBackground>
            </View>
            <View style={styles.bottom_right__box}>
              <ImageBackground
                source={require("../../assets/temp_icons/menu_trans.png")}
                style={styles.icon_style}
              >
                <Pressable
                  style={styles.caption}
                  onPress={() => {
                    navigation.navigate("Daily_menu");
                  }}
                >
                  <Text style={styles.caption}>Daily Menu</Text>
                </Pressable>
              </ImageBackground>
            </View>
          </View>

          <View
            style={{
              alignItems: "center",
              marginVertical: windowHeight / 20,
            }}
          ></View>
        </View>
      </View>
      <Footer />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    height: windowHeight,
    width: windowWidth,
    flexDirection: "column",
    justifyContent: "flex-start",
    // backgroundColor:'red'
    // marginBottom: 100,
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
