import { MaterialIcons } from "@expo/vector-icons";
import react, { useState } from "react";
import React, { useEffect, useContext } from "react";

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  SafeAreaView,
  StyleSheet,
} from "react-native";
import Header from "../components/Header";
import Sub_header from "../components/Sub_header";
import { useNavigation } from "@react-navigation/native";
import getEvents from "../../query/get_events";
import Moment from "moment";
import LoadingSrc from "../components/LoadingSrc";
import Pressable from "react-native/Libraries/Components/Pressable/Pressable";
function Events() {
  Moment.locale("en");
  const navigation = useNavigation();
  const [listOfEvents, onChangeNumber] = react.useState([]);
  const [loading, setLoading] = useState(false);
  const [isEvennt, onCHangeEvent] = react.useState(false);
  const [tab, setTab] = useState("active");
  useEffect(() => {
    eventsApiCall();
  }, []);

  const eventsApiCall = () => {
    setLoading(true);
    getEvents().then((data) => {
      setLoading(false);
      if (data.status === 200) {
        var res = data.result_data;
        onChangeNumber(res);
        // onCHangeEvent(true);
      } else {
        setLoading(false);
        alert(data.message);
      }
    });
  };

  // const renderItem = ({item}) => {
  //   return (

  //   )
  // }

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
      <Sub_header title="Events" />
      <ScrollView style={{ marginBottom: "0%", height: "auto" }}>
        <View
          style={{
            backgroundColor: "#601d6a",
            flexDirection: "row",
            height: 50,
            justifyContent: "space-around",
          }}
        >
          <View style={tab == "active" ? styles.active_tab : null}>
            <Pressable
              style={[{ justifyContent: "center" }]}
              onPress={() => {
                setTab("active");
              }}
            >
              <Text style={[styles.text]}>Past</Text>
            </Pressable>
          </View>
          <View style={tab == "past" ? styles.active_tab : null}>
            <Pressable
              style={[{ justifyContent: "center" }]}
              onPress={() => {
                setTab("past");
              }}
            >
              <Text style={[styles.text]}>Up Coming</Text>
            </Pressable>
          </View>
        </View>
        <>
        {tab == "active" ? (
          <View>
            {listOfEvents.map((item, key) => {
              return Moment(item.event_start_date) <= Moment.now() ? (
                <View
                  key={key}
                  style={{
                    // opacity: 0.3,
                    padding: 15,
                    flexDirection: "row",
                  }}
                >
                  <View
                    style={{
                      marginTop: 10,
                      borderRadius: 100,
                      width: 50,
                      height: 50,
                      borderWidth: 5,
                      borderColor: "#601d6a",
                      backgroundColor: "#601d6a",
                    }}
                  >
                    <Text
                      style={{
                        alignSelf: "center",
                        padding: 5,
                        fontSize: 11,

                        color: "white",
                        fontWeight: "bold",
                      }}
                    >
                      {new Date(item?.event_start_date).getDate() +
                        " " +
                        monthNames[new Date(item?.event_start_date).getMonth()] +
                        " " +
                        new Date(item?.event_start_date).getFullYear()}
                    </Text>
                  </View>
                  <View
                    style={{
                      paddingRight: 10,
                      padding: 15,
                      marginRight: 30,
                    }}
                  >
                    <Image
                      style={{
                        width: Dimensions.get("window").width / 3,
                        height: Dimensions.get("window").width / 3,
                        justifyContent: "flex-start",
                        // br
                      }}
                      loadingIndicatorSource={{
                        uri: "https://miro.medium.com/max/882/1*8NJgObmgEVhNWVt3poeTaA.gif",
                      }}
                      source={{
                        uri: item?.image_url,
                      }}
                    />
                    <Text
                      style={{
                        fontSize: 20,
                        marginVertical: 5,
                        fontWeight: "bold",
                      }}
                      key={key}
                    >
                      {item?.event_name}
                    </Text>
                    <Text>{item?.des}</Text>
                  </View>
                </View>
              ) : null;
            })}
          </View>
        ) : (
          <View>
            {listOfEvents.map((item, key) => {
              return Moment(item?.event_start_date) >= Moment.now() ? (
                <View
                  key={key}
                  style={{
                    padding: 15,
                    flexDirection: "row",
                  }}
                >
                  <View
                    style={{
                      // marginTop: 10,
                      borderRadius: 100,
                      width: 50,
                      height: 50,
                      borderWidth: 5,
                      borderColor: "#601d6a",
                      backgroundColor: "#601d6a",
                    }}
                  >
                    <Text
                      style={{
                        alignSelf: "center",
                        padding: 5,
                        fontSize: 11,

                        color: "white",
                        fontWeight: "bold",
                      }}
                    >
                      {new Date(item?.event_start_date).getDate() +
                        " " +
                        monthNames[new Date(item?.event_start_date).getMonth()] +
                        " " +
                        new Date(item?.event_start_date).getFullYear()}
                    </Text>
                  </View>
                  <View
                    style={
                      {
                        // width: '90%',
                        // padding: 15,
                        // marginRight: 30,
                        // alignSelf: 'center'
                      }
                    }
                  >
                    <Image
                      style={{
                        width: Dimensions.get("window").width / 3,
                        height: Dimensions.get("window").width / 3,
                        justifyContent: "flex-start",
                        marginLeft: Dimensions.get("window").width / 6.5,
                      }}
                      source={{
                        uri: item?.image_url,
                      }}
                    />
                    <Text
                      style={{
                        fontSize: 20,
                        marginVertical: 5,
                        fontWeight: "bold",
                      }}
                      key={key}
                    >
                      {item?.event_name}
                    </Text>
                    <View style={{ width: "90%" }}>
                      <Text>{item?.des}</Text>
                    </View>
                  </View>
                </View>
              ) : null;
            })}
          </View>
        )}
        </>
      </ScrollView>
    </View>
  );
}

export default Events;

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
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
  active_tab: {
    borderColor: "#fff",
    borderBottomWidth: 5,
    height: 50,
  },
});

//
//
//
//
//
//
//
//
