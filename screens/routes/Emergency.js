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
import LoadingSrc from "../components/LoadingSrc";
export default function Emergency(props) {
  const navigation = useNavigation();

  moment.locale("en");
  // const navigation = useNavigation();
  const [listOfLeaves, onChangeLeave] = react.useState([]);
  const [isEvennt, onCHangeEvent] = react.useState(false);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    getData();
    const willFocusSubscription = props.navigation.addListener("focus", () => {
      getData();
    });

    return willFocusSubscription;
  }, []);
  function getData() {
    setLoading(true);
    getEmergency().then((data) => {
      if (data.status === 200) {
        setLoading(false);
        var res = data.result;
        if (res != undefined) {
          onChangeLeave(res);
          onCHangeEvent(true);
        }

        // onChangeLeave(res);
        // onCHangeEvent(true);
      } else {
        setLoading(false);
        console.log("error");
        alert(data.message);
      }
    });
  }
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
      <Sub_header title="Emergency" />
      <ScrollView style={{ height: "auto" }}>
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
              navigation.navigate("Add_emergency");
            }}
          >
            <Text style={styles.text}>+ Request Now</Text>
          </Pressable>
        </View>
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
                <View style={{ flexDirection: "column", width: "45%" }}>
                  <Text
                    style={{
                      fontSize: 12,
                      alignSelf: "flex-start",
                    }}
                  >
                    #{item.id}
                    {"\n" + item.issue_category}
                  </Text>

                  <Text
                    style={{
                      marginTop: 5,
                      fontSize: 12,
                      alignSelf: "flex-start",
                    }}
                  >
                    Problem:
                  </Text>
                  <Text
                    style={{
                      alignSelf: "flex-start",
                      fontSize: 11,
                      //  color: "#ccc",
                    }}
                  >
                    {item.issue_des}
                  </Text>
                  {item.status != "1" ? (
                    <Text>
                      <Text
                        style={{
                          marginTop: 5,
                          fontSize: 12,
                          alignSelf: "flex-start",
                        }}
                      >
                        Admin Comment:
                      </Text>
                      <Text
                        style={{
                          alignSelf: "flex-start",
                          fontSize: 11,
                          //  color: "#ccc",
                        }}
                      >
                        {" "}
                        {item.comment}
                      </Text>
                    </Text>
                  ) : null}
                </View>

                <Pressable
                  style={[styles.sm_btn, { justifyContent: "center" }]}
                  onPress={async () => {}}
                >
                  {item.status === "1" ? (
                    <Text style={styles.btn_text}>Pending</Text>
                  ) : item.status == "2" ? (
                    <Text style={styles.btn_text}>Addressed</Text>
                  ) : (
                    <Text style={styles.btn_text}>Reject</Text>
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
