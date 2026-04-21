// import moment from 'moment';
// import { MaterialIcons } from '@expo/vector-icons';
// import react, { useState } from 'react';
// import React, { useEffect, useContext } from 'react';
// import {
//   StyleSheet,
//   Image,
//   SafeAreaView,
//   View,
//   Dimensions,
//   Text,
//   Pressable,
//   TextInput,
//   ScrollView,
//   useWindowDimensions
// } from 'react-native';
// import Header from '../components/Header';
// import Sub_header from '../components/Sub_header';
// import getEmergency from '../../query/get_emergency';
// import helpers from '../../mics/helpers';
// import { useNavigation } from '@react-navigation/native';
// import getFeedback from '../../query/get_feedback';
// export default function Emergency(props) {

//   const navigation = useNavigation();

//   moment.locale('en');
//   // const navigation = useNavigation();
//   const [listOfLeaves, onChangeLeave] = react.useState([]);
//   const [isEvennt, onCHangeEvent] = react.useState(false);
//   useEffect(() => {
//     getData();
//     const willFocusSubscription = props.navigation.addListener('focus', () => {

//         getData();
//     });

//     return willFocusSubscription;
//   }, []);
// function getData(){
//   getFeedback().then(data => {
//     if (data.status === 200) {
//       var res = data.result;
//       if (res != undefined) {
//         onChangeLeave(res);
//         onCHangeEvent(true);
//       }

//       // onChangeLeave(res);
//       // onCHangeEvent(true);
//     } else {
//       console.log("error");
//       alert(data.message);
//     }
//   });
// }
//   return (
//     <View style={{
//       marginTop: 0,
//       height: "100%",
//       backgroundColor: "#fff"
//     }}>
//       <Header />
//       <Sub_header title="Feedback & Queries" />
//       <ScrollView style={{ height: "auto" }}>
//       <View
//             style={{
//               marginTop: 10,
//               // marginBottom: 10,
//               marginRight: 25,
//               flexDirection: "column",
//               alignItems: "flex-end",
//             }}
//           >
//             <Pressable
//               style={[styles.button, { justifyContent: "center" }]}
//               onPress={() => {
//                 navigation.navigate('Add_Feedback_queries');
//               }}
//             >
//               <Text style={styles.text}>+ Requeste Now</Text>
//             </Pressable>
//           </View>
//         {

//           listOfLeaves.map((item, key) => (
//             <View
//               key={key}
//               style={{
//                 marginTop: 5,
//                 backgroundColor: "#fff",
//                 borderRadius: 10,
//                 height: "auto",
//                 padding: 20,
//               }}
//             >
//               <View style={styles.field}>
//                 <View
//                   style={{ flexDirection: "row", justifyContent: "space-between" }}
//                 >
//                   <View style={{ flexDirection: "column" }}>

//                     <Text
//                       style={{
//                         fontSize: 12,
//                         alignSelf: "flex-start",
//                       }}
//                     >
//                          #{item.id}
//                     </Text>

//                     <Text
//                       style={{
//                         marginTop: 5,
//                         fontSize: 12,
//                         alignSelf: "flex-start",
//                       }}
//                     >
//                       Query:
//                     </Text>
//                     <Text
//                       style={{
//                         alignSelf: "flex-start",
//                         fontSize: 11,
//                         color: "#ccc",
//                       }}
//                     >
//                       {item.issue_des}
//                     </Text>
//                   </View>

//                   <Pressable
//                     style={[styles.sm_btn, { justifyContent: "center" }]}
//                     onPress={async () => {

//                     }}
//                   >
//                     {(item.status === "1") ? (
//                       <Text style={styles.btn_text}>Pending</Text>
//                     ) : (item.status == "2") ? (
//                       <Text style={styles.btn_text}>Resolved</Text>
//                     ) : (
//                       <Text style={styles.btn_text}>Reject</Text>
//                     )}
//                     {/* <Text style={styles.btn_text}>Leave Approved</Text> */}
//                   </Pressable>
//                 </View>
//               </View>
//             </View>
//           ))}
//       </ScrollView>
//     </View>
//   );
// }
// const styles = StyleSheet.create({
//   container: {
//     //  flex: 4,
//     flexDirection: 'column',
//   },
//   field: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center"
//   },
//   row: {
//     paddingHorizontal: 20,
//     paddingTop: 10,
//     height: 45,
//     marginBottom: 1,
//     marginTop: 1,
//     backgroundColor: "#fff",
//     width: "100%",

//     paddingVertical: 5,
//   },
//   button: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: 15,
//     paddingHorizontal: 32,
//     borderRadius: 10,
//     elevation: 1,
//     backgroundColor: '#601d6a',
//     margin: 8,
//   },
//   label: {
//     marginBottom: 2,
//     fontSize: 14,
//     letterSpacing: 0.20,
//     fontWeight: '500',
//     //   padding: 5,
//     //   width:"70%",
//   },
//   lsubabel: {
//     fontSize: 12,
//     letterSpacing: 0.20,
//     // fontWeight: '500',
//     //   padding: 5,
//     //   width:"70%",
//   },
//   text: {
//     fontSize: 16,
//     lineHeight: 21,
//     fontWeight: 'bold',
//     letterSpacing: 0.25,
//     color: 'white',
//   },
//   input: {
//     height: 40,
//     margin: 10,
//     borderWidth: 0,
//     padding: 10,
//     backgroundColor: '#e6e6e6',
//     borderRadius: 0,
//   },
//   container: {
//     flex: 4,
//     flexDirection: 'column',
//   },
//   field: {
//   },
//   button: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: 5,
//     paddingHorizontal: 20,
//     backgroundColor: '#601d6a',
//     margin: 10,
//   },
//   sm_btn: {
//     // alignItems: 'center',
//     // justifyContent: 'center',
//     paddingVertical: 5,
//     paddingHorizontal: 15,
//     // borderRadius: 10,
//     // elevation: 1,
//     height: 30,
//     backgroundColor: '#601d6a',
//     margin: 20,
//   },
//   label: {
//     fontSize: 14,
//     lineHeight: 18,
//     letterSpacing: 0.25,
//     paddingLeft: 10,
//   },
//   text: {
//     fontSize: 16,
//     lineHeight: 21,
//     fontWeight: 'bold',
//     letterSpacing: 0.25,
//     color: 'white',
//   },
//   btn_text: {
//     fontSize: 14,
//     lineHeight: 18,
//     letterSpacing: 0.25,
//     color: 'white',
//   },
// });

import react, { useState } from "react";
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
  TouchableOpacity,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import AntDesign from "react-native-vector-icons/AntDesign";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import Entypo from "react-native-vector-icons/Entypo";
import Fontisto from "react-native-vector-icons/Fontisto";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
import Sub_header from "../components/Sub_header";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useNavigation } from "@react-navigation/native";
export default function Feedback_queries(props) {
  const [number, onChangeNumber] = react.useState(null);
  const navigation = useNavigation();
  return (
    <SafeAreaView style={styles.container}>
      <Header />
      <Sub_header title="Help Us To Improve" />
      <ScrollView>
        <View style={{ marginTop: 5, backgroundColor: "#ccc" }}>
          <View style={styles.row}>
            <TouchableOpacity
              onPress={() => props.navigation.navigate("Profile")}
              style={styles.field}
            >
              <AntDesign name="user" size={35} color="#ccc" />
              <Text style={styles.label}>Account</Text>
              <MaterialIcons name="arrow-forward-ios" size={35} color="#ccc" />
            </TouchableOpacity>
          </View>

          <View style={styles.row}>
            <TouchableOpacity
              onPress={() => props.navigation.navigate("Payment_query")}
              style={styles.field}
            >
              <MaterialIcons name="payment" size={35} color="#ccc" />
              <Text style={styles.label}>Payments</Text>
              <MaterialIcons name="arrow-forward-ios" size={35} color="#ccc" />
            </TouchableOpacity>
          </View>

          <View style={styles.row}>
            <TouchableOpacity
              onPress={() => props.navigation.navigate("Laundry")}
              style={styles.field}
            >
              <MaterialIcons
                name="local-laundry-service"
                size={35}
                color="#ccc"
              />
              <Text style={styles.label}>Laundry</Text>
              <MaterialIcons name="arrow-forward-ios" size={35} color="#ccc" />
            </TouchableOpacity>
          </View>

          <View style={styles.row}>
            <TouchableOpacity
              onPress={() => props.navigation.navigate("drawermenu")}
              style={styles.field}
            >
              <Entypo name="menu" size={35} color="#ccc" />
              <Text style={styles.label}>Menu</Text>
              <MaterialIcons name="arrow-forward-ios" size={35} color="#ccc" />
            </TouchableOpacity>
          </View>

          <View style={styles.row}>
            <View style={styles.field}>
              <Fontisto name="room" size={35} color="#ccc" />
              <Text style={styles.label}>Room Related</Text>
              <MaterialIcons name="arrow-forward-ios" size={35} color="#ccc" />
            </View>
          </View>

          <Pressable
            onPress={() => {
              navigation.navigate("Add_Feedback_queries");
            }}
            style={[styles.row, { height: 80, marginTop: 15 }]}
          >
            <View style={styles.field}>
              <Text style={styles.label}>Help Us To Improve</Text>
              <MaterialIcons name="arrow-forward-ios" size={35} color="#ccc" />
            </View>
          </Pressable>
        </View>
      </ScrollView>
      {/* <Footer /> */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    height: (windowHeight * 50) / 50,
    flexDirection: "column",
  },
  field: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "flex-start",
  },
  row: {
    height: 45,
    marginBottom: 5,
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
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: 1.5,
    paddingLeft: 5,
    width: "60%",
    paddingTop: 5,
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
});
