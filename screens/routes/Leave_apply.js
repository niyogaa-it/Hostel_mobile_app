import { useState } from "react";
import {
  StyleSheet,
  Image,
  View,
  Text,
  Pressable,
  TextInput,
  ScrollView,
} from "react-native";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import helpers from "../../mics/helpers";
import Header from "../components/Header";
import Sub_header from "../components/Sub_header";
import { Formik } from "formik";

import * as yup from "yup";
import moment from "moment";
import { SafeAreaView } from "react-native-safe-area-context";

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
    const selectedFromDate = new Date(date);

    // Validate only if an end date has already been selected
    if (dateTo !== "To") {
      const selectedToDate = new Date(dateTo);

      // From date cannot be after To date
      if (selectedFromDate.getTime() > selectedToDate.getTime()) {
        alert("Leave Start date cannot be greater than End date");
        fromhideDatePicker();
        return;
      }
    }

    setDateFrom(selectedFromDate.toString());
    setFieldValue("from_date", selectedFromDate.toString());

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
    const selectedDate = new Date(date);

    // Validate only if From date is selected
    if (dateFrom !== "From") {
      const fromDate = new Date(dateFrom);

      // End date cannot be before From date
      if (selectedDate.getTime() < fromDate.getTime()) {
        alert("End date cannot be less than Start date");
        tohideDatePicker();
        return;
      }
    }

    setDateTo(selectedDate.toString());
    setFieldValue("to_date", selectedDate.toString());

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
    <SafeAreaView
      style={{
        flex: 1,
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
                          name={"from_date"}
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
                            {dateFrom === "From"
                              ? "Start Date"
                              : moment(dateFrom).format("DD/MM/YYYY")}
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
                            {dateTo === "To"
                              ? "End Date"
                              : moment(dateTo).format("DD/MM/YYYY")}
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
    </SafeAreaView>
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
