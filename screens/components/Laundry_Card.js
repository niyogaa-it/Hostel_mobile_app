import { useState } from "react";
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
import { useNavigation } from "@react-navigation/native";
import getLaundry from "../../query/get_laundry";
import moment from "moment";
import react from "react";

export default function LaundryCard(params) {
  const item = params.item;
  const key = params.key;
  const [isShow, onCHangeShow] = react.useState(false);
  return (
    <View
      key={key}
      style={{
        margin: 15,
        backgroundColor: "#fff",
        borderRadius: 10,
        height: "auto",
        padding: 20,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginTop: 5,
          borderBottomColor: "#CCC",
          borderBottomWidth: 3.2,
          marginBottom: 10,
          paddingBottom: 10,
        }}
      >
        <Text style={styles.heading}>Token No: #{item.laundry_token}</Text>
        <Text style={styles.sub_heading}>
          {new Date(item.created_at).toDateString() +
            " " +
            new Date(item.created_at).toLocaleTimeString()}
        </Text>
      </View>
      <View
        style={{
          flexDirection: "column",
          alignSelf: "flex-start",
          borderBottomColor: "#CCC",
          borderBottomWidth: 5,
          width: "100%",
          marginBottom: 10,
        }}
      >
        <Text Style={styles.text}>Total Items</Text>
        <Text
          style={styles.input}
          // onChangeText={onChangeNumber}
          // value={item.no_cloth}
        >
          {item.no_cloth}
        </Text>
      </View>
      {isShow
        ? JSON.parse(item.cloths_json).map((item, key) => {
            console.log(item.quantity == "0");

            return item.quantity == "0" ? null : (
              <View
                key={key}
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 5,

                  marginBottom: 10,
                }}
              >
                <Text style={styles.heading}>{item.fullName}</Text>
                <Text style={styles.sub_heading}>{item.quantity}</Text>
              </View>
            );
          })
        : null}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {item.status === "1" ? (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <View
              style={{
                borderColor: "#CCC",
                borderWidth: 5,
                borderRadius: 50,
                margin: 10,
              }}
            ></View>
            <Text Style={styles.text}>Pending</Text>
          </View>
        ) : item.status === "2" ? (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <View
              style={{
                borderColor: "#CCC",
                borderWidth: 5,
                borderRadius: 50,
                margin: 10,
              }}
            ></View>
            <Text Style={styles.text}>Accepted</Text>
          </View>
        ) : item.status === "3" ? (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <View
              style={{
                borderColor: "#CCC",
                borderWidth: 5,
                borderRadius: 50,
                margin: 10,
              }}
            ></View>
            <Text Style={styles.text}>Laundry Done</Text>
          </View>
        ) : item.status === "4" ? (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <View
              style={{
                borderColor: "#CCC",
                borderWidth: 5,
                borderRadius: 50,
                margin: 10,
              }}
            ></View>
            <Text Style={styles.text}>Dispatched </Text>
          </View>
        ) : item.status === "5" ? (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <View
              style={{
                borderColor: "#CCC",
                borderWidth: 5,
                borderRadius: 50,
                margin: 10,
              }}
            ></View>
            <Text Style={styles.text}>Delivered </Text>
          </View>
        ) : (
          <Text style={styles.btn_text}>Unknown</Text>
        )}
        <Pressable
          style={styles.sm_btn}
          onPress={() => {
            onCHangeShow(!isShow);
          }}
        >
          <Text style={styles.text}>
            {!isShow ? "More Details" : "Less Details"}
          </Text>
        </Pressable>
      </View>
    </View>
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
    height: Dimensions.get("window").height / 18,
    // width: Dimensions.get("window").width / 4,
    justifyContent: "center",
    alignItems: "center",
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
