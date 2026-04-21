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
import getLeaves from "../../query/get_leaves";
import helpers from "../../mics/helpers";
export default function Student_leave() {
  moment.locale("en");
  // const navigation = useNavigation();
  const [listOfLeaves, onChangeLeave] = react.useState([]);
  const [isEvennt, onCHangeEvent] = react.useState(false);
  useEffect(() => {
    getData();
  }, []);
  function getData() {
    getLeaves().then((data) => {
      if (data.status === 200) {
        var res = data.result;
        if (res != undefined) {
          onChangeLeave(res);
          onCHangeEvent(true);
        }

        // onChangeLeave(res);
        // onCHangeEvent(true);
      } else {
        console.log("error");
        alert(data.message);
      }
    });
  }
  approveLeave = async (id, status) => {
    if (status == 1) {
      try {
        var res = await helpers.postMethod("/student/secure/guardian/approve", {
          id: id,
        });
        var data = res.data;
        if (data.status == 200) {
          getData();
          alert(data.message);
        } else {
          alert(data.message);
        }
      } catch (error) {
        alert(error.message);
      }
    } else {
      return;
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
      <Sub_header title="Leave Application" />
      <ScrollView style={{ height: "auto" }}>
        {listOfLeaves.map((item, key) => (
          <View
            key={key}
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
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <View style={{ flexDirection: "column" }}>
                  <Text
                    style={{
                      fontSize: 16,
                      alignSelf: "flex-start",
                    }}
                  >
                    On Leave:
                  </Text>
                  <View
                    style={{
                      flexDirection: "row",
                    }}
                  >
                    <Text
                      style={{
                        alignSelf: "center",
                        fontSize: 14,
                        fontWeight: "bold",
                        color: "black",
                        marginRight: 5,
                      }}
                    >
                      From:
                    </Text>
                    <Text
                      style={{
                        alignSelf: "center",
                        fontSize: 14,
                        color: "#ccc",
                      }}
                    >
                      {moment(item.from).format("MMM DD, YYYY")}
                    </Text>
                  </View>
                  <View
                    style={{
                      flexDirection: "row",
                    }}
                  >
                    <Text
                      style={{
                        alignSelf: "center",
                        fontSize: 14,
                        fontWeight: "bold",
                        color: "black",
                        marginRight: 5,
                      }}
                    >
                      To:
                    </Text>
                    <Text
                      style={{
                        alignSelf: "center",
                        fontSize: 14,
                        color: "#ccc",
                      }}
                    >
                      {moment(item.to).format("MMM DD, YYYY")}
                    </Text>
                  </View>
                  <Text
                    style={{
                      marginTop: 5,
                      fontSize: 16,
                      alignSelf: "flex-start",
                    }}
                  >
                    Reason:
                  </Text>
                  <Text
                    style={{
                      alignSelf: "flex-start",
                      fontSize: 14,
                      color: "#ccc",
                    }}
                  >
                    {item.reason}
                  </Text>
                </View>

                <Pressable
                  style={[styles.sm_btn, { justifyContent: "center" }]}
                  onPress={() => {
                    approveLeave(item.id, item.status);
                  }}
                >
                  {item.status === 0 ? (
                    <Text style={styles.btn_text}>Rejected</Text>
                  ) : item.status === 1 ? (
                    <Text style={styles.btn_text}>Approve Now</Text>
                  ) : item.status === 3 ? (
                    <Text style={styles.btn_text}>Approved</Text>
                  ) : (
                    <Text style={styles.btn_text}>Pending Warden Approve</Text>
                  )}
                  {/* <Text style={styles.btn_text}>Leave Approved</Text> */}
                </Pressable>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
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
