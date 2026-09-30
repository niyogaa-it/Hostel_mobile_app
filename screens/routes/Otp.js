import react, { useState, useEffect } from "react";
import {
  StyleSheet,
  Image,
  View,
  Dimensions,
  Text,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "react-native-vector-icons/Ionicons";
import helpers from "../../mics/helpers";
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from "react-native-confirmation-code-field";
import { StackActions } from "@react-navigation/routers";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

const style = StyleSheet.create({
  root: { flex: 1, padding: 20 },
  title: { textAlign: "center", fontSize: 30 },
  codeFieldRoot: { marginTop: 20, marginBottom: 20 },
  cell: {
    width: 50,
    height: 50,
    lineHeight: 50,
    fontSize: 24,
    borderWidth: 2,
    borderColor: "#00000030",
    textAlign: "center",
  },
  focusCell: {
    borderColor: "#000",
  },
});

const CELL_COUNT = 6;
export default function Otp({ route, navigation }) {
  const { mobile, otp, type } = route.params;

  const [number, onChangeNumber] = react.useState("");
  var [timerValue, onChangeTimerValue] = react.useState(30);
  const ref = useBlurOnFulfill({ number, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    number,
    onChangeNumber,
  });

  useEffect(() => {
    startCountDown();
  }, []);
  function startCountDown() {
    let interval = setInterval(() => {
      onChangeTimerValue((timerCount) => {
        timerCount <= 1 && clearInterval(interval);
        return timerCount - 1;
      });
    }, 1000); //each count lasts for a second
    //cleanup the interval on complete
    return () => clearInterval(interval);
  }

  function startCountDown1() {
    let interval = setInterval(() => {
      onChangeTimerValue((timerCount) => {
        timerCount <= 1 && clearInterval(interval);
        return 0;
      });
    }, 1000); //each count lasts for a second
    //cleanup the interval on complete
    return () => clearInterval(interval);
  }
  // console.log(this.props.route.params.mobile);
  const authProcess = async () => {
    // console.log(number);
    // console.log(mobile);
    // console.log(otp);
    if (number != null) {
      onChangeTimerValue(0);
      startCountDown1();
      // clearInterval(0)
      console.log(timerValue);
      console.log(number);
      if (type == "student") {
        try {
          var res = await helpers.postMethod("/student/un/secure/verify", {
            phone_number: mobile,
            orp: number,
          });
          console.log(res.data);
          var data = res.data;
          if (data.status == 200) {
            helpers.setToken(data.token);
            helpers.setUserType(type);
            navigation.goBack();
            navigation.dispatch(StackActions.replace("Home"));
          } else {
            alert(data.message);
          }
        } catch (error) {
          console.log(error.message);
          alert(error.message);
        }
      } else {
        try {
          var res = await helpers.postMethod(
            "/student/un/secure/guardian/verify",
            { phone_number: mobile, orp: number },
          );
          var data = res.data;
          if (data.status == 200) {
            helpers.setToken(data.token);
            helpers.setUserType(type);
            navigation.goBack();
            navigation.dispatch(StackActions.replace("Parents_home"));
          } else {
            alert(data.message);
          }
        } catch (error) {
          console.log(error.message);
          alert(error.message);
        }
      }
      // navigation.navigate('Home', { mobile });
    } else {
      alert("Invalid OTP");
    }
  };
  console.log(timerValue);
  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Image
          source={require("../../assets/temp_icons/logo.png")}
          style={{ width: 280, height: 80, marginLeft: windowWidth / 20 }}
        />
        <Text style={styles.heading}>Enter One Time Passcode (OTP):-</Text>
        <Text
          style={[
            styles.subTitle,
            { marginHorizontal: Dimensions.get("window").width / 25 },
          ]}
        >
          Sent to {mobile}
        </Text>
        <View style={{ width: "80%", alignSelf: "center" }}>
          <CodeField
            ref={ref}
            // {...props}
            // Use `caretHidden={false}` when users can't paste a text value, because context menu doesn't appear
            value={number}
            onChangeText={onChangeNumber}
            cellCount={CELL_COUNT}
            rootStyle={style.codeFieldRoot}
            keyboardType="number-pad"
            textContentType="oneTimeCode"
            renderCell={({ index, symbol, isFocused }) => (
              <Text
                key={index}
                style={[style.cell, isFocused && style.focusCell]}
                onLayout={getCellOnLayoutHandler(index)}
              >
                {symbol || (isFocused ? <Cursor /> : null)}
              </Text>
            )}
          />
        </View>

        {/* <TextInput
          style={styles.input}
          onChangeText={onChangeNumber}
          value={number}
          maxLength={6}
          placeholder="One Time Passcode"
          keyboardType="numeric"
        /> */}

        <Pressable style={styles.button} onPress={authProcess}>
          <Text style={styles.text}>Verify</Text>
        </Pressable>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            width: "85%",
            alignSelf: "center",
            // backgroundColor:'red'
          }}
        >
          {timerValue == 0 ? (
            <Text
              style={[
                styles.subTitle,
                {
                  paddingHorizontal: 0,
                },
              ]}
            >
              {" "}
              If you are not get otp resend again.
            </Text>
          ) : (
            <Text style={[styles.subTitle, { paddingHorizontal: 0 }]}>
              {" "}
              Resend Authorisation Code in {timerValue} sec.{" "}
            </Text>
          )}
          <Pressable
            style={{
              opacity: timerValue === 0 ? 1 : 0.5,
              alignItems: "center",
              justifyContent: "center",
              paddingVertical: 10,
              // paddingHorizontal: 32,
              width: windowHeight / 10,
              borderRadius: 10,
              elevation: 1,
              backgroundColor: "#601d6a",
              margin: 5,
            }}
            onPress={async () => {
              onChangeTimerValue(30);
              await new Promise((r) => setTimeout(r, 1000));
              if (type == "student") {
                try {
                  // console.log("a");
                  var res = await helpers.postMethod(
                    "/student/un/secure/login",
                    { phone_number: mobile },
                  );
                  var data = res.data;
                  console.log(data);
                  if (data.status == 201) {
                    startCountDown();
                    alert("OTP sent successfully");
                    onChangeNumber("");
                  } else {
                    seterror(data.message);
                    setLoading(false);
                  }
                } catch (error) {
                  console.log(error.message);
                  seterror(error.message);
                }
              } else {
                try {
                  var res = await helpers.postMethod(
                    "/student/un/secure/guardian/login",
                    { phone_number: mobile },
                  );
                  var data = res.data;
                  console.log(data);
                  if (data.status == 201) {
                    startCountDown();
                    alert("OTP sent successfully");
                  } else {
                    seterror(data.message);
                    // setLoading(false);
                  }
                } catch (error) {
                  console.log(error.message);
                  seterror(error.message);
                }
              }
            }}
          >
            <Text
              style={{
                color: "white",
              }}
            >
              {" "}
              Resend
            </Text>
          </Pressable>
        </View>

        <Pressable
          onPress={() => {
            navigation.navigate("Welcome");
          }}
        >
          <View
            style={{
              flexDirection: "row",

              marginTop: 20,
              justifyContent: "center",
            }}
          >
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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    height: windowHeight,
    // padding: 20,
    width: windowWidth,
    // alignItems: "center",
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
  subTitle: {
    flexDirection: "row",
    fontSize: 12,
    lineHeight: 15,
    // fontWeight: 'bold',
    // letterSpacing: 0.25,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  button: {
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    paddingVertical: 15,
    paddingHorizontal: 32,
    width: "85%",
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
