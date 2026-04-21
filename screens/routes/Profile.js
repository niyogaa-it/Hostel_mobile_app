import react, { useEffect, useState } from "react";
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
  ImageBackground,
} from "react-native";

import { Dropdown } from "react-native-element-dropdown";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
import Sub_header from "../components/Sub_header";
import Header from "../components/Header";
import Footer from "../components/Footer";
import getStudentDetails from "../../query/get_student_details";
import Icon from "react-native-vector-icons/FontAwesome";
import * as ImagePicker from "expo-image-picker";
import helpers from "../../mics/helpers";
import { useNavigation } from "@react-navigation/native";
import LoadingSrc from "../components/LoadingSrc";

const data = [
  { label: "Voter ID", value: "voter_id" },
  { label: "Pan Card", value: "pan_card" },
  { label: "Aadhar Card", value: "addhar_card" },
];

export default function Profile() {
  const navigation = useNavigation();
  const [image, ChangeImage] = react.useState(null);
  const [name, ChangeName] = react.useState(null);
  const [room_no, ChangeRoom] = react.useState(null);
  const [mobile_no, ChangeNumber] = react.useState(null);
  const [email, ChangeEmail] = react.useState(null);
  const [type, ChangeType] = react.useState(null);
  const [value, setValue] = useState(null);
  const [isFocus, setIsFocus] = useState(false);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    getData();
  }, []);

  function getData() {
    setLoading(true);
    getStudentDetails().then((data) => {
      if (data.status === 200) {
        setLoading(false);
        var res = data.details;
        console.log(data?.details?.room_id);

        ChangeImage(data.photo[0].StudimagepathBase);
        setValue(data.photo[0].docs_name);
        ChangeName(res.SFname);
        ChangeRoom(res.room_id.toString());
        ChangeNumber(res.SmobNo);
        ChangeEmail(res.StudEmail);
        ChangeType(res.food_preference);
      } else {
        setLoading(false);
        console.log("error");
        alert(data.message);
      }
    });
  }
  const pickImage = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
      base64: true,
    });

    if (result.base64) {
      // console.log('data:image/jpeg;base64,'+result.base64);
      var res = await helpers.postMethod("/student/secure/profile/change", {
        StudimagepathBase: result.base64,
      });
      var data = res.data;
      if (data.status == 200) {
        getData();
        alert(data.message);
      } else {
        alert(data.message);
      }
    }
  };

  const docsImage = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      // aspect: [4, 3],
      quality: 1,
      base64: true,
    });

    if (result.base64) {
      // console.log('data:image/jpeg;base64,'+result.base64);
      var res = await helpers.postMethod("/student/secure/profile/docs", {
        docs_name: value,
        docs_image: result.base64,
      });
      var data = res.data;
      if (data.status == 200) {
        getData();
        alert(data.message);
      } else {
        alert(data.message);
      }
    }
  };
  return loading ? (
    <LoadingSrc />
  ) : (
    <SafeAreaView>
      <Header />
      <Sub_header title="Profile" />
      <ScrollView style={{ marginBottom: "45%", height: "auto", padding: 10 }}>
        <View style={{ marginTop: 5, height: "auto", paddingBottom: 50 }}>
          <Pressable
            onPress={pickImage}
            style={{
              margin: 15,
              height: 100,
              width: 100,
              backgroundColor: "#e6e6e6",
              alignItems: "center",
              alignSelf: "center",
              alignContent: "center",
              borderRadius: 100,
              textAlign: "center",
            }}
          >
            <ImageBackground
              source={{ uri: image }}
              resizeMode={"cover"}
              // imageStyle={}
              borderRadius={100}
              style={{
                alignContent: "center",
                alignSelf: "center",
                alignItems: "center",
                //  borderRadius: 100,
                width: "100%",
                height: "100%",
                flex: 1,
              }}
            >
              <Icon
                style={{
                  marginTop: 20,
                }}
                name="camera"
                size={30}
                color="#939393"
              />
              <Text
                style={{
                  marginTop: 10,
                }}
              >
                {" "}
                Image
              </Text>
            </ImageBackground>
          </Pressable>
          <View style={styles.field}>
            <Text style={styles.label}>Name</Text>
            <TextInput
              editable={false}
              style={styles.input}
              onChangeText={(v) => {}}
              value={name}
              // placeholder="Rahul Das"
            />
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Room No</Text>
            <TextInput
              style={styles.input}
              editable={false}
              onChangeText={(v) => {}}
              value={room_no}
              // placeholder="104"
              keyboardType="numeric"
            />
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Phone No</Text>
            <TextInput
              style={styles.input}
              editable={false}
              onChangeText={(v) => {}}
              value={mobile_no}
              // placeholder="9XXXXXXXXXX"
              keyboardType="numeric"
            />
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              editable={false}
              onChangeText={(v) => {}}
              value={email}
              // placeholder="abcd@gmail.com"
            />
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Food Preference</Text>
            <TextInput
              style={styles.input}
              editable={false}
              onChangeText={(v) => {}}
              value={type}
              // placeholder="vegetarian"
            />
          </View>
          <View style={styles.field}>
            <View style={{ flexDirection: "row", alignSelf: "center" }}>
              {/* <Text style={styles.label}>Select Document</Text> */}
              <Dropdown
                style={[styles.dropdown, isFocus && { borderColor: "blue" }]}
                data={data}
                // search
                maxHeight={500}
                labelField="label"
                valueField="value"
                placeholder={!isFocus ? "Select Doc" : "..."}
                //searchPlaceholder="Search..."
                value={value}
                onFocus={() => setIsFocus(true)}
                onBlur={() => setIsFocus(false)}
                onChange={(item) => {
                  setValue(item.value);
                  setIsFocus(false);
                }}
              />
              <Pressable
                style={[styles.button1, { justifyContent: "center" }]}
                onPress={docsImage}
              >
                <Text
                  style={[
                    styles.text1,
                    {
                      fontSize: 15,
                      padding: 5,
                    },
                  ]}
                >
                  Upload Document
                </Text>
              </Pressable>
            </View>
            <Pressable
              style={[
                styles.button,
                {
                  justifyContent: "center",
                  marginRight: 20,
                  marginTop: 10,
                },
              ]}
              onPress={() => {
                navigation.goBack();
              }}
            >
              <Text style={styles.text}>Update</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
      {/* <Footer /> */}
    </SafeAreaView>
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
    paddingVertical: 10,
    paddingHorizontal: 5,
    borderRadius: 10,
    elevation: 1,
    backgroundColor: "#601d6a",
    marginLeft: 25,
  },
  button1: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 5,
    borderRadius: 10,
    elevation: 1,
    backgroundColor: "#DDDDDD",
    marginLeft: 25,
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
  text1: {
    fontSize: 16,
    lineHeight: 21,
    fontWeight: "bold",
    letterSpacing: 0.25,
    color: "#601d6a",
  },
  input: {
    height: 40,
    margin: 10,
    borderWidth: 0,
    padding: 10,
    backgroundColor: "#e6e6e6",
    borderRadius: 0,
    color: "#616060",
  },
  dropdown: {
    height: 50,
    width: "50%",
    borderColor: "#601d6a",
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 10,
  },
});
