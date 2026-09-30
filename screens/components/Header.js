import {
  StyleSheet,
  Dimensions,
  View,
  Image,
  Text,
  Pressable,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import helpers from "../../mics/helpers";
import moment from "moment";
import getNotifications from "../../query/get_notification";
import react, { useEffect } from "react";
const { width } = Dimensions.get("window");

function Header() {
  const navigation = useNavigation();
  moment.locale("en");
  const [listOfLeaves, onChangeLeave] = react.useState([]);
  const [unseen, onChangeUnSeen] = react.useState(0);
  const [isEvennt, onCHangeEvent] = react.useState(false);
  const [loading, setLoading] = react.useState(false);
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
      } else {
        console.log("error");
        alert(data.message);
      }
    });
  }
  return (
    <View style={styles.container}>
      <View>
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
     
        <Image
          source={require("../../assets/temp_icons/logo.png")}
          style={{ width: 210, height: 90 }}
        />
     
      <Pressable
        onPress={() => {
          navigation.navigate("Notification", {
            list_notification: listOfLeaves,
            unseen: unseen,
          });
        }}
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
                fontSize: 12,
              }}
            >
              {unseen}
            </Text>
          </View>
        ) : null}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
  },
 
});
export default Header;
