import moment from "moment";
// import { MaterialIcons } from '@expo/vector-icons';
import react, { useCallback, useState } from "react";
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
import TextFieldNumeric from "../../Components/TextFieldNumeric";
import TextField from "../../Components/TextField";
import Header from "../components/Header";
import Sub_header from "../components/Sub_header";
import getWaterCan from "../../query/get_water_can";
import helpers from "../../mics/helpers";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
import AntDesign from "react-native-vector-icons/AntDesign";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import getSubscription, {
  getSubscribeMyPlanDetails,
  getMonthlyPaymentDetails,
} from "../../query/get_subscriptions";
import * as WebBrowser from "expo-web-browser";
import LoadingSrc from "../components/LoadingSrc";
import style from "react-native-datepicker/style";
import { format, parse } from "date-fns";

export default function PayDetails(props) {
  moment.locale("en");

  const { planDetails } = props.route.params;
  console.log("planDetails==>", planDetails);

  const navigation = useNavigation();

  // const navigation = useNavigation();
  const [data, onChangeLeave] = react.useState(null);
  const [planType, setPlanType] = React.useState({});
  //   const [planDetails, setPlanDetails] = react.useState([]);
  const [paidData, setPaidData] = react.useState([]);

  const [studentData, setStudentData] = react.useState("");

  const [loading, setLoading] = useState(false);

  useEffect(() => {}, []);

  const temporaryViewrender = () => {
    return (
      <View>
        {planDetails.plan_type == "lateral" ? null : (
          <View style={[styles.mainContainer]}>
            <View style={styles.leftContainer}>
              <Text>Month</Text>
            </View>
            <View style={styles.rightContainer}>
              <Text style={{ fontWeight: "bold" }}>
                {/* {planDetails?.monthly !== null ? planDetails?.monthly : ""} */}
                {moment(planDetails?.temporary_start_date)
                  .utcOffset("+00:00")
                  .format("DD-MM-YYYY")}

                {" - "}
                {moment(planDetails?.temporary_end_date)
                  .utcOffset("+00:00")
                  .format("DD-MM-YYYY")}
              </Text>
            </View>
          </View>
        )}

        {/* {planDetails.plan_type == "lateral" ? null : (
          <View style={[styles.mainContainer]}>
            <View style={styles.leftContainer}>
              <Text>Month</Text>
            </View>
            <View style={styles.rightContainer}>
              <Text style={{ fontWeight: "bold" }}>
                {planDetails?.monthly !== null ? planDetails?.monthly : ""}
              </Text>
            </View>
          </View>
        )} */}

        {planDetails.plan_type == "lateral" &&
        planDetails?.lateral_start_date !== null ? (
          <View style={[styles.mainContainer]}>
            <View style={styles.leftContainer}>
              <Text>Lateral Periods</Text>
            </View>
            <View style={styles.rightContainer}>
              <Text style={{ fontWeight: "bold" }}>
                {planDetails?.lateral_start_date}

                {/* {moment(planDetails?.lateral_start_date)
                  .utcOffset("+00:00")
                  .format("DD-MM-YYYY")} */}

                {" - "}

                {planDetails?.lateral_end_date}

                {/* {moment(planDetails?.lateral_end_date)
                  .utcOffset("+00:00")
                  .format("DD-MM-YYYY")} */}
              </Text>
            </View>
          </View>
        ) : null}
        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Admission Fee </Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.addmission_fee !== null
                ? planDetails?.addmission_fee
                : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Admission Kit </Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.admisson_kit !== null
                ? planDetails?.admisson_kit
                : ""}
            </Text>
          </View>
        </View>

        {/* {planDetails.plan_type == "lateral" ? (
          <View style={[styles.mainContainer]}>
            <View style={styles.leftContainer}>
              <Text>No of Months</Text>
            </View>
            <View style={styles.rightContainer}>
              <Text style={{ fontWeight: "bold" }}>
                ₹
                {planDetails?.admisson_kit !== null
                  ? planDetails?.admisson_kit
                  : ""}
              </Text>
            </View>
          </View>
        ) : null} */}

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Cultural Fee</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.cultural_fees !== null
                ? planDetails?.cultural_fees
                : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Caution Deposit </Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.caution_deposit !== null
                ? planDetails?.caution_deposit
                : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Room Rent</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹{planDetails?.room_rent !== null ? planDetails?.room_rent : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Mess Fee</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.monthly_mess_fee !== null
                ? planDetails?.monthly_mess_fee
                : ""}
            </Text>
          </View>
        </View>
        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Laundry Fee </Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.monthly_laundry_fee !== null
                ? planDetails?.monthly_laundry_fee
                : ""}
            </Text>
          </View>
        </View>
        {temporaryElc()}
        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Other Remark </Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              {planDetails?.monthly_other_fees_remark !== null
                ? planDetails?.monthly_other_fees_remark
                : ""}
            </Text>
          </View>
        </View>

        <View style={{ marginBottom: 20 }}>
          <View style={styles.mainContainer}>
            <View style={styles.leftContainer}>
              <Text style={{ fontWeight: "bold" }}>Total</Text>
            </View>
            <View style={styles.rightContainer}>
              <Text style={{ fontWeight: "bold" }}>₹{planDetails.total}</Text>
            </View>
          </View>
          <Text style={{ marginHorizontal: 20, marginVertical: 10 }}>
            * All Prices including GST
          </Text>
        </View>
      </View>
    );
  };

  const postpaidViewrender = () => {
    return (
      <View>
        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Month</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              {planDetails?.monthly !== null ? planDetails?.monthly : ""}
            </Text>
          </View>
        </View>
        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Water Bill</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.monthly_water_bill !== null
                ? parseFloat(planDetails?.monthly_water_bill).toFixed(2)
                : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Electricity Bill (AC) </Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.monthly_electricity_bill !== null
                ? parseFloat(planDetails?.monthly_electricity_bill).toFixed(2)
                : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Other Fees</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.monthly_other_fees !== null
                ? parseFloat(planDetails?.monthly_other_fees).toFixed(2)
                : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Other Remark </Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              {planDetails?.monthly_other_fees_remark !== null
                ? planDetails?.monthly_other_fees_remark
                : ""}
            </Text>
          </View>
        </View>

        <View style={{ marginBottom: 20 }}>
          <View style={styles.mainContainer}>
            <View style={styles.leftContainer}>
              <Text style={{ fontWeight: "bold" }}>Total</Text>
            </View>
            <View style={styles.rightContainer}>
              <Text style={{ fontWeight: "bold" }}>₹{planDetails.total}</Text>
            </View>
          </View>
          <Text style={{ marginHorizontal: 20, marginVertical: 10 }}>
            * All Prices including GST
          </Text>
        </View>
      </View>
    );
  };

  const prepaidViewrender = () => {
    return (
      <View>
        {planDetails.transport_start_date !== null ? (
          <View style={[styles.mainContainer]}>
            <View style={styles.leftContainer}>
              <Text>Transpotation Period</Text>
            </View>
            <View style={styles.rightContainer}>
              <Text style={{ fontWeight: "bold" }}>
                {planDetails?.transport_start_date}
                {" - "}
                {planDetails?.transport_end_date}
                {/* {moment(planDetails?.transport_start_date)
                  .utcOffset("+00:00")
                  .format("DD-MM-YYYY")}
                
                {moment(planDetails?.transport_end_date)
                  .utcOffset("+00:00")
                  .format("DD-MM-YYYY")} */}
              </Text>
            </View>
          </View>
        ) : (
          <View style={[styles.mainContainer]}>
            <View style={styles.leftContainer}>
              <Text>Transpotation Period</Text>
            </View>
            <View style={styles.rightContainer}>
              <Text style={{ fontWeight: "bold" }}>N/A</Text>
            </View>
          </View>
        )}

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Transportation Fee</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.transportation !== null
                ? parseFloat(planDetails?.transportation).toFixed(2)
                : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Parking Period</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              {planDetails?.parking_start_date}
              {" - "}
              {planDetails?.parking_end_date}

              {/* {moment(planDetails?.parking_start_date)
                .utcOffset("+00:00")
                .format("DD-MM-YYYY")}
              {" - "}
              {moment(planDetails?.parking_end_date)
                .utcOffset("+00:00")
                .format("DD-MM-YYYY")} */}
              {/* {new Date(planDetails?.parking_start_date)} */}
              {/* {planDetails?.parking_start_date !== null
                ? format(
                    new Date(planDetails?.parking_start_date),
                    "dd-mm-yyyy H:mma"
                  )
                : ""} */}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Parking Fee ({planDetails.parking_type}) Wheeler </Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.parking !== null
                ? parseFloat(planDetails?.parking).toFixed(2)
                : ""}
            </Text>
          </View>
        </View>

        {/* {planDetails.monthly_two_wheeler_parking_fee == 0 ? (
          <View style={[styles.mainContainer]}>
            <View style={styles.leftContainer}>
              <Text>Parking Fee (4 Wheeler) </Text>
            </View>
            <View style={styles.rightContainer}>
              <Text style={{ fontWeight: "bold" }}>
                ₹
                {planDetails?.monthly_four_wheeler_parking_fee !== null
                  ? planDetails?.monthly_four_wheeler_parking_fee
                  : ""}
              </Text>
            </View>
          </View>
        ) : (
          <View style={[styles.mainContainer]}>
            <View style={styles.leftContainer}>
              <Text>Parking Fee (2 Wheeler) </Text>
            </View>
            <View style={styles.rightContainer}>
              <Text style={{ fontWeight: "bold" }}>
                ₹
                {planDetails?.monthly_two_wheeler_parking_fee !== null
                  ? planDetails?.monthly_two_wheeler_parking_fee
                  : ""}
              </Text>
            </View>
          </View>
        )} */}

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Other Remark </Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              {planDetails?.monthly_other_fees_remark !== null
                ? planDetails?.monthly_other_fees_remark
                : ""}
            </Text>
          </View>
        </View>

        <View style={{ marginBottom: 20 }}>
          <View style={styles.mainContainer}>
            <View style={styles.leftContainer}>
              <Text style={{ fontWeight: "bold" }}>Total</Text>
            </View>
            <View style={styles.rightContainer}>
              <Text style={{ fontWeight: "bold" }}>
                ₹{parseFloat(planDetails.total).toFixed(2)}
              </Text>
            </View>
          </View>
          <Text style={{ marginHorizontal: 20, marginVertical: 10 }}>
            * All Prices including GST
          </Text>
        </View>
      </View>
    );
  };

  const term2Render = () => {
    return (
      <View>
        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Meal Fees</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              {" "}
              ₹
              {planDetails.meal_t2 !== null
                ? parseFloat(planDetails.meal_t2).toFixed(2)
                : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Laundry</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.laundry_t2 !== null
                ? parseFloat(planDetails?.laundry_t2).toFixed(2)
                : ""}
            </Text>
          </View>
        </View>

        <View style={{ marginBottom: 20 }}>
          <View style={styles.mainContainer}>
            <View style={styles.leftContainer}>
              <Text style={{ fontWeight: "bold" }}>Total</Text>
            </View>
            <View style={styles.rightContainer}>
              <Text style={{ fontWeight: "bold" }}>
                ₹{parseFloat(planDetails.total).toFixed(2)}
              </Text>
            </View>
          </View>
          <Text style={{ marginHorizontal: 20, marginVertical: 10 }}>
            * All Prices including GST
          </Text>
        </View>
      </View>
    );
  };

  const oneTimeFeesid2 = () => {
    return (
      <View>
        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Room Rent</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails.room_rent !== null
                ? parseFloat(planDetails.room_rent).toFixed(2)
                : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Cultural Fee</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.cultural_fees !== null
                ? parseFloat(planDetails?.cultural_fees).toFixed(2)
                : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Caution Deposit</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.caution_deposit !== null
                ? parseFloat(planDetails?.caution_deposit).toFixed(2)
                : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Admission Fee</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.addmission_fee !== null
                ? parseFloat(planDetails?.addmission_fee).toFixed(2)
                : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Admission Kit </Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.admisson_kit !== null
                ? parseFloat(planDetails?.admisson_kit).toFixed(2)
                : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text style={{ fontWeight: "bold" }}>Term I</Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Meal Fees</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹{planDetails?.meal_t1 !== null ? planDetails?.meal_t1 : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Laundry</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹{planDetails?.laundry_t1 !== null ? planDetails?.laundry_t1 : ""}
            </Text>
          </View>
        </View>

        <View style={{ marginBottom: 20 }}>
          <View style={styles.mainContainer}>
            <View style={styles.leftContainer}>
              <Text style={{ fontWeight: "bold" }}>Total</Text>
            </View>
            <View style={styles.rightContainer}>
              <Text style={{ fontWeight: "bold" }}>₹{planDetails.total}</Text>
            </View>
          </View>
          <Text style={{ marginHorizontal: 20, marginVertical: 10 }}>
            * All Prices including GST
          </Text>
        </View>
      </View>
    );
  };

  const oneTimeFees = () => {
    return (
      <View>
        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Room Rent</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹{planDetails.room_rent !== null ? planDetails.room_rent : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Cultural Fee</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.cultural_fees !== null
                ? planDetails?.cultural_fees
                : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Caution Deposit</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.caution_deposit !== null
                ? planDetails?.caution_deposit
                : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Admission Fee</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.addmission_fee !== null
                ? planDetails?.addmission_fee
                : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Admission Kit </Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.admisson_kit !== null
                ? planDetails?.admisson_kit
                : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text style={{ fontWeight: "bold" }}>Term II</Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Meal Fees</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹{planDetails?.meal_t2 !== null ? planDetails?.meal_t2 : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Laundry</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹{planDetails?.laundry_t2 !== null ? planDetails?.laundry_t2 : ""}
            </Text>
          </View>
        </View>

        <View style={{ marginBottom: 20 }}>
          <View style={styles.mainContainer}>
            <View style={styles.leftContainer}>
              <Text style={{ fontWeight: "bold" }}>Total</Text>
            </View>
            <View style={styles.rightContainer}>
              <Text style={{ fontWeight: "bold" }}>₹{planDetails.total}</Text>
            </View>
          </View>
          <Text style={{ marginHorizontal: 20, marginVertical: 10 }}>
            * All Prices including GST
          </Text>
        </View>
      </View>
    );
  };

  const oneTimeAll = () => {
    return (
      <View>
        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text style={{ fontWeight: "bold" }}>One Time Payment</Text>
          </View>
        </View>
        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Room Rent</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹{planDetails.room_rent !== null ? planDetails.room_rent : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Cultural Fee</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.cultural_fees !== null
                ? planDetails?.cultural_fees
                : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Caution Deposit</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.caution_deposit !== null
                ? planDetails?.caution_deposit
                : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Admission Fee</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.addmission_fee !== null
                ? planDetails?.addmission_fee
                : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Admission Kit </Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.admisson_kit !== null
                ? planDetails?.admisson_kit
                : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text style={{ fontWeight: "bold" }}>Term I</Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Meal Fees</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹{planDetails?.meal_t1 !== null ? planDetails?.meal_t1 : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Laundry</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹{planDetails?.laundry_t1 !== null ? planDetails?.laundry_t1 : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text style={{ fontWeight: "bold" }}>Term II</Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Meal Fees</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹{planDetails?.meal_t2 !== null ? planDetails?.meal_t2 : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Laundry</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹{planDetails?.laundry_t2 !== null ? planDetails?.laundry_t2 : ""}
            </Text>
          </View>
        </View>

        <View style={{ marginBottom: 20 }}>
          <View style={styles.mainContainer}>
            <View style={styles.leftContainer}>
              <Text style={{ fontWeight: "bold" }}>Total</Text>
            </View>
            <View style={styles.rightContainer}>
              <Text style={{ fontWeight: "bold" }}>₹{planDetails.total}</Text>
            </View>
          </View>
          <Text style={{ marginHorizontal: 20, marginVertical: 10 }}>
            * All Prices including GST
          </Text>
        </View>
      </View>
    );
  };

  const temporaryElc = () => {
    return (
      <View>
        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Transportation</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              {planDetails?.transportation !== null
                ? planDetails?.transportation
                : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Water Bill</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.monthly_water_bill !== null
                ? parseFloat(planDetails?.monthly_water_bill).toFixed(2)
                : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Electricity Bill (AC) </Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.monthly_electricity_bill !== null
                ? parseFloat(planDetails?.monthly_electricity_bill).toFixed(2)
                : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Parking Fee </Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              {planDetails?.parking !== null ? planDetails?.parking : ""}
            </Text>
          </View>
        </View>

        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Other Fee</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              {planDetails?.monthly_other_fees !== null
                ? planDetails?.monthly_other_fees
                : ""}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  const registrationViewRender = () => {
    return (
      <View>
        <View style={[styles.mainContainer]}>
          <View style={styles.leftContainer}>
            <Text>Registration Fee</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={{ fontWeight: "bold" }}>
              ₹
              {planDetails?.total}
            </Text>
          </View>
        </View>

        <View style={{ marginBottom: 20 }}>
          <View style={styles.mainContainer}>
            <View style={styles.leftContainer}>
              <Text style={{ fontWeight: "bold" }}>Total</Text>
            </View>
            <View style={styles.rightContainer}>
              <Text style={{ fontWeight: "bold" }}>₹{planDetails.total}</Text>
            </View>
          </View>
          <Text style={{ marginHorizontal: 20, marginVertical: 10 }}>
            * All Prices including GST
          </Text>
        </View>
      </View>
    );
  };

  const upperCaseTest = (str) => {
    return str.toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase());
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
      <Sub_header title={upperCaseTest(planDetails.plan_type)} />
      {planType &&
      Object.keys(planType).length > 0 &&
      planType.plan_details.length == 0 ? (
        <View>
          <Text style={{ alignSelf: "center", marginVertical: 10 }}>
            No monthly plan found for you
          </Text>
        </View>
      ) : (
        <>
          <ScrollView style={{ height: "auto" }}>
            <View>
              {/* <View style={[styles.mainContainer]}>
                <View style={styles.leftContainer}>
                  <Text>For Month</Text>
                </View>
                <View style={styles.rightContainer}>
                  <Text style={{ fontWeight: "bold" }}>
                    {planDetails.for_month}
                  </Text>
                </View>
              </View> */}
            </View>

            {planDetails.plan_type == "Registration"
              ? registrationViewRender()
              : planDetails.plan_id == "5" && planDetails.plan_type == "temporary"
              ? temporaryViewrender()
              : planDetails.plan_id == "5" && planDetails.plan_type == "lateral"
              ? temporaryViewrender()
              : planDetails.plan_id == "5" &&
                planDetails.plan_type == "postpaid"
              ? postpaidViewrender()
              : planDetails.plan_id == "4"
              ? term2Render()
              : planDetails.plan_id == "3"
              ? oneTimeFees()
              : planDetails.plan_id == "2"
              ? oneTimeFeesid2()
              : planDetails.plan_id == "1"
              ? oneTimeAll()
              : planDetails.plan_id == "5" && planDetails.plan_type == "prepaid"
              ? prepaidViewrender()
              : null}
          </ScrollView>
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
    flexDirection: "row",
  },
  leftContainer: {
    width: "50%",
    borderColor: "#f7f7f7",
    borderRightWidth: 1,
    borderBottomWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  rightContainer: {
    width: "50%",
    borderColor: "#f7f7f7",
    borderRightWidth: 1,
    borderBottomWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },

  rightContainerText: {
    width: "50%",
    borderColor: "#f7f7f7",
    borderRightWidth: 1,
    borderBottomWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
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
