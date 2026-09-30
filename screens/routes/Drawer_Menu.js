import { MaterialIcons } from "@expo/vector-icons";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from "react-native";
import Header from "../components/Header";
import Sub_header from "../components/Sub_header";
import { StackActions, useNavigation } from "@react-navigation/native";
import helpers from "../../mics/helpers";
import { SafeAreaView } from "react-native-safe-area-context";

function DrawerMenu() {
  const navigation = useNavigation();

  return (
    <SafeAreaView
      style={{
        backgroundColor: "#fff",
      }}
    >
      <Header />
      <Sub_header title="Menu" />
      <ScrollView style={{ marginBottom: "20%", height: "auto" }}>
        <View style={styles.row}>
          <TouchableOpacity
            style={styles.field}
            onPress={() => navigation.navigate("RulesAndRegulations")}
          >
            <View>
              <Text style={styles.label}>Rules and Regulations</Text>
              {/* <Text style={ styles.lsubabel }>My Payment did not get update</Text> */}
            </View>
            <MaterialIcons name="arrow-forward-ios" size={24} color="#ccc" />
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate("Leave_application");
          }}
        >
          <View style={styles.row}>
            <View style={styles.field}>
              <View>
                <Text style={styles.label}>Leave Application</Text>
                {/* <Text style={ styles.lsubabel }>My Payment did not get update</Text> */}
              </View>
              <MaterialIcons name="arrow-forward-ios" size={24} color="#ccc" />
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate("Laundry");
          }}
        >
          <View style={styles.row}>
            <View style={styles.field}>
              <View>
                <Text style={styles.label}>Laundry</Text>
                {/* <Text style={ styles.lsubabel }>My Payment did not get update</Text> */}
              </View>
              <MaterialIcons name="arrow-forward-ios" size={24} color="#ccc" />
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate("Add_Feedback_queries");
          }}
        >
          <View style={styles.row}>
            <View style={styles.field}>
              <View>
                <Text style={styles.label}>Feedback and Queries</Text>
                {/* <Text style={ styles.lsubabel }>My Payment did not get update</Text> */}
              </View>
              <MaterialIcons name="arrow-forward-ios" size={24} color="#ccc" />
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate("Daily");
          }}
        >
          <View style={styles.row}>
            <View style={styles.field}>
              <View>
                <Text style={styles.label}>Daily Menu</Text>
                {/* <Text style={ styles.lsubabel }>My Payment did not get update</Text> */}
              </View>
              <MaterialIcons name="arrow-forward-ios" size={24} color="#ccc" />
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            // navigation.navigate('Daily_menu')
            navigation.navigate("Events");
          }}
        >
          <View style={styles.row}>
            <View style={styles.field}>
              <View>
                <Text style={styles.label}>Events</Text>
                {/* <Text style={ styles.lsubabel }>My Payment did not get update</Text> */}
              </View>
              <MaterialIcons name="arrow-forward-ios" size={24} color="#ccc" />
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate("Emergency");
          }}
        >
          <View style={styles.row}>
            <View style={styles.field}>
              <View>
                <Text style={styles.label}>Emergency</Text>
                {/* <Text style={ styles.lsubabel }>My Payment did not get update</Text> */}
              </View>
              <MaterialIcons name="arrow-forward-ios" size={24} color="#ccc" />
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate("Water_can");
          }}
        >
          <View style={styles.row}>
            <View style={styles.field}>
              <View>
                <Text style={styles.label}>Water Can</Text>
                {/* <Text style={ styles.lsubabel }>My Payment did not get update</Text> */}
              </View>
              <MaterialIcons name="arrow-forward-ios" size={24} color="#ccc" />
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate("Subscription");
          }}
        >
          <View style={styles.row}>
            <View style={styles.field}>
              <View>
                <Text style={styles.label}>Payment Fees</Text>
                {/* <Text style={ styles.lsubabel }>My Payment did not get update</Text> */}
              </View>
              <MaterialIcons name="arrow-forward-ios" size={24} color="#ccc" />
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate("Profile");
          }}
        >
          <View style={styles.row}>
            <View style={styles.field}>
              <View>
                <Text style={styles.label}>My Profile</Text>
                {/* <Text style={ styles.lsubabel }>My Payment did not get update</Text> */}
              </View>
              <MaterialIcons name="arrow-forward-ios" size={24} color="#ccc" />
            </View>
          </View>
        </TouchableOpacity>
          <TouchableOpacity
            style={[styles.field, styles.row]}
            onPress={() => navigation.navigate("TermsConditions")}
          >
            <View>
              <Text style={styles.label}>Terms & Conditions</Text>
              {/* <Text style={ styles.lsubabel }>My Payment did not get update</Text> */}
            </View>
            <MaterialIcons name="arrow-forward-ios" size={24} color="#ccc" />
          </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            helpers.removeToken();
            navigation.goBack();

            navigation.dispatch(StackActions.replace("Welcome"));
          }}
        >
          <View style={styles.row}>
            <View style={styles.field}>
              <View>
                <Text style={styles.label}>Logout</Text>
                {/* <Text style={ styles.lsubabel }>My Payment did not get update</Text> */}
              </View>
              <MaterialIcons name="arrow-forward-ios" size={24} color="#ccc" />
            </View>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

export default DrawerMenu;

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
});

//
//
//
//
//
//
//
//
