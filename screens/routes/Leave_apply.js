import { useState } from "react";
import {
  StyleSheet,
  Image,
  SafeAreaView,
  View,
  Dimensions,
  Text,
  Pressable,
  TextInput,
  ScrollView,
  useWindowDimensions,
} from "react-native";
import DateTimePickerModal from "react-native-modal-datetime-picker";
// import { Header } from 'react-native/Libraries/NewAppScreen';
import helpers from "../../mics/helpers";
import Header from "../components/Header";
import Sub_header from "../components/Sub_header";
import { Formik } from "formik";

import * as yup from "yup";
import moment from "moment";

export default function Leave_apply() {
  const [number, onChangeNumber] = useState(null);
  const [isDatePickerVisibleFrom, setFromDatePickerVisibility] =
    useState(false);
  const [isDatePickerVisibleTo, setToDatePickerVisibility] = useState(false);
  const [dateFrom, setDateFrom] = useState("From");
  const [dateTo, setDateTo] = useState("To");
  const fromshowDatePicker = () => {
    setFromDatePickerVisibility(true);
  };

  const fromhideDatePicker = () => {
    setFromDatePickerVisibility(false);
  };

  const fromhandleConfirm = (date, setFieldValue) => {
    console.log(dateFrom != "From");
    var date1, date2, differenceInDays, differenceInTime, month1, month2;
    if (dateFrom != "From") {
      date1 = new Date(date);
      date2 = new Date(dateTo == "To" ? date : dateTo);
      month1 = new Date(date);
      month2 = new Date(dateTo == "To" ? date : dateTo);

      console.log("fbmsdnbfmsbdfms", month1.getMonth(), month2.getMonth());
      console.log("fbmsdnbfmsbdfms 49", date1.getDay(), date2.getDay());
      differenceInTime = date1.getTime() - date2.getTime();

      // Convert time difference to days
      differenceInDays = differenceInTime / (1000 * 3600 * 24);
      if (
        date1.getDate() > date2.getDate() ||
        month1.getMonth() > month2.getMonth()
      ) {
        alert("Leave Start date not greterthen end date");
      } else {
        setDateFrom(date.toString());
        setFieldValue("from_date", date.toString());
        // console.log("A date has been picked: ", date);
      }
    } else {
      date1 = new Date(dateTo);
      date2 = new Date(date);
      month1 = new Date(dateTo);
      month2 = new Date(date);

      console.log("fbmsdnbfmsbdfms", month1.getMonth(), month2.getMonth());
      console.log("fbmsdnbfmsbdfms 68", date1, date2);
      differenceInTime = date1.getTime() - date2.getTime();
      if (
        date2.getDate() > date1.getDate() ||
        month2.getMonth() > month1.getMonth()
      ) {
        alert("Leave Start date not greterthen end date");
      } else {
        // // Convert time difference to days
        // differenceInDays = differenceInTime / (1000 * 3600 * 24);

        setDateFrom(date.toString());
        setFieldValue("from_date", date.toString());
      }
    }
    fromhideDatePicker();
  };

  const toshowDatePicker = () => {
    // console.log("ok");
    setToDatePickerVisibility(true);
  };

  const tohideDatePicker = () => {
    setToDatePickerVisibility(false);
  };

  const tohandleConfirm = (date, setFieldValue) => {
    var date1, date2, differenceInDays, differenceInTime, month1, month2;
    console.log(dateTo);
    if (dateTo != "To") {
      console.log("60");

      date1 = new Date(dateFrom == "From" ? date : dateFrom);
      date2 = new Date(date);
      month1 = new Date(dateFrom == "From" ? date : dateFrom);
      month2 = new Date(date);

      differenceInTime = date1.getTime() - date2.getTime();
      // Convert time difference to days
      differenceInDays = differenceInTime / (1000 * 3600 * 24);
      if (
        date2.getDate() > date1.getDate() &&
        month1.getMonth() > month2.getMonth()
      ) {
        alert("Leave Start date not greterthen end date");
      } else {
        setDateTo(date.toString());
        setFieldValue("from_date", date.toString());
        // console.log("A date has been picked: ", date);
      }
    } else {
      date1 = new Date(dateFrom);
      date2 = new Date(date);
      month1 = new Date(dateFrom);
      month2 = new Date(date);

      differenceInTime = date1.getTime() - date2.getTime();
      if (
        date2.getDate() > date1.getDate() &&
        month1.getMonth() > month2.getMonth()
      ) {
        alert("Leave Start date not greterthen end date");
      } else if(
        month1.getMonth() > month2.getMonth()){
        // }else if(
        //   date1.getDate() > date2.getDate() &&
        //   month2.getMonth() > month1.getMonth()){
          alert("Leave Start date not greterthen end date");

        }else{
        setDateTo(date.toString());
        setFieldValue("to_date", date.toString());
      }
    }
    // console.log("A date has been picked: ", date);
    tohideDatePicker();
  };

  const initialValues = {
    from_date: "",
    to_date: "",
    reason: "",
  };

  let validateLeaveApply = yup.object().shape({
    from_date: yup.string().required("Please enter the from date"),
    to_date: yup.string().required("Please enter the to date"),
    reason: yup.string().required("Please enter the reason"),
  });

  const handleLeaveApply = async (values, actions) => {
    console.log("Formik Values", values);
    console.log("Formik actions", actions);
    console.log(dateFrom);
    let res = await helpers.postMethod("/student/secure/leaves", {
      from: new Date(values.from_date).toISOString(),
      to: new Date(values.to_date).toISOString(),
      reason: values.reason,
    });
    let data = res.data;
    if (data.status == 201) {
      setDateFrom("From");
      setDateTo("To");
      // onChangeNumber(null);
      actions.resetForm();
      alert("Your Leave application has been submitted successfully");
    } else {
      alert(data.message);
    }
  };

  return (
    <View
      style={{
        marginTop: 0,
        height: "100%",
        backgroundColor: "#fff",
      }}
    >
      <Header />
      <Sub_header title="Leaves Form" />
      <ScrollView style={{ height: "auto" }}>
        <View style={{ marginTop: 10, padding: 15 }}>
          <Formik
            validationSchema={validateLeaveApply}
            initialValues={initialValues}
            // enableReinitialize
            onSubmit={handleLeaveApply}
          >
            {({
              handleChange,
              handleBlur,
              handleSubmit,
              values,
              errors,
              isValid,
              touched,
              setFieldValue,
            }) => (
              <>
                {console.log("Formik values before submit", values)}
                {console.log("Formik errors", errors)}
                <View style={styles.field}>
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-around",
                      alignItems: "center",
                    }}
                  >
                    <View>
                      <View
                        style={{
                          flexDirection: "row",
                          // justifyContent: "space-around",
                        }}
                      >
                        {/* <Button title="Show Date Picker" /> */}
                        <DateTimePickerModal
                          isVisible={isDatePickerVisibleFrom}
                          mode="date"
                          name="from_date"
                          minimumDate={new Date()}
                          onConfirm={(day) =>
                            fromhandleConfirm(day, setFieldValue)
                          }
                          onCancel={fromhideDatePicker}
                        />
                        <Pressable
                          onPress={fromshowDatePicker}
                          style={{
                            flexDirection: "row",
                            justifyContent: "center",
                            alignItems: "center",
                          }}
                        >
                          <Image
                            source={require("../../assets/temp_icons/icons24.png")}
                            style={{ width: 30, height: 35 }}
                          />
                          <Text
                            style={{
                              // width: 80,
                              // height: 50,
                              // marginTop: dateFrom === "From" ? 5 : 0,
                              marginLeft: 10,
                            }}
                          >
                            {moment(dateFrom).format("DD/MM/YYYY")}
                          </Text>
                        </Pressable>
                      </View>
                      {errors.from_date && touched.from_date ? (
                        <Text
                          style={{
                            fontSize: 12,
                            color: "red",
                            marginHorizontal: 10,
                            marginTop: -20,
                            marginBottom: 30,
                            // marginVertical: 10,
                            //   fontFamily: "Calibre-Regular",
                          }}
                        >
                          {errors.from_date}
                        </Text>
                      ) : null}
                    </View>

                    <View>
                      <View style={{ flexDirection: "row" }}>
                        <DateTimePickerModal
                          isVisible={isDatePickerVisibleTo}
                          name="to_date"
                          mode="date"
                          minimumDate={new Date()}
                          onConfirm={(day) =>
                            tohandleConfirm(day, setFieldValue)
                          }
                          onCancel={tohideDatePicker}
                        />
                        <Pressable
                          onPress={toshowDatePicker}
                          style={{
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Image
                            source={require("../../assets/temp_icons/icons24.png")}
                            style={{ width: 30, height: 35 }}
                          />
                          <Text
                            style={{
                              // width: 80,
                              // height: 50,
                              // marginTop: dateTo === "To" ? 5 : 0,
                              marginLeft: 10,
                            }}
                          >
                            {moment(dateTo).format("DD/MM/YYYY")}
                          </Text>
                        </Pressable>
                      </View>
                      {errors.to_date && touched.to_date ? (
                        <Text
                          style={{
                            fontSize: 12,
                            color: "red",
                            marginHorizontal: 10,
                            marginTop: -20,
                            marginBottom: 30,
                            // marginVertical: 10,
                            //   fontFamily: "Calibre-Regular",
                          }}
                        >
                          {errors.to_date}
                        </Text>
                      ) : null}
                    </View>
                  </View>
                </View>
                <View style={styles.field}>
                  <View>
                    <Text style={styles.label}>Reason*</Text>
                    <TextInput
                      multiline={true}
                      name="reason"
                      style={[styles.input, { justifyContent: "center" }]}
                      onChangeText={handleChange("reason")}
                      value={values.reason}
                      placeholder=""
                    />
                    {errors.reason && touched.reason ? (
                      <Text
                        style={{
                          fontSize: 14,
                          color: "red",
                          marginHorizontal: 20,
                          marginVertical: 10,
                          //   fontFamily: "Calibre-Regular",
                        }}
                      >
                        {errors.reason}
                      </Text>
                    ) : null}
                    <Pressable
                      style={[styles.button, { justifyContent: "center" }]}
                      onPress={handleSubmit}
                    >
                      <Text style={styles.text}>Submit</Text>
                    </Pressable>
                  </View>
                </View>
              </>
            )}
          </Formik>
        </View>
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    //  flex: 4,
    //  flexDirection: 'column',
  },
  field: {
    marginVertical: 20,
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
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: 0.25,
    paddingLeft: 10,
  },
  text: {
    fontSize: 16,
    lineHeight: 21,
    fontWeight: "bold",
    letterSpacing: 0.25,
    color: "white",
  },
  input: {
    height: 180,
    margin: 10,
    borderWidth: 1,
    padding: 10,
    borderColor: "#ccc",
    textAlignVertical: "top",
  },
});
