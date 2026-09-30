import react, { useState } from "react";
import {
  StyleSheet,
  Image,
  View,
  Dimensions,
  Text,
  Pressable
} from "react-native";

import Header from "../components/Header";
import Footer from "../components/Footer";
import { useNavigation } from "@react-navigation/native";
import Sub_header from "../components/Sub_header";
import { SafeAreaView } from "react-native-safe-area-context";
// import { Dimensions } from 'react-native-web';
export default function Daily_menu() {
  const navigation = useNavigation();
  const [number, onChangeNumber] = useState(null);
  return (
    <SafeAreaView style={{ marginTop: 0, backgroundColor: "#fff",flex:1 }}>
      <Header />

      <Sub_header title="Menu" />

      <View style={{ flex:1}}>
        <View style={[styles.overlay, { height: Dimensions.get('window').height }]} />

        <View
          style={{
            marginTop: 10,
            marginHorizontal: "5%",
            flexDirection: "row",
            justifyContent: "flex-start",
            alignItems: "center",
          }}
        >
          <View
            style={{
              // width: "10",
              paddingRight: "43%",
            }}
          >
            {/* <Image
              style={{
                width: 33,
                height: 33,
              }}
              source={require("../../assets/temp_icons/icons13.png")}
            /> */}
          </View>
          {/* <Text style={{ fontSize: 20, fontWeight: "bold" }}>Menu</Text> */}
        </View>
        <Pressable
          onPress={() => {
            navigation.navigate("Veg");
          }}
          style={styles.row}
        >
          <Image
            style={{
              width: 70,
              height: 70,
              borderRadius: 70,
              justifyContent: "flex-start",
            }}
            source={require("../../assets/veg.jpg")}
          />
          <Text style={styles.label}>VEGETARIANS</Text>
          <View>
            <Image
              style={{
                width: 50,
                height: 50,
              }}
              source={require("../../assets/temp_icons/icons10.png")}
            />
            {/* <MaterialIcons name="arrow-forward-ios" size={30} color="#601d6a" /> */}
          </View>
        </Pressable>
        <Pressable
          onPress={() => {
            navigation.navigate("Egg");
          }}
          style={styles.row}
        >
          <Image
            style={{
              width: 70,
              height: 70,
              borderRadius: 70,
            }}
            source={require("../../assets/veg.jpg")}
          />
          <Text style={[{...styles.label,textTransform:'uppercase'}]}>Veg + Egg (Plan 1)</Text>
          <View>
            <Image
              style={{
                width: 50,
                height: 50,
              }}
              source={require("../../assets/temp_icons/icons10.png")}
            />
          </View>
        </Pressable>
        <Pressable
          onPress={() => {
            navigation.navigate("VegEgg");
          }}
          style={styles.row}
        >
          <Image
            style={{
              width: 70,
              height: 70,
              borderRadius: 70,
            }}
            source={require("../../assets/veg.jpg")}
          />
          <Text style={[{...styles.label,textTransform:'uppercase'}]}>Veg + Egg (Plan 2)</Text>
          <View>
            <Image
              style={{
                width: 50,
                height: 50,
              }}
              source={require("../../assets/temp_icons/icons10.png")}
            />
          </View>
        </Pressable>
        <Pressable
          onPress={() => {
            navigation.navigate("NonVeg");
          }}
          style={styles.row}
        >
          <Image
            style={{
              width: 70,
              height: 70,
              borderRadius: 70,
              justifyContent: "flex-start",
            }}
            source={require("../../assets/veg.jpg")}
          />
          <Text style={[{...styles.label,textTransform:'uppercase'}]}>Non-Veg (Plan 1) </Text>
          <View>
            <Image
              style={{
                width: 50,
                height: 50,
              }}
              source={require("../../assets/temp_icons/icons10.png")}
            />
            {/* <MaterialIcons name="arrow-forward-ios" size={30} color="#601d6a" /> */}
          </View>
        </Pressable>
        <Pressable
          onPress={() => {
            navigation.navigate("NonVeg2");
          }}
          style={styles.row}
        >
          <Image
            style={{
              width: 70,
              height: 70,
              borderRadius: 70,
              justifyContent: "flex-start",
            }}
            source={require("../../assets/veg.jpg")}
          />
          <Text style={[{...styles.label,textTransform:'uppercase'}]}>Non-Veg (Plan 2)</Text>
     
            <Image
              style={{
                width: 50,
                height: 50,
                // justifyContent: "flex-start",
              }}
              source={require("../../assets/temp_icons/icons10.png")}
            />
        </Pressable>
      </View>
      {/* <Footer /> */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    // marginTop: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    width: "90%",
    backgroundColor: "#ebebeb",
    borderTopLeftRadius: 100,
    borderBottomLeftRadius: 100,
    borderTopRightRadius: 40,
    borderBottomRightRadius: 40,
    marginLeft: "5%",
    marginRight: "5%",
    marginTop: "5%",
  },
  label: {
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: 1,
    fontWeight: "500",
  },
  overlay: {
    flex: 1,
    position: "absolute",
    left: 0,
    top: 0,
    height: "100%",
    backgroundColor: "#883495",
    width: 100,
  },
});
