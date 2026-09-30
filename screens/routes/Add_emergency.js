import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Dimensions,
  Text,
  Pressable,
  TextInput,
  ScrollView,
} from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import AntDesign from "react-native-vector-icons/AntDesign";
import helpers from "../../mics/helpers";

import Header from "../components/Header";
import LoadingSrc from "../components/LoadingSrc";
import Sub_header from "../components/Sub_header";
import { SafeAreaView } from "react-native-safe-area-context";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

const data = [
  { label: "Stuck in a lift", value: "Stuck in a lift" },
  { label: "Trapped in the bathroom.", value: "Trapped in the bathroom." },
  { label: "Room door not opening.", value: "Room door not opening." },
  { label: "Electrical spark in room.", value: "Electrical spark in room." },
  { label: "Found banned substances in", value: "Found banned substances in" },
  { label: "Others", value: "Others" },
];

export default function Add_emergency({}) {
  const [value, setValue] = useState(null);
  const [problem, setProblem] = useState(null);
  const [isFocus, setIsFocus] = useState(false);
  const [loading, setLoading] = useState(false);

  return loading ? (
    <LoadingSrc />
  ) : (
    <SafeAreaView
      style={{
       flex:1,
        backgroundColor: "#fff",
      }}
    >
      <Header />
      <Sub_header title="Emergency Form" />
      <ScrollView style={{ height: "auto" }}>
        <View style={{ marginTop: 10, padding: 15 }}>
          <View style={styles.field}>
            <View>
              <Text style={styles.label}>Issue Category*</Text>
              <Dropdown
                style={[styles.dropdown, isFocus && { borderColor: "blue" }]}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                data={data}
                // search
                maxHeight={400}
                labelField="label"
                valueField="value"
                placeholder={!isFocus ? "Select Type" : "..."}
                //searchPlaceholder="Search..."
                value={value}
                onFocus={() => setIsFocus(true)}
                onBlur={() => setIsFocus(false)}
                onChange={(item) => {
                  setValue(item.value);
                  setIsFocus(false);
                }}
                renderLeftIcon={() => (
                  <AntDesign
                    style={styles.icon}
                    color={isFocus ? "#000" : "#601d6a"}
                    name="safety"
                    size={25}
                  />
                )}
              />
              <Text style={styles.label}>Reason*</Text>
              <TextInput
                multiline={true}
                style={[styles.input, { justifyContent: "center" }]}
                onChangeText={setProblem}
                value={problem}
                placeholder=""
              />
              <Pressable
                style={[styles.button, { justifyContent: "center" }]}
                disabled={!value || !problem}
                onPress={async () => {
                  setLoading(true);
                  // console.log(dateFrom);
                  var res = await helpers.postMethod(
                    "/student/secure/emergency",
                    {
                      issue_category: value,
                      issue_des: problem,
                    }
                  );
                  console.log({
                    issue_category: value,
                    issue_des: problem,
                  });
                  var data = res.data;
                  if (data.status == 201) {
                    setLoading(false);
                    setProblem("");
                    setValue("");
                    alert("Successfully Send your request to the admin");
                  } else {
                    setLoading(false);
                    alert(data.message);
                  }
                }}
              >
                <Text style={styles.text}>Submit</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
  // <SafeAreaView style={styles.container}>
  //     <View>
  //         <Image
  //             source={require('../../assets/temp_icons/logo.png')}
  //             style={{ width: 280, height: 80 }}
  //         />
  //         <Text style={styles.heading}>Please Login As:- {value ? value : null}</Text>
  //         <Dropdown
  //             style={[styles.dropdown, isFocus && { borderColor: 'blue' }]}
  //             placeholderStyle={styles.placeholderStyle}
  //             selectedTextStyle={styles.selectedTextStyle}
  //             inputSearchStyle={styles.inputSearchStyle}
  //             iconStyle={styles.iconStyle}
  //             data={data}
  //             // search
  //             maxHeight={400}
  //             labelField="label"
  //             valueField="value"
  //             placeholder={!isFocus ? 'Select Type' : '...'}
  //             //searchPlaceholder="Search..."
  //             value={value}
  //             onFocus={() => setIsFocus(true)}
  //             onBlur={() => setIsFocus(false)}
  //             onChange={item => {
  //                 setValue(item.value);
  //                 setIsFocus(false);
  //             }}
  //             renderLeftIcon={() => (
  //                 <AntDesign
  //                     style={styles.icon}
  //                     color={isFocus ? '#000' : '#601d6a'}
  //                     name="Safety"
  //                     size={25}
  //                 />
  //             )}
  //         />
  //         {value ? <Auth_component type={value} /> : null}
  //     </View>
  // </SafeAreaView>
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    height: windowHeight,
    width: windowWidth,

    alignItems: "center",
    justifyContent: "center",
  },
  heading: {
    flexDirection: "row",
    fontSize: 16,
    lineHeight: 21,
    fontWeight: "bold",
    letterSpacing: 0.25,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 32,
    textTransform: "capitalize",
  },
  button: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15,
    paddingHorizontal: 32,
    borderRadius: 10,
    elevation: 1,
    backgroundColor: "#601d6a",
    margin: 5,
  },
  text: {
    fontSize: 16,
    lineHeight: 21,
    fontWeight: "bold",
    letterSpacing: 0.25,
    color: "white",
  },
  dropdown: {
    marginVertical: 10,
    height: 60,
    borderColor: "#601d6a",
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  icon: {
    marginRight: 5,
  },
  label: {
    position: "absolute",
    backgroundColor: "#000",
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
  },
  placeholderStyle: {
    fontSize: 16,
  },
  selectedTextStyle: {
    fontSize: 17,
  },
  iconStyle: {
    width: 25,
    height: 25,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  field: {},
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
    marginVertical: 10,
    minHeight: 60,
    borderWidth: 0.5,
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderColor: "#601d6a",
    borderRadius: 8,
  },
});
