import moment from "moment";
// import { MaterialIcons } from '@expo/vector-icons';
import react, { useState, useEffect, useRef } from "react";
import {
  StyleSheet,
  Image,
  View,
  Dimensions,
  Text,
  Pressable,
  ScrollView,
  Alert,
  Modal,
} from "react-native";
import Header from "../components/Header";
import Sub_header from "../components/Sub_header";
import helpers from "../../mics/helpers";
import { useNavigation } from "@react-navigation/native";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import getSubscription, { getSubscribeMyPlanDetails } from "../../query/get_subscriptions";
import LoadingSrc from "../components/LoadingSrc";
import axios from "axios";
import { SafeAreaView } from "react-native-safe-area-context";
import WebView from "react-native-webview";

const paymentSuccessPath = "/RegisterSuccess";
const paymentFailurePath = "/RegisterFailure";

export default function Subscription(props) {
  moment.locale("en");

  const navigation = useNavigation();

  // const navigation = useNavigation();
  const [data, onChangeLeave] = react.useState(null);
  const [planType, setPlanType] = react.useState("Monthly");
  const [expireDate, onChangeExpire] = react.useState("");
  const [loading, setLoading] = useState(false);
  const [paymentInProgress, setPaymentInProgress] = useState(false);
  const [paymentInProgressItemId, setPaymentInProgressItemId] = useState(null);
  const [paymentUrl, setPaymentUrl] = useState(null);
  const paymentInProgressRef = useRef(false);
  const paymentCompletionRef = useRef(null);

  const [planList, setPlanList] = useState([]);
  // const baseURL = "https://api.ranimeyyammaihostel.org";
  const baseURL = "http://hostelapi.indusnettechnologies.com:8105";

  useEffect(() => {
    getData("Monthly");
  }, []);

  useEffect(() => {
    return () => {
      paymentCompletionRef.current?.({ type: "cancel" });
      paymentCompletionRef.current = null;
    };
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
        console.log('dadadad' ,data, loading);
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
    if (paymentInProgressRef.current) {
      return;
    }

    if (!data) {
      Alert.alert("Payment unavailable", "Your student details are still loading. Please try again.");
      return;
    }

    paymentInProgressRef.current = true;
    setPaymentInProgress(true);
    setPaymentInProgressItemId(details.id);

    try {
      const token = await helpers.getToken();
      if (!token) {
        throw new Error("Your session has expired. Please log in again.");
      }

      var obj = {
        amount: details?.to_pay,
        productinfo: details.id,
        firstname: data.SFname,
        phone: data.SmobNo,
        email: data.StudEmail,
        user_id: data.id,
        source: 'mobile',
      };

      const response = await axios.post(
        baseURL + "/admin/un/secure/orangepg/mobile",
        obj,
        {
          headers: {
            "auth-token": token,
            "Content-Type": "application/json",
          },
        }
      );
      const responseData = response?.data;
      const paymentUrl = responseData?.data?.payment_url;

      if (responseData?.status !== 200 || !paymentUrl) {
        throw new Error(responseData?.message || "Unable to create the payment link.");
      }

      await makePayment(paymentUrl);
    } catch (error) {
      const message = error?.response?.data?.message || error?.message;
      Alert.alert("Payment failed", message || "Unable to start payment. Please try again.");
    } finally {
      paymentInProgressRef.current = false;
      setPaymentInProgress(false);
      setPaymentInProgressItemId(null);
    }
  }

  const getPaymentResult = (url) => {
    try {
      const { pathname } = new URL(url);

      if (pathname === paymentSuccessPath) {
        return { type: "success" };
      }

      if (pathname === paymentFailurePath) {
        return { type: "failure" };
      }
    } catch {
      // Ignore malformed URLs and let the WebView continue loading them.
    }

    return null;
  };

  const finishPayment = (url) => {
    const result = getPaymentResult(url);
    if (!result || !paymentCompletionRef.current) {
      return false;
    }

    const complete = paymentCompletionRef.current;
    paymentCompletionRef.current = null;
    setPaymentUrl(null);
    complete(result);
    return true;
  };

  const cancelPayment = () => {
    const complete = paymentCompletionRef.current;
    paymentCompletionRef.current = null;
    setPaymentUrl(null);
    complete?.({ type: "cancel" });
  };

  const makePayment = async (url) => {
    const result = await new Promise((resolve) => {
      paymentCompletionRef.current = resolve;
      setPaymentUrl(url);
    });

    try {
      if (result.type === "cancel") {
        return;
      }

      if (result.type === "success") {
        Alert.alert("Payment successful", "Your payment has been submitted successfully.");
      } else if (result.type === "failure") {
        Alert.alert("Payment failed", "The payment gateway could not complete the payment.");
      }
    } catch {
      Alert.alert("Payment failed", "Unable to open the payment page. Please try again.");
    } finally {
      getData(planType);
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

  return loading ? (
    <LoadingSrc />
  ) : (
    <>
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: "#fff",
        }}
      >
      <Header />
      <Sub_header title="Payment Details" />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1 }}>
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
              <View style={styles.menuIcon}>
                <Image
                  style={{ height: "70%", width: "70%" }}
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
              <View style={styles.menuIcon}>
                <Image
                  style={{ height: "70%", width: "70%" }}
                  source={require("../../assets/temp_icons/icons15.png")}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.label}>All Dues</Text>
              <MaterialIcons
                style={{
                  alignContent: "center",
                  alignItems: "center",
                  alignSelf: "center",
                }}
                name="keyboard-arrow-down"
                size={30}
                color="#ccc"
              />
            </View>
          </Pressable>
        )}

        {planList.length > 0
          ? planList.map((item) => {
              return (
                <View style={styles.cardContainer} key={item?.id}>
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
                      disabled={paymentInProgress}
                      onPress={() => payment(item)}
                      >
                      <Text style={styles.payBtnTxt}>
                        {paymentInProgressItemId === item.id
                          ? "Opening..."
                          : "Pay Now"}
                      </Text>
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
        <Pressable
          onPress={() => {
            navigation.navigate("Transaction_History");
          }}
          style={styles.row}
        >
          <View style={styles.field}>
            <View style={styles.menuIcon}>
              <Image
                style={{ height: "70%", width: "70%" }}
                source={require("../../assets/temp_icons/icons16.png")}
                resizeMode="contain"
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
      </ScrollView>
      </SafeAreaView>
      <Modal
        animationType="slide"
        visible={Boolean(paymentUrl)}
        onRequestClose={cancelPayment}
      >
        <SafeAreaView style={styles.paymentBrowser}>
          <Pressable style={styles.closePaymentBrowser} onPress={cancelPayment}>
            <Text style={styles.closePaymentBrowserText}>Close</Text>
          </Pressable>
          {paymentUrl && (
            <WebView
              source={{ uri: paymentUrl }}
              style={styles.paymentWebView}
              // Block the terminal page: finishing the payment also dismisses this modal.
              onShouldStartLoadWithRequest={(request) => !finishPayment(request.url)}
              onNavigationStateChange={(navigationState) => {
                finishPayment(navigationState.url);
              }}
              onError={() => {
                cancelPayment();
                Alert.alert("Payment failed", "Unable to load the payment page. Please try again.");
              }}
            />
          )}
        </SafeAreaView>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  paymentBrowser: {
    flex: 1,
    backgroundColor: "#fff",
  },
  closePaymentBrowser: {
    alignSelf: "flex-end",
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  closePaymentBrowserText: {
    color: "#5F1E6A",
    fontSize: 16,
    fontWeight: "600",
  },
  paymentWebView: {
    flex: 1,
  },
  container: {
    height: (windowHeight * 50) / 50,
    flexDirection: "column",
  },
  field: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: 'center',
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
  menuIcon: {
                  width: 70,
                  height: 70,
                  borderRadius: 70,
                  alignItems: 'center',
                  justifyContent: 'center'
                }
});
