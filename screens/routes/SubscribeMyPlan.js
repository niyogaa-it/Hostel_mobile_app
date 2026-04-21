import moment from "moment";
// import { MaterialIcons } from '@expo/vector-icons';
import react, { useState } from "react";
import React, { useEffect, useContext } from "react";
import {
  StyleSheet,
  Image,
  SafeAreaView,
  View,
  Linking,
  Dimensions,
  Text,
  Pressable,
  ActivityIndicator,
  TextInput,
  ScrollView,
  useWindowDimensions,
} from "react-native";
import Header from "../components/Header";
import Sub_header from "../components/Sub_header";
import getWaterCan from "../../query/get_water_can";
import helpers from "../../mics/helpers";
import { useNavigation } from "@react-navigation/native";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
import AntDesign from "react-native-vector-icons/AntDesign";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import getSubscription, {
  getSubscribeMyPlanDetails,
} from "../../query/get_subscriptions";
import * as WebBrowser from "expo-web-browser";
import LoadingSrc from "../components/LoadingSrc";
import style from "react-native-datepicker/style";
export default function SubscribeMyPlan(props) {
  moment.locale("en");

  const navigation = useNavigation();

  // const navigation = useNavigation();
  const [data, onChangeLeave] = react.useState(null);
  const [planType, setPlanType] = React.useState("");
  const [planDetails, setPlanDetails] = react.useState({});
  const [planStudent, setPlanStudent] = react.useState({});
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    getData();
  }, []);

  function getData(type) {
    setLoading(true);
    // setPlanType(type);
    getSubscribeMyPlanDetails().then((data) => {
      setPlanType(data);
      setPlanDetails(data.plan_details);
      setPlanStudent(data.studentData);
      console.log("subscription", data);
      // console.log(planType.plan_details.plan_type);
      setLoading(false);
      // if (data.status === 200) {
      //   var res = data.result;
      //   if (res != undefined) {
      //     onChangeLeave(res);
      //     onChangeExpire(data.end_date);
      //   }
      //   // console.log(data.end_date);
      //   // onChangeLeave(res);
      //   // onCHangeEvent(true);
      // } else {
      //   setLoading(false);
      //   console.log("error", data);
      //   alert(data.message);
      // }
    });
  }

  const formatNumber = (number) => {
    if (number) {
      number = number.toString();
      var lastThree = number.substring(number.length - 3);
      var otherNumbers = number.substring(0, number.length - 3);
      if (otherNumbers != "") lastThree = "," + lastThree;
      var res = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree;
      return res;
    }
  };

  const makePayment = async () => {
    let token = await helpers.getToken();
    const url = `https://connect.ranimeyyammaihostel.org/payments/${token}/${planDetails.to_pay}/${planDetails.id}/${planDetails.plan_type}`;
console.log(planDetails)
    const supported = await Linking.canOpenURL(url);

    if (supported) {
      // Opening the link with some app, if the URL scheme is "http" the web link should be opened
      // by some browser in the mobile
      await Linking.openURL(url);
    } else {
      Alert.alert(`Don't know how to open this URL: ${url}`);
    }
  };
  return loading ? (
    <LoadingSrc />
  ) : (
    <View
      style={{
        marginTop: 0,
        height: "100%",
        backgroundColor: "#fff",
      }}
    >
      <Header />
      <Sub_header title="Subscriptions Plan" />
      {planType.message === "No plans found for you" ? (
        <View>
          <Text style={{ alignSelf: "center", marginVertical: 10 }}>
            No existing plan found for you
          </Text>
        </View>
      ) : (
        <>
          {planType && planType.plan_details.plan_type == "OneTime" ? (
            <ScrollView style={{ height: "auto" }}>
              <View style={{ marginTop: 20 }}>
                <View style={[styles.mainContainer]}>
                  <View style={styles.leftContainer}>
                    <Text>Student Type</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>
                      {planDetails.student_type === "new"
                        ? "New Student"
                        : "Old Student"}
                    </Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text>Plan Id</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>{planDetails.id}</Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text>Room No</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>{planDetails.room_no}</Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text>Bed Type</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>
                      {planDetails.bed_type === "lb"
                        ? "Lower Berth"
                        : "Upper Berth"}
                    </Text>
                  </View>
                </View>
              </View>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "bold",
                  alignSelf: "center",
                  marginVertical: 10,
                }}
              >
                Monthly
              </Text>
              <View>
                <View style={[styles.mainContainer]}>
                  <View style={styles.leftContainer}>
                    <Text>Parking Fees</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>₹{formatNumber(planDetails.parking)}</Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text>Transportation Fees</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>
                      ₹{formatNumber(planDetails?.transportation?.toString())}
                    </Text>
                  </View>
                </View>
              </View>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "bold",
                  alignSelf: "center",
                  marginVertical: 10,
                }}
              >
                Term {planDetails.term}
              </Text>
              <View>
                <View style={[styles.mainContainer]}>
                  <View style={styles.leftContainer}>
                    <Text>Meal ({planDetails.meal_type})</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>₹{formatNumber(planDetails.meal)}</Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text>Laundry</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>₹{formatNumber(planDetails.laundry)}</Text>
                  </View>
                </View>
              </View>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "bold",
                  alignSelf: "center",
                  marginVertical: 10,
                }}
              >
                One Time Payment
              </Text>
              <View style={{ marginBottom: 20 }}>
                <View style={[styles.mainContainer]}>
                  <View style={styles.leftContainer}>
                    <Text>Admission Fee</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>₹{formatNumber(planDetails.addmission_fee)}</Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text>Admission Kit</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>₹{formatNumber(planDetails.admisson_kit)}</Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text>Caution Deposit</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>₹{formatNumber(planDetails.caution_deposit)}</Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text>Cultural Fees</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>₹{formatNumber(planDetails.cultural_fees)}</Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text>Room Rent</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>₹{formatNumber(planDetails.room_rent)}</Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text style={{ fontWeight: "bold" }}>Total</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text style={{ fontWeight: "bold" }}>
                      ₹{formatNumber(planDetails.to_pay)}
                    </Text>
                  </View>
                </View>
                <Text style={{ marginHorizontal: 20, marginVertical: 10 }}>
                  * All Prices including GST
                </Text>
                <Pressable
                  style={[
                    {
                      //   marginTop: 100,
                      //   marginEnd: 10,
                      marginVertical: 15,
                      alignSelf: "center",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: 10,
                      backgroundColor: "#601d6a",
                      padding: 0,
                      marginLeft: 10,
                      width: 100,
                      height: 40,
                    },
                  ]}
                  onPress={async () => {
                    makePayment();
                  }}
                >
                  <Text style={styles.text}>Pay</Text>
                </Pressable>
              </View>
            </ScrollView>
          ) : null}
          {planType && planType.plan_details.plan_type == "MealChange" ? (
            <ScrollView style={{ height: "auto" }}>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "bold",
                  alignSelf: "center",
                  marginVertical: 10,
                }}
              >
                Meal Change
              </Text>
              <View>
                <View style={[styles.mainContainer]}>
                  <View style={styles.leftContainer}>
                    <Text>Meal ({planDetails.meal_type})</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>₹{formatNumber(planDetails.to_pay)}</Text>
                  </View>
                </View>
              </View>

              <View style={{ marginBottom: 20 }}>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text style={{ fontWeight: "bold" }}>Total</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text style={{ fontWeight: "bold" }}>
                      ₹{formatNumber(planDetails.to_pay)}
                    </Text>
                  </View>
                </View>
                <Text style={{ marginHorizontal: 20, marginVertical: 10 }}>
                  * All Prices including GST
                </Text>
                <Pressable
                  style={[
                    {
                      //   marginTop: 100,
                      //   marginEnd: 10,
                      marginVertical: 15,
                      alignSelf: "center",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: 10,
                      backgroundColor: "#601d6a",
                      padding: 0,
                      marginLeft: 10,
                      width: 100,
                      height: 40,
                    },
                  ]}
                  onPress={async () => {
                    makePayment();
                  }}
                >
                  <Text style={styles.text}>Pay</Text>
                </Pressable>
              </View>
            </ScrollView>
          ) : null}
          {planType && planType.plan_details.plan_type == "RoomChange" ? (
            <ScrollView style={{ height: "auto" }}>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "bold",
                  alignSelf: "center",
                  marginVertical: 10,
                }}
              >
                Room Change
              </Text>
              <View>
                <View style={[styles.mainContainer]}>
                  <View style={styles.leftContainer}>
                    <Text>Room No</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>{planDetails.room_no}</Text>
                  </View>
                </View>
              </View>
              {/* 
              <View>
                <View style={[styles.mainContainer]}>
                  <View style={styles.leftContainer}>
                    <Text>Room No ({planDetails.meal_type})</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>₹{formatNumber(planDetails.to_pay)}</Text>
                  </View>
                </View>
              </View> */}

              <View style={{ marginBottom: 20 }}>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text style={{ fontWeight: "bold" }}>Total</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text style={{ fontWeight: "bold" }}>
                      ₹{formatNumber(planDetails.to_pay)}
                    </Text>
                  </View>
                </View>
                <Text style={{ marginHorizontal: 20, marginVertical: 10 }}>
                  * All Prices including GST
                </Text>
                <Pressable
                  style={[
                    {
                      //   marginTop: 100,
                      //   marginEnd: 10,
                      marginVertical: 15,
                      alignSelf: "center",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: 10,
                      backgroundColor: "#601d6a",
                      padding: 0,
                      marginLeft: 10,
                      width: 100,
                      height: 40,
                    },
                  ]}
                  onPress={async () => {
                    makePayment();
                  }}
                >
                  <Text style={styles.text}>Pay</Text>
                </Pressable>
              </View>
            </ScrollView>
          ) : null}

          {planType && planType.plan_details.plan_type == "TermChange" ? (
            <ScrollView style={{ height: "auto" }}>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "bold",
                  alignSelf: "center",
                  marginVertical: 10,
                }}
              >
                Term Upgrade
              </Text>
              <View>
                <View style={[styles.mainContainer]}>
                  <View style={styles.leftContainer}>
                    <Text>Meal ({planDetails.meal_type})</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>₹{formatNumber(planDetails.meal)}</Text>
                  </View>
                </View>
              </View>

              <View>
                <View style={[styles.mainContainer]}>
                  <View style={styles.leftContainer}>
                    <Text>Laundry </Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>₹{formatNumber(planDetails.laundry)}</Text>
                  </View>
                </View>
              </View>

              <View style={{ marginBottom: 20 }}>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text style={{ fontWeight: "bold" }}>Total</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text style={{ fontWeight: "bold" }}>
                      ₹{formatNumber(planDetails.to_pay)}
                    </Text>
                  </View>
                </View>
                <Text style={{ marginHorizontal: 20, marginVertical: 10 }}>
                  * All Prices including GST
                </Text>
                <Pressable
                  style={[
                    {
                      //   marginTop: 100,
                      //   marginEnd: 10,
                      marginVertical: 15,
                      alignSelf: "center",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: 10,
                      backgroundColor: "#601d6a",
                      padding: 0,
                      marginLeft: 10,
                      width: 100,
                      height: 40,
                    },
                  ]}
                  onPress={async () => {
                    makePayment();
                  }}
                >
                  <Text style={styles.text}>Pay</Text>
                </Pressable>
              </View>
            </ScrollView>
          ) : null}

          {planType?.plan_details?.monthly == 0 && planType?.plan_details?.plan_type == null ? (
            <ScrollView style={{ height: "auto" }} showsVerticalScrollIndicator={false}>
              <View style={{ marginTop: 20 }}>
                <View style={[styles.mainContainer]}>
                  <View style={styles.leftContainer}>
                    <Text>Student Type</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>
                      {planDetails.student_type === "new"
                        ? "New Student"
                        : "Old Student"}
                    </Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text>Student Name</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>
                      {(planStudent?.SFname?.toString())}
                    </Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text>Plan Id</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>{planDetails.id}</Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text>Room No</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>{planDetails.room_no}</Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text>Bed Type</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>
                      {planDetails.bed_type === "lb"
                        ? "Lower Berth"
                        : "Upper Berth"}
                    </Text>
                  </View>
                </View><View>
                <View style={[styles.mainContainer]}>
                  <View style={styles.leftContainer}>
                    <Text>Parking</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>₹{formatNumber(planDetails.parking)}</Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text>Parking Type</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>
                      ₹{planDetails?.parking_type+' WHEELER'}
                    </Text>
                  </View>
                </View>
              </View>
              </View>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "bold",
                  alignSelf: "center",
                  marginVertical: 10,
                }}
              >
                Monthly
              </Text>
              
              {/* <View>
                <View style={[styles.mainContainer]}>
                  <View style={styles.leftContainer}>
                    <Text>Meal ({planDetails.meal_type})</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>₹{formatNumber(planDetails.meal)}</Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text>Laundry</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>₹{formatNumber(planDetails.laundry)}</Text>
                  </View>
                </View>
              </View> */}
              <View style={{ marginBottom: 20 }}>

              <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text>Transportation Fees</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>
                      ₹{formatNumber(planDetails?.monthly_transportation_fee?.toString())}
                    </Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text>Four wheeler Parking Fee</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>
                      ₹{formatNumber(planDetails?.monthly_four_wheeler_parking_fee?.toString())}
                    </Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text>Two wheeler Parking Fee</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>
                      ₹{formatNumber(planDetails?.monthly_two_wheeler_parking_fee?.toString())}
                    </Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text>Water Bill</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>
                      ₹{formatNumber(planDetails?.monthly_water_bill?.toString())}
                    </Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text>Electricity Bill</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>
                      ₹{formatNumber(planDetails?.monthly_electricity_bill?.toString())}
                    </Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text>Mess Fee</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>
                      ₹{formatNumber(planDetails?.monthly_mess_fee?.toString())}
                    </Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text>Laundry Fee</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>
                      ₹{formatNumber(planDetails?.monthly_laundry_fee?.toString())}
                    </Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text>Room Rent</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>₹{formatNumber(planDetails.monthly_room_rent.toString())}</Text>
                  </View>
                </View>
                <View style={[styles.mainContainer]}>
                  <View style={styles.leftContainer}>
                    <Text>Admission Fee</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>₹{formatNumber(planDetails.monthly_admission_fee.toString())}</Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text>Other Fees</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>₹{formatNumber(planDetails.monthly_other_fees.toString())}</Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text>Other Fees Remark</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text>₹{formatNumber(planDetails.monthly_other_fees_remark.toString())}</Text>
                  </View>
                </View>
                <View style={styles.mainContainer}>
                  <View style={styles.leftContainer}>
                    <Text style={{ fontWeight: "bold" }}>Total</Text>
                  </View>
                  <View style={styles.rightContainer}>
                    <Text style={{ fontWeight: "bold" }}>
                      ₹{formatNumber(planDetails.to_pay)}
                    </Text>
                  </View>
                </View>
                <Text style={{ marginHorizontal: 20, marginVertical: 10 }}>
                  * All Prices including GST
                </Text>
                <Pressable
                  style={[
                    {
                      //   marginTop: 100,
                      //   marginEnd: 10,
                      marginVertical: 15,
                      alignSelf: "center",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: 10,
                      backgroundColor: "#601d6a",
                      padding: 0,
                      marginLeft: 10,
                      width: 100,
                      height: 40,
                    },
                  ]}
                  onPress={async () => {
                    makePayment();
                  }}
                >
                  <Text style={styles.text}>Pay</Text>
                </Pressable>
              </View>
            </ScrollView>
          ) : null}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: (windowHeight * 50) / 50,
    flexDirection: "column",
  },
  field: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "flex-start",
  },
  row: {
    height: 80,
    marginBottom: 5,
    backgroundColor: "#fff",
    width: "100%",
    // paddingVertical: 5,
  },
  button: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15,
    paddingHorizontal: 32,
    borderRadius: 10,
    elevation: 1,
    backgroundColor: "#601d6a",
    margin: 8,
  },

  label: {
    alignContent: "center",
    alignItems: "center",
    alignSelf: "center",
    fontWeight: "bold",
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: 1.5,
    paddingLeft: 5,
    width: "60%",
    paddingBottom: 5,
  },
  text: {
    fontSize: 16,
    lineHeight: 21,
    fontWeight: "bold",
    letterSpacing: 0.25,
    color: "white",
  },
  text1: {
    fontSize: 13,
    // lineHeight: 21,
    // fontWeight: 'bold',
    // letterSpacing: 0.25,
    color: "white",
  },
  mainContainer: {
    width: "90%",
    alignSelf: "center",
    borderColor: "#f7f7f7",
    borderWidth: 1,
    // marginTop: Dimensions.get("window").height / 15,
    // height: 200,
    flexDirection: "row",
  },
  leftContainer: {
    width: "50%",
    // alignSelf: 'center',
    borderColor: "#f7f7f7",
    borderRightWidth: 1,
    borderBottomWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 10,
    // marginTop: Dimensions.get("window").height / 15,
    // height: 200,
  },
  rightContainer: {
    width: "50%",
    // alignSelf: 'center',
    borderColor: "#f7f7f7",
    borderRightWidth: 1,
    borderBottomWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 10,

    // alignItems: 'flex-end'
    // marginTop: Dimensions.get("window").height / 15,
    // height: 200,
  },
  input: {
    height: 40,
    margin: 10,
    borderWidth: 0,
    padding: 10,
    backgroundColor: "#e6e6e6",
    borderRadius: 0,
  },
});
