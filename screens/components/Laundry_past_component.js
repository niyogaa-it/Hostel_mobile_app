import React, { useEffect, useContext } from "react";
import { StyleSheet, View, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { getLaundry } from "../../query/get_laundry";
import moment from "moment";
import react from "react";
import LaundryCard from "./Laundry_Card";

export default function Laundry_past_component() {
  const navigation = useNavigation();
  moment.locale("en");
  const [listOfLeaves, onChangeLeave] = react.useState([]);
  const [isEvennt, onCHangeEvent] = react.useState(false);
  useEffect(() => {
    getData();
    const willFocusSubscription = navigation.addListener("focus", () => {
      getData();
    });
    return willFocusSubscription;
  }, []);
  function getData() {
    getLaundry().then((data) => {
      if (data.status === 200) {
        var res = data.result;
        if (res != undefined) {
          onChangeLeave(res);
          onCHangeEvent(true);
        }
      } else {
        console.log("error");
        alert(data.message);
      }
    });
  }
  return (
    <>
      <View
        style={{
          marginTop: 0,
          height: "82.5%",
        }}
      >
        <ScrollView style={{paddingBottom: 50}}>
          {listOfLeaves.map((item, key) => {
            return <LaundryCard item={item} key={key} />;
          })}
        </ScrollView>
      </View>
    </>
  );
}
const styles = StyleSheet.create({
  container: {
    //  flex: 4,
    //  flexDirection: 'column',
  },
  field: {},
  button: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 10,
    elevation: 1,
    backgroundColor: "#601d6a",
    // margin: 8,
    // width:"50%",
  },
  sm_btn: {
    paddingHorizontal: 10,
    borderRadius: 25,
    backgroundColor: "#601d6a",
    margin: 10,
  },
  label: {
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: 0.25,
    paddingLeft: 10,
  },
  heading: {
    fontSize: 16,
    lineHeight: 18,
    fontWeight: "bold",
    letterSpacing: 0.25,
  },
  sub_heading: {
    fontSize: 14,
    lineHeight: 16,
    fontWeight: "bold",
    letterSpacing: 0.25,
    color: "#ccc",
  },
  text: {
    fontSize: 16,
    lineHeight: 21,
    fontWeight: "bold",
    letterSpacing: 0.25,
    color: "white",
  },
  input: {
    height: 30,
    width: 270,
    margin: 10,
    borderWidth: 0,
    borderBottomWidth: 5,
    borderBottomColor: "#fff",
  },
});
