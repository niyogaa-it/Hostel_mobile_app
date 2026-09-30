import react, { useState } from "react";
import {
  StyleSheet,
  Image,
  View,
  Dimensions,
  Text,
  Pressable,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { TabView, SceneMap } from "react-native-tab-view";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
import Sub_header from "../components/Sub_header";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Leave_active_component from "../components/Leave_active_component";
import Leave_past_component from "../components/Leave_past_component";
import LoadingSrc from "../components/LoadingSrc";
export default function Leave_application() {
  const layout = useWindowDimensions();
  const [number, onChangeNumber] = useState(null);
  const [index, setIndex] = useState(0);
  const [tab, setTab] = useState("active");
  const [loading, setLoading] = useState(false);
  return loading ? (
    <LoadingSrc />
  ) : (
    <SafeAreaView style={{flex:1}}>
      <Header />
      <Sub_header title="Leave Application" />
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
            <Text style={[styles.text]}>Active</Text>
          </Pressable>
        </View>
        <View style={tab == "past" ? styles.active_tab : null}>
          <Pressable
            style={[{ justifyContent: "center" }]}
            onPress={() => {
              setTab("past");
            }}
          >
            <Text style={[styles.text]}>Past</Text>
          </Pressable>
        </View>
      </View>
  
        {tab == "active" ? (
          <Leave_active_component setLoading={setLoading} />
        ) : (
          <Leave_past_component setLoading={setLoading} />
        )}
   
      <Footer />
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
    alignSelf: "center",
  },
  active_tab: {
    borderColor: "#fff",
    borderBottomWidth: 5,
    height: 30,
  },
});
