import moment from "moment";
// import { MaterialIcons } from '@expo/vector-icons';
import react, { useState } from "react";
import React, { useEffect, useContext } from "react";
import {
  StyleSheet,
  Image,
  SafeAreaView,
  View,
  Dimensions,
  Text,
  Pressable,
  ActivityIndicator,
  TextInput,
  ScrollView,
  useWindowDimensions,
  Linking,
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
import getSubscription from "../../query/get_subscriptions";
import { getSubscribeMyPlanDetails } from "../../query/get_subscriptions";
import * as WebBrowser from "expo-web-browser";
import LoadingSrc from "../components/LoadingSrc";
import axios from "axios";
export default function Subscription(props) {
  moment.locale("en");

  const navigation = useNavigation();

  // const navigation = useNavigation();
  const [data, onChangeLeave] = react.useState(null);
  const [planType, setPlanType] = React.useState("Monthly");
  const [expireDate, onChangeExpire] = react.useState("");
  const [loading, setLoading] = useState(false);

  const [planList, setPlanList] = useState([]);
  // var baseURL = "https://api.ranimeyyammaihostel.org";
  var baseURL= "http://hostelapi.indusnettechnologies.com:8105";

  useEffect(() => {
    getData("Monthly");
  }, []);
  function getData(type) {
    setLoading(true);
    setPlanType(type);
    getSubscription(type).then((data) => {
      setLoading(false);
      if (data.status === 200) {
        var res = data.result;
        if (res != undefined) {
          onChangeLeave(res);
          onChangeExpire(data.end_date);
        }
        console.log(data);
        // onChangeLeave(res);
        // onCHangeEvent(true);
      } else {
        setLoading(false);
        console.log("error", data);
        alert(data.message);
      }
    });

    getSubscribeMyPlanDetails().then((data) => {
      console.log("data1===========>", data);

      if (data.data.length == 0) {
        setPlanList(data.data);
      } else {
        setPlanList(data.data[0].plan_details);
      }
    });
  }

  async function payment(details) {
    console.log("OnclickPAy==>", details);
    console.log("Student Data==>", data);
    let token = await helpers.getToken();
    try {
      var obj = {
        amount: details?.to_pay,
        productinfo: details.id,
        firstname: data.SFname,
        phone: data.SmobNo,
        email: data.StudEmail,
        user_id: data.id,
      };
      console.log("Payment Payload==>", JSON.stringify(obj, null, 2));
      var headers = {
        "auth-token": token,
        "Content-Type": "application/json",
      };

      let config = {
        method: "post",
        url: baseURL + "/admin/un/secure/easebuzz",
        headers: headers,
        data: obj,
      };

      axios
        .request(config)
        .then((res) => {
          console.log(JSON.stringify(res.data));
          makePayment(res?.data?.data?.trim());
        })
        .catch((error) => {
          console.log(error);
        });
    } catch (error) {}
  }
  const makePayment = async (pay_token) => {
    // const url = `https://pay.easebuzz.in/pay/${pay_token}`;
    const url = `https://testpay.easebuzz.in/pay/${pay_token}`;

    // const url = `https://connect.ranimeyyammaihostel.org/monthly_payments/${token}/${planDetails.to_pay}/${planDetails.id}`;

    const supported = await Linking.canOpenURL(url);

    if (supported) {
      // Opening the link with some app, if the URL scheme is "http" the web link should be opened
      // by some browser in the mobile
      await Linking.openURL(url);
    } else {
      Alert.alert(`Don't know how to open this URL: ${url}`);
    }
  };
  const detailsView = (planDetails) => {
    console.log("=========", planDetails);
    navigation.navigate("PayDetails", {
      planDetails: planDetails,
    });
  };
  const upperCaseTest = (str) => {
    return str.toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase());
  };
  return data == null || loading ? (
    <LoadingSrc />
  ) : (
    // :
    // data.length == 0 ?
    // (

    // )

    <View
      style={{
        marginTop: 0,
        height: "100%",
        backgroundColor: "#fff",
      }}
    >
      <Header />
      <Sub_header title="Payment Details" />
      <ScrollView style={{ height: "auto" }}>
        {/* <Pressable
          onPress={() => {
            navigation.navigate("SubscribeMyPlan");
          }}
          style={styles.row}
        >
          <View style={styles.field}>
            <View
              style={{
                width: 70,
                height: 70,
                borderRadius: 70,
                justifyContent: "flex-start",
                left: -8,
              }}
            >
              <Image
                style={{ height: "110%", width: "110%" }}
                source={require("../../assets/temp_icons/icons15.png")}
              />
            </View>
            <Text style={styles.label}>Subscribe My Plan</Text>
            <MaterialIcons
              style={{
                alignContent: "center",
                alignItems: "center",
                alignSelf: "center",
              }}
              name="arrow-forward-ios"
              size={35}
              color="#ccc"
            />
          </View>
        </Pressable> */}

        {planList.length == 0 ? (
          <Pressable style={styles.row}>
            <View style={styles.field}>
              <View
                style={{
                  width: 70,
                  height: 70,
                  borderRadius: 70,
                  justifyContent: "flex-start",
                  left: -8,
                }}
              >
                <Image
                  style={{ height: "110%", width: "110%" }}
                  source={require("../../assets/temp_icons/icons15.png")}
                />
              </View>
              <Text style={styles.label}>No Dues</Text>
              <MaterialIcons
                style={{
                  alignContent: "center",
                  alignItems: "center",
                  alignSelf: "center",
                  opacity: 0,
                }}
                name="arrow-forward-ios"
                size={35}
                color="#ccc"
              />
            </View>
          </Pressable>
        ) : (
          <Pressable
            onPress={() => {
              // navigation.navigate("MonthlyPayment");
            }}
            style={styles.row}
          >
            <View style={styles.field}>
              <View
                style={{
                  width: 70,
                  height: 70,
                  borderRadius: 70,
                  justifyContent: "flex-start",
                  left: -8,
                }}
              >
                <Image
                  style={{ height: "110%", width: "110%" }}
                  source={require("../../assets/temp_icons/icons15.png")}
                />
              </View>
              <Text style={styles.label}>All Dues</Text>
              <MaterialIcons
                style={{
                  alignContent: "center",
                  alignItems: "center",
                  alignSelf: "center",
                }}
                name="arrow-forward-ios"
                size={35}
                color="#ccc"
              />
            </View>
          </Pressable>
        )}
        {planList.length > 0
          ? planList.map((item) => {
              console.log("item", item);

              return (
                <View style={styles.cardContainer}>
                  <View style={styles.cardHeader}>
                    <MaterialIcons name="receipt" size={24} color="#5F1E6A" />
                    <Text style={styles.planTypeText}>
                      {upperCaseTest(item.plan_type)}
                    </Text>
                  </View>

                  <View style={styles.amountContainer}>
                    <View style={styles.amountBox}>
                      <Text style={styles.amountLabel}>To Pay</Text>
                      <Text style={styles.toPayAmount}>₹{item.to_pay}</Text>
                    </View>
                    <View style={styles.amountBox}>
                      <Text style={styles.amountLabel}>Total</Text>
                      <Text style={styles.totalAmount}>₹{item.total}</Text>
                    </View>
                  </View>

                  <View style={styles.dateContainer}>
                    <MaterialIcons
                      name="calendar-today"
                      size={14}
                      color="#666"
                    />
                    <Text style={styles.dateText}>
                      Demand Date:{" "}
                      {moment(item?.created_at)
                        .utcOffset("+00:00")
                        .format("DD-MM-YYYY")}
                    </Text>
                  </View>

                  <View style={styles.buttonContainer}>
                    <Pressable
                      style={styles.detailsBtn}
                      onPress={() => detailsView(item)}
                    >
                      <Text style={styles.detailsBtnTxt}>View Details</Text>
                    </Pressable>
                    <Pressable
                      style={styles.payBtn}
                      onPress={() => payment(item)}
                    >
                      <Text style={styles.payBtnTxt}>Pay Now</Text>
                    </Pressable>
                  </View>
                </View>
              );
            })
          : null}
        {/* <Pressable
          onPress={() => {
            navigation.navigate("Explore");
          }}
          style={styles.row}
        >
          <View style={styles.field}>
            <View
              style={{
                width: 70,
                height: 70,
                borderRadius: 70,
                justifyContent: "flex-start",
                left: -8,
              }}
            >
              <Image
                style={{ height: "110%", width: "110%" }}
                source={require("../../assets/temp_icons/icons15.png")}
              />
            </View>
            <Text style={styles.label}>Explore Details</Text>
            <MaterialIcons
              style={{
                alignContent: "center",
                alignItems: "center",
                alignSelf: "center",
              }}
              name="arrow-forward-ios"
              size={35}
              color="#ccc"
            />
          </View>
        </Pressable> */}
        <Pressable
          onPress={() => {
            navigation.navigate("Transaction_History");
          }}
          style={styles.row}
        >
          <View style={styles.field}>
            <View
              style={{
                width: 70,
                height: 70,
                borderRadius: 70,
                justifyContent: "flex-start",
              }}
            >
              <Image
                style={{ height: "100%", width: "100%" }}
                source={require("../../assets/temp_icons/icons16.png")}
              />
            </View>
            <Text style={styles.label}>Transaction History</Text>
            <MaterialIcons
              style={{
                alignContent: "center",
                alignItems: "center",
                alignSelf: "center",
              }}
              name="arrow-forward-ios"
              size={35}
              color="#ccc"
            />
          </View>
        </Pressable>
        {/*    <Pressable
          onPress={() => {
            navigation.navigate("Help");
          }}
          style={styles.row}
        >
          <View style={styles.field}>
            <View
              style={{
                width: 70,
                height: 70,
                borderRadius: 70,
                justifyContent: "flex-start",
              }}
            >
              <Image
                style={{ height: "110%", width: "110%" }}
                source={require("../../assets/temp_icons/icons17.png")}
              />
            </View>
            <Text style={styles.label}>Get Help</Text>
            <MaterialIcons
              style={{
                alignContent: "center",
                alignItems: "center",
                alignSelf: "center",
              }}
              name="arrow-forward-ios"
              size={35}
              color="#ccc"
            />
          </View>
        </Pressable> */}
      </ScrollView>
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
    // height: 80,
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

  subheadingLabel: {
    fontWeight: "bold",
    fontSize: 18,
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
  input: {
    height: 40,
    margin: 10,
    borderWidth: 0,
    padding: 10,
    backgroundColor: "#e6e6e6",
    borderRadius: 0,
  },

  payBtn: {
    height: 45,
    flex: 1,
    backgroundColor: "#5F1E6A",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
    marginLeft: 8,
  },

  payBtnTxt: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },

  cardContainer: {
    backgroundColor: "#fff",
    marginHorizontal: 15,
    marginVertical: 10,
    padding: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 1,
    borderColor: "#f0f0f0",
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },

  planTypeText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginLeft: 10,
  },

  amountContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
    gap: 12,
  },

  amountBox: {
    flex: 1,
    backgroundColor: "#f8f8f8",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },

  amountLabel: {
    fontSize: 12,
    color: "#666",
    marginBottom: 4,
    fontWeight: "500",
  },

  toPayAmount: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#5F1E6A",
  },

  totalAmount: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },

  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    paddingHorizontal: 4,
  },

  dateText: {
    fontSize: 13,
    color: "#666",
    marginLeft: 6,
  },

  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },

  detailsBtn: {
    height: 45,
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: "#5F1E6A",
    marginRight: 8,
  },

  detailsBtnTxt: {
    color: "#5F1E6A",
    fontSize: 16,
    fontWeight: "600",
  },
});
