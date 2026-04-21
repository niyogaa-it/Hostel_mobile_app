import react, { useState } from "react";
import {
  StyleSheet,
  Image,
  View,
  Dimensions,
  Text,
  Pressable,
  TextInput,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Icon from "react-native-vector-icons/Fontisto";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
import remoteRequest from "../../mics/helpers";
// import studentLogin from '../../query/get_student_details';
import helpers from "../../mics/helpers";

function Auth_component(props) {
  const navigation = useNavigation();
  const [mobile, setMobile] = useState("");
  const [Loading, setLoading] = useState(false);
  const [error, seterror] = useState("");

  const authProcess = async () => {
    console.log(props.type);
    // console.log("authProcess");
    setLoading(true);
    if (mobile == "") {
      seterror("Please Enter Registered Mobile Number");
      setLoading(false);
    } else {
      if (mobile.length < 10) {
        seterror("Please Enter 10 Digit Mobile Number");
        setLoading(false);
      } else if (mobile.length > 10) {
        seterror("Please Have Entered More Then 10 Digit Mobile Number");
        setLoading(false);
      } else {
        console.log(props.type == "student");
        if (props.type == "student") {
          try {
            // console.log("a");
            console.log(props.type);
            var res = await helpers.postMethod("/student/un/secure/login", {
              phone_number: mobile,
            });
            var data = res.data;
            console.log("data", data);
            if (data.status == 201) {
              setLoading(false);
              navigation.navigate("Otp", {
                mobile: mobile,
                otp: data.otp,
                type: props.type,
              });
            } else {
              seterror(data.message);
              setLoading(false);
            }
          } catch (error) {
            console.log(error.message);
            setLoading(false);
            seterror(error.message);
          }
        } else {
          try {
            var res = await helpers.postMethod(
              "/student/un/secure/guardian/login",
              { phone_number: mobile }
            );
            var data = res.data;
            console.log(data);
            if (data.status == 201) {
              navigation.navigate("Otp", {
                mobile: mobile,
                otp: data.otp,
                type: props.type,
              });
            } else {
              seterror(data.message);
              setLoading(false);
            }
          } catch (error) {
            console.log(error.message);
            seterror(error.message);
          }
        }
      }
    }
  };
  return (
    // <KeyboardAvoidingView behavior='height'>
    <ScrollView>
      {/* <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}> */}
      <View>
        <Text style={styles.heading}>
          <Icon name="mobile-alt" size={15} color="#000" /> Login with Mobile
          Number
        </Text>
        <TextInput
          maxLength={10}
          style={styles.input}
          onChangeText={(text) => {
            setMobile(text);
          }}
          value={mobile}
          placeholder="9XXXXXXXXX"
          keyboardType="numeric"
        />
        <Pressable style={styles.button} onPress={Loading ? null : authProcess}>
          {/* {Loading ? (
            <Text style={styles.text}>Loading..</Text>
          ) : ( */}
          <Text style={styles.text}>Send Code</Text>
          {/* )} */}
        </Pressable>
        {error ? (
          <Text
            style={{
              color: "red",
              fontSize: 12,
              lineHeight: 15,
              paddingVertical: 5,
              paddingHorizontal: 32,
            }}
          >
            {error}
          </Text>
        ) : null}
      </View>
      {Loading ? <ActivityIndicator size="large" color="#0000ff" /> : null}
      {/* </TouchableWithoutFeedback> */}
    </ScrollView>
    // </KeyboardAvoidingView>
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
    alignItems: "flex-start",
    justifyContent: "flex-start",
    paddingVertical: 12,
    paddingHorizontal: 3,
  },
  button: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15,
    paddingHorizontal: 32,
    borderRadius: 10,
    elevation: 1,
    backgroundColor: "#601d6a",
    marginTop: 20,
  },
  text: {
    fontSize: 16,
    lineHeight: 21,
    fontWeight: "bold",
    letterSpacing: 0.25,
    color: "#fff",
  },
  input: {
    height: 50,
    borderRadius: 8,
    padding: 10,
    backgroundColor: "#e6e6e6",
  },
});

export default Auth_component;
