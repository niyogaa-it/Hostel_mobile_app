import moment from "moment";
import { MaterialIcons } from "@expo/vector-icons";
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
  TextInput,
  ScrollView,
  useWindowDimensions,
} from "react-native";
import Header from "../components/Header";
import Sub_header from "../components/Sub_header";
import getEmergency from "../../query/get_emergency";
import helpers from "../../mics/helpers";
import { useNavigation } from "@react-navigation/native";
import getSubscription from "../../query/get_subscriptions";
export default function Emergency(props) {
  const navigation = useNavigation();

  moment.locale("en");

  // const navigation = useNavigation();
  const [data, setData] = react.useState(null);
  const [expireDate, onChangeExpire] = react.useState("");
  useEffect(() => {
    getData("Monthly");
  }, []);
  function getData(type) {
    getSubscription(type).then((data) => {
      if (data.status === 200) {
        setData(data.result);
      } else {
        console.log("error");
        alert(data.message);
      }
    });
  }
  return data == null ? (
    <></>
  ) : data != "" ? (
    <View
      style={{
        marginTop: 0,
        height: "100%",
        backgroundColor: "#fff",
      }}
    >
      <Header />
      <Sub_header title="Explore Details" />
      <ScrollView style={{ height: "auto" }}>
        <View
          //   key={key}
          style={{
            marginTop: 5,
            backgroundColor: "#fff",
            borderRadius: 10,
            height: "auto",
            padding: 20,
          }}
        >
          <View style={styles.field}>
            <View
              style={{
                borderColor: "#EDEDED", // if you need
                borderWidth: 3,
                overflow: "hidden",
                shadowColor: "grey",
                shadowRadius: 10,
                shadowOpacity: 10,
                // height: 200,
                borderRadius: 10,
                margin: 10,
                padding: 15,
              }}
            >
                  <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginBottom: 5,
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  Term
                  {/* {"\n"+item.issue_category} */}
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  {data.term}
                </Text>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginBottom: 5,
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  Name
                  {/* {"\n"+item.issue_category} */}
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  {data.SFname}
                </Text>
              </View>

              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 5,
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  Phone No
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  {data.SmobNo}
                </Text>
              </View>

              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 5,
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  Email
                  {/* {"\n"+item.issue_category} */}
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  {data.StudEmail}
                </Text>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 5,
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                Building Name
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  {data.building_name}
                </Text>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 5,
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  Room No
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  {data.room_id}
                </Text>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 5,
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  Bed Type
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  {data.bed_type && data.bed_type=="lb"?"Lower Berth":"Upper Berth"}
                </Text>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 5,
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  Room Type
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  {data.room_type}
                </Text>
              </View>
            
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 5,
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  Occupancy
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  {data.occupancy}
                </Text>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 5,
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  Toilet Type
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  {data.toilet_type}
                </Text>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 5,
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  Food Preference
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  {data.food_preference}
                </Text>
              </View>


              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 5,
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  Parking Opted
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  {data.parking}
                </Text>
              </View>
              {data.parking =="Yes"?
              <>
                <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 5,
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  Parking Type
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  {data.parking_type} Wheeler
                </Text>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 5,
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                 Parking Slot
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  {data.parking_id}
                </Text>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 5,
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                 Parking Building
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  {data.parking_name}
                </Text>
              </View>
              </>:null}
            
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 5,
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                 Transportation Opted
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  {data.transportation}
                </Text>
              </View>
            {/*   <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 5,
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  Food Preference
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  {data.food_preference}
                </Text>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 5,
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  Food Preference
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  {data.food_preference}
                </Text>
              </View> */}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  ) : (
    <></>
  );
}
const styles = StyleSheet.create({
  container: {
    //  flex: 4,
    flexDirection: "column",
  },
  field: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  row: {
    paddingHorizontal: 20,
    paddingTop: 10,
    height: 45,
    marginBottom: 1,
    marginTop: 1,
    backgroundColor: "#fff",
    width: "100%",

    paddingVertical: 5,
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
    marginBottom: 2,
    fontSize: 14,
    letterSpacing: 0.2,
    fontWeight: "500",
    //   padding: 5,
    //   width:"70%",
  },
  lsubabel: {
    fontSize: 12,
    letterSpacing: 0.2,
    // fontWeight: '500',
    //   padding: 5,
    //   width:"70%",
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
    borderWidth: 0,
    padding: 10,
    backgroundColor: "#e6e6e6",
    borderRadius: 0,
  },
  container: {
    flex: 4,
    flexDirection: "column",
  },
  field: {},
  button: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 5,
    paddingHorizontal: 20,
    backgroundColor: "#601d6a",
    margin: 10,
  },
  sm_btn: {
    // alignItems: 'center',
    // justifyContent: 'center',
    paddingVertical: 5,
    paddingHorizontal: 15,
    // borderRadius: 10,
    // elevation: 1,
    height: 30,
    backgroundColor: "#601d6a",
    margin: 20,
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
  btn_text: {
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: 0.25,
    color: "white",
  },
});
