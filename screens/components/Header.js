import {
  StyleSheet,
  Dimensions,
  View,
  Image,
  SafeAreaView,
  Text,
  Pressable,
} from "react-native";
const { width } = Dimensions.get("window");
const height = width * 0.3052;
import Icon from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import helpers from "../../mics/helpers";
import moment from "moment";
import { useEffect } from "react";
import getNotifications from "../../query/get_notification";
import react from "react";
import { useState } from "react/cjs/react.production.min";

function Header() {
  const navigation = useNavigation();
  // const navigation = useNavigation();
  moment.locale("en");
  // const navigation = useNavigation();
  const [listOfLeaves, onChangeLeave] = react.useState([]);
  const [unseen, onChangeUnSeen] = react.useState(0);
  const [isEvennt, onCHangeEvent] = react.useState(false);
  const [loading, setLoading] = react.useState(false);
  // const [number, onChangeNumber] = useState(null);
  useEffect(() => {
    getData();
    const willFocusSubscription = navigation.addListener("focus", () => {
      getData();
    });

    return willFocusSubscription;
  }, []);
  function getData() {
    setLoading(true);
    getNotifications().then((data) => {
      if (data.status === 200) {
        var res = data.result;

        if (res != undefined) {
          onChangeLeave(res);
          onCHangeEvent(true);
          onChangeUnSeen(data.unseen);
        }

        // onChangeLeave(res);
        // onCHangeEvent(true);
      } else {
        console.log("error");
        alert(data.message);
      }
    });
  }
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.box}>
        <Icon
          name="menu"
          size={30}
          color="#601d6a"
          onPress={async () => {
            const type = await helpers.getUserType();
            if (type == "student") {
              navigation.navigate("drawermenu");
            } else {
              navigation.navigate("Drawer_guardian");
            }
          }}
        />
      </View>
      <View style={[styles.box]}>
        <Image
          source={require("../../assets/temp_icons/logo.png")}
          style={{ width: 210, height: 90 }}
        />
      </View>
      <Pressable
        onPress={() => {
          navigation.navigate("Notification", {
            list_notification: listOfLeaves,
            unseen: unseen,
          });
        }}
        style={styles.box}
      >
        <Icon name="notifications" size={30} color="#601d6a" />
        {unseen > 0 ? (
          <View
            style={{
              position: "absolute",
              backgroundColor: "red",
              width: 16,
              height: 16,
              borderRadius: 15 / 2,
              right: -2,
              top: -5,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text
              style={{
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                fontWeight: "bold",
                fontSize: 8,
              }}
            >
              {unseen}
            </Text>
          </View>
        ) : null}
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-evenly",
    maxHeight: 100,
    maxWidth: width,
  },
  box: {
    justifyContent: "center",
    alignSelf: "center",
    marginTop: 12,
  },
});
export default Header;
