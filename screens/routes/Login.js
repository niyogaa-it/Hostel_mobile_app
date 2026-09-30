import react, { useState } from "react";
import {
  StyleSheet,
  View,
  Dimensions,
  Text,
  Pressable,
  TextInput,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "react-native-vector-icons/Ionicons";
// import studentLogin from '../../query/get_student_details';
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
const keyboardVerticalOffset = Platform.OS === "ios" ? 40 : 0;

export default function Login({ navigation }) {
  const [number, onChangeNumber] = react.useState(null);
  return (
    // <ScrollView>
      
        <SafeAreaView style={styles.container}><TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
          <View>
            {/* <Image
              source={require("../../assets/temp_icons/logo.png")}
              style={{ width: 280, height: 80 }}
            /> */}

            <Text style={styles.heading}>Enter Registered Mobile Number:-</Text>
            <TextInput
              style={styles.input}
              onChangeText={onChangeNumber}
              value={number}
              placeholder="9XXXXXXXXX"
              keyboardType="numeric"
            />
            <Pressable
              style={styles.button}
              onPress={() => {
                console.log("studentLogin");
              }}
            >
              {/* <Text style={styles.text}>Send Code</Text> */}
            </Pressable>

            <Pressable
              onPress={() => {
                navigation.navigate("Welcome");
              }}
            >
              <View style={{ flexDirection: "row", justifyContent: "center" }}>
                <Icon name="arrow-back" size={25} color="#601d6a" />
                <Text
                  style={{
                    color: "#000",
                    paddingTop: 3,
                    fontSize: 16,
                    lineHeight: 19,
                  }}
                >
                  Go Back
                </Text>
              </View>
            </Pressable>
          </View>
      </TouchableWithoutFeedback>
        </SafeAreaView>
    // </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    height: windowHeight,
    width: windowWidth,
    alignItems: "center",
    justifyContent: "center",
  },
  heading: {
    flexDirection: "row",
    fontSize: 14,
    lineHeight: 20,
    // fontWeight: 'bold',
    letterSpacing: 0.25,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 32,
  },
  button: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15,
    paddingHorizontal: 32,
    borderRadius: 10,
    elevation: 1,
    backgroundColor: "#601d6a",
    margin: 5,
  },
  text: {
    fontSize: 16,
    lineHeight: 21,
    fontWeight: "bold",
    letterSpacing: 0.25,
    color: "white",
  },
  input: {
    height: 40,
    margin: 10,
    padding: 10,
    backgroundColor: "#e6e6e6",
  },
});
