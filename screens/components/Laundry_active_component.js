import React, { useEffect, useContext, useState } from "react";
import {
  StyleSheet,
  View,
  Dimensions,
  Text,
  Pressable,
  ScrollView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { getLaundry, getLaundryToken } from "../../query/get_laundry";
import moment from "moment";
import react from "react";
import LaundryCard from "./Laundry_Card";
import LoadingSrc from "../components/LoadingSrc";

export default function Laundry_active_component({ Loading, setLoading }) {
  const navigation = useNavigation();
  moment.locale("en");
  const [listOfLeaves, onChangeLeave] = react.useState([]);
  const [activeToken, setActiveToken] = react.useState("");
  const [disabled, setDisabled] = react.useState(false);
  const [isEvennt, onCHangeEvent] = react.useState(false);
  // const [Loading, setLoading] = useState(Loading);

  useEffect(() => {
    getData();
    const willFocusSubscription = navigation.addListener("focus", () => {
      getData();
    });

    return willFocusSubscription;
  }, []);
  function getData() {
    getLaundry().then((data) => {
      console.log(data)
      if (data.status === 200) {
        var res = data.result;

        if (res != undefined) {
          onChangeLeave(res);
          onCHangeEvent(true);
        }
        // onCHangeEvent(true);
      } else {
        console.log("error");
        alert(data.message);
      }
    });
    getLaundryToken().then((data) => {
      console.log(data)
      if (data.status === 200) {
        let res = data.result;
        let token_expired = data.token_expired;
        console.log('token_expired', token_expired)
        setActiveToken(res);
        setDisabled(token_expired);
        setLoading(false);
      } else {
        console.log("error");
        setLoading(false);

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
          // backgroundColor: "#fff"
        }}
      >
        <ScrollView>
          {console.log("loading>>>", Loading)}
          <View
            style={{
              marginTop: 20,
              marginBottom: 20,
              paddingBottom: 50,
              marginRight: 10,
              flexDirection: "column",
              alignItems: "flex-end",
            }}
          >
            {activeToken && activeToken.length > 0 ? (
              !disabled ? (
                <Text
                  style={{
                    // marginTop: 20,
                    // marginBottom: 20,
                    marginRight: 30,
                    // flexDirection: "column",
                    // alignItems: "center",
                  }}
                >
                  Token Id #{activeToken[0].id} {"\n"}Your laundry token will
                  expire at{" "}
                  {moment(activeToken[0].expired_at)
                    .utcOffset("+00:00")
                    .format("MMMM Do YYYY, h:mm a")}
                </Text>
              ) : (
                <Text
                  style={{
                    flexDirection: "column",
                    alignItems: "flex-start",
                    marginStart:12,
                    marginEnd:12,
                  }}
                >
                  Your laundry token has expired on{" "}
                  {moment(activeToken[0].expired_at)
                    .utcOffset("+00:00")
                    .format("MMMM Do YYYY, h:mm a")}
                </Text>
              )
            ) : (
              <Text
                style={{
                  alignSelf: "center",
                }}
              >
                No laundry token found for you
              </Text>
            )}
            {!disabled && (
              <Pressable
                style={styles.button}
                onPress={() => {
                  navigation.navigate("Add_cloth");
                }}
              >
                <Text style={styles.text}>+ Add Clothes</Text>
              </Pressable>
            )}
          </View>
          {listOfLeaves.map((item, key) => {
            if (item.status == "1") {
              return <LaundryCard item={item} key={key} />;
            } else {
              <></>;
            }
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
    paddingHorizontal: 17,
    borderRadius: 25,
    height: Dimensions.get("window").height / 17,
    elevation: 1,
    backgroundColor: "#601d6a",
    marginTop: 18,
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
