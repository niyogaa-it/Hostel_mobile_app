import { MaterialIcons } from "@expo/vector-icons";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  SafeAreaView,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import Header from "../components/Header";
import Sub_header from "../components/Sub_header";
import { StackActions, useNavigation } from "@react-navigation/native";
import helpers from "../../mics/helpers";
import WebView from "react-native-webview";
import { getRules } from "../../query/get_feedback";
import { useEffect, useState } from "react";

function RulesAndRegulations() {
  const navigation = useNavigation();

  const [rules, setRules] = useState(null);

  useEffect(() => {
    getRules().then((data) => {
      console.log(data);
      if (data.status === 200) {
        console.log(data.result);
        setRules(data?.result);
        // onCHangeEvent(true);
      } else {
        console.log("error");
        alert(data.message);
      }
    });
  }, []);
  return (
    <View
      style={{
        marginTop: 0,
        height: "100%",
        backgroundColor: "#fff",
      }}
    >
      <Header />
      <Sub_header title="Rules And Regulations" />
      <View style={{ flex: 1 }}>
        <WebView
          source={{ uri: rules?.['url'] }}
          style={{ flex: 1 }}
          startInLoadingState={true}
          onShouldStartLoadWithRequest={() => {
            return request.url.startsWith(rules?.url);
          }}
          renderLoading={() => (
            <View style={styles.loading}>
              <ActivityIndicator size="large" color="#0000ff" />
            </View>
          )}
        />
      </View>
    </View>
  );
}

export default RulesAndRegulations;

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
