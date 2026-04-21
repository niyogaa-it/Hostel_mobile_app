import react, { useState } from "react";
import React, { useEffect, useContext } from "react";
import { useNavigation } from "@react-navigation/native";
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
import getLeaves from "../../query/get_leaves";
import moment from "moment";
import LoadingSrc from "./LoadingSrc";

export default function Leave_active_component(props) {
  moment.locale("en");
  // const navigation = useNavigation();
  const [listOfLeaves, onChangeLeave] = react.useState([]);
  const [isEvennt, onCHangeEvent] = react.useState(false);

  useEffect(() => {
    getData();
    const willFocusSubscription = navigation.addListener("focus", () => {
      console.log("focus");
      getData();
    });

    return willFocusSubscription;
  }, []);
  function getData() {
    // props.setLoading(true);
    getLeaves().then((data) => {
      // props.setLoading(false);
      if (data.status === 200) {
        var res = data.result;
        if (res != undefined) {
          onChangeLeave(res);
          onCHangeEvent(true);
        }

        // onChangeLeave(res);
        // onCHangeEvent(true);
      } else {
        // props.setLoading(false);
        console.log("error");
        alert(data.message);
      }
    });
  }
  const navigation = useNavigation();

  return (
    <>
      <View
        style={{
          marginTop: 0,
          height: "82.5%",
          backgroundColor: "#f5f5f5",
        }}
      >
        <ScrollView>
          <View
            style={{
              marginTop: 10,
              // marginBottom: 10,
              marginRight: 25,
              flexDirection: "column",
              alignItems: "flex-end",
            }}
          >
            <Pressable
              style={[styles.button, { justifyContent: "center" }]}
              onPress={() => {
                navigation.navigate("Leave_apply");
              }}
            >
              <Text style={styles.text}>+ Apply</Text>
            </Pressable>
          </View>
          {listOfLeaves.map((item, key) => {
            //  console.log(new Date().valueOf());
            return new Date(item.from).valueOf() >=
              new Date().setHours(0).valueOf() ? (
              <View
                key={key}
                style={{
                  marginTop: 5,
                  backgroundColor: "#fff",
                  borderRadius: 10,
                  height: "auto",
                  width: "90%",
                  alignSelf: "center",
                  padding: 20,
                }}
              >
                {/* <View style={styles.field}> */}
                <View
                  style={{
                    flexDirection: "row",
                    // justifyContent: "space-between",
                    // backgroundColor: "red",
                  }}
                >
                  <View style={{ flexDirection: "column" }}>
                    <Text
                      style={{
                        fontSize: 16,
                        alignSelf: "flex-start",
                        fontWeight: "bold",
                      }}
                    >
                      On Leave:
                    </Text>
                    <View
                      style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                      }}
                    >
                      <View>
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
                              color: "#898989",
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
                              color: "#898989",
                            }}
                          >
                            {moment(item.to).format("MMM DD, YYYY")}
                          </Text>
                        </View>
                      </View>

                      <Pressable
                        style={[styles.sm_btn, { justifyContent: "center" }]}
                        onPress={() => {
                          console.log("here");
                        }}
                      >
                        {item.status === 0 ? (
                          <Text style={styles.btn_text}>Rejected</Text>
                        ) : item.status === 1 ? (
                          <Text style={styles.btn_text}>
                            Pending Parent Approval
                          </Text>
                        ) : item.status === 2 ? (
                          <Text style={styles.btn_text}>
                            Pending Warden Approval
                          </Text>
                        ) : item.status === 3 ? (
                          <Text style={styles.btn_text}>Approved</Text>
                        ) : (
                          <Text style={styles.btn_text}>Unknown</Text>
                        )}
                        {/* <Text style={styles.btn_text}>Leave Approved</Text> */}
                      </Pressable>
                    </View>

                    <Text
                      style={{
                        marginTop: 5,
                        fontSize: 16,
                        alignSelf: "flex-start",
                        fontWeight: "bold",
                      }}
                    >
                      Reason:
                    </Text>
                    <Text
                      style={{
                        alignSelf: "flex-start",
                        fontSize: 14,
                        color: "#898989",
                      }}
                    >
                      {item.reason}
                    </Text>
                  </View>
                </View>
                {/* </View> */}
              </View>
            ) : (
              <View key={key}></View>
            );
          })}
          {/* <View
            style={{
              marginTop: 20,
              marginBottom: 20,
              marginRight: 25,
              flexDirection: "column",
              alignItems: "flex-end",
            }}
          >
            <Pressable
              style={[styles.button, { justifyContent: "center" }]}
              onPress={() => {
                navigation.navigate('Leave_apply');
              }}
            >
              <Text style={styles.text}>+ Apply</Text>
            </Pressable>
          </View> */}
        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 4,
    flexDirection: "column",
  },
  field: {
    // backgroundColor: 'white'
  },
  button: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 7,
    paddingHorizontal: 25,
    backgroundColor: "#601d6a",
    margin: 10,
  },
  sm_btn: {
    // alignItems: 'center',
    // justifyContent: 'center',
    paddingVertical: 5,
    // paddingHorizontal: 15,
    // textAlign: 'center',
    alignItems: "center",
    // borderRadius: 10,
    // elevation: 1,
    // height: 50,
    width: "42%",
    backgroundColor: "#601d6a",
    // margin: 20,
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
