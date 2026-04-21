import react, { useState, useEffect } from "react";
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
} from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import getFeedback from "../../query/get_feedback";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
import Sub_header from "../components/Sub_header";
import Header from "../components/Header";
import Footer from "../components/Footer";
import helpers from "../../mics/helpers";
import LoadingSrc from "../components/LoadingSrc";

export default function Feedback_queries(props) {
  const [number, onChangeNumber] = react.useState(null);
  const [problem, setProblem] = useState("");
  const [planValue, setPlan] = useState("");
  const [isPlanFocus, setIsPlan] = useState(false);
  const [listOfLeaves, onChangeLeave] = react.useState([]);
  const [isEvennt, onCHangeEvent] = react.useState(false);

  const [loading, setLoading] = useState(false);
 async function getData() {
    setLoading(false);
  await  getFeedback().then((data) => {
      if (data.status === 200) {
        setLoading(true);
        var res = data.result;
        if (res != undefined) {
          onChangeLeave(res);
          onCHangeEvent(true);
        }

        // onChangeLeave(res);
        // onCHangeEvent(true);
      } else {
        setLoading(false);
        console.log("error");
        alert(data.message);
      }
    });
  }
  useEffect(() => {
    getData();
    const willFocusSubscription = props.navigation.addListener("focus", () => {
      getData();
    });

    return willFocusSubscription;
  }, []);
  const data = [
    { label: "Account", value: "Account" },
    { label: "Payments", value: "Payments" },
    { label: "Laundry", value: "Laundry" },
    { label: "Menu", value: "Menu" },
    { label: "Room Related", value: "Room" },
    { label: "Change of Room", value: "Change of Room" },
    { label: "Cleaning of Room", value: "Cleaning of Room" },
    { label: "Payment of Fees", value: "Payment of Fees" },
    { label: "Water Can Supply", value: "Water Can Supply" },
    { label: "Laundry Service", value: "Laundry Service" },
    { label: "Food Quality", value: "Food Quality" },
    { label: "Food Taste", value: "Food Taste" },
    { label: "Security Lapses", value: "Security Lapses" },
    { label: "Verbal and Physical Abuse", value: "Verbal and Physical Abuse" },
    { label: "Staff’s Behaviour", value: "Staff’s Behaviour" },
    { label: "Parking", value: "Parking" },
    { label: "Health & Hygiene", value: "Health & Hygiene" },
    { label: "Common Area Cleaning", value: "Common Area Cleaning" },
    { label: "Gym", value: "Gym" },
    { label: "Roommates' Behaviour", value: "Roommates' Behaviour" },
    { label: "Dress Code Violation", value: "Dress Code Violation" },
    { label: "Air-conditioner", value: "Air-conditioner" },
    { label: "Bathroom Cleanliness", value: "Bathroom Cleanliness" },
    { label: "Bathroom Fixtures", value: "Bathroom Fixtures" },
    { label: "Others", value: "Others" }
    // { label: 'Both', value: 'Both' },
  ];

  return loading ? (
    <LoadingSrc />
  ) : (
    <SafeAreaView style={styles.container}>
      <Header />
      <Sub_header title="Help Us To Improve" />
      <ScrollView>
        <Text
          style={{
            fontSize: 30,
            fontWeight: "bold",
            marginTop: 20,
            marginLeft: 20,
            marginRight: 20,
            marginBottom: 20,
            alignSelf: "center",
          }}
        >
          Help us to improve
        </Text>
        <Dropdown
          style={styles.dropdown}
          data={data}
          // search
          maxHeight={500}
          labelField="label"
          valueField="value"
          placeholder={!isPlanFocus ? "Select Feedback Option" : "..."}
          //searchPlaceholder="Search..."
          value={planValue}
          onFocus={() => setIsPlan(true)}
          onBlur={() => setIsPlan(false)}
          onChange={(item) => {
            setPlan(item.value);
            setIsPlan(false);
          }}
        />
        <TextInput
          multiline={true}
          style={[styles.input, { justifyContent: "center" }]}
          onChangeText={setProblem}
          value={problem}
          placeholder=""
        />
        <Pressable
          onPress={async () => {
            setLoading(true);
            if (planValue === "") {
              setLoading(false);
              alert("Please select an option for feedback");
            } else if (problem === "") {
              setLoading(false);
              alert("Please enter a feedback");
            } else {
              setLoading(false);
              console.log(problem,planValue)
              var res = await helpers.postMethod("/student/secure/feedback", {
                issue_des: problem,
                help_category: planValue,
              });
              var data = res.data;
              if (data.status == 201) {
                getData();
                setPlan("");
                setProblem("");
                getData();
                alert("Your valuable feedback has been submitted successfully");
              } else {
                setLoading(false);
                alert(data.message);
              }
            }
          }}
          style={{
            marginTop: 20,
            borderRadius: 10,
            marginHorizontal: 20,
            height: 50,
            backgroundColor: "#601d6a",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text
            style={{
              alignItems: "center",
              fontSize: 18,
              fontWeight: "bold",
              color: "white",
            }}
          >
            Submit
          </Text>
        </Pressable>

        {console.log("xxxxxxxxxxxxx?", listOfLeaves)}
        <Text
          style={{
            fontSize: 15,
            fontWeight: "bold",
            marginTop: 20,
            marginLeft: 20,
            marginRight: 20,
            marginBottom: 20,
            alignSelf: "center",
          }}
        >
          Your past feedbacks
        </Text>
        {listOfLeaves.map((item, key) => (
          <View
            key={key}
            style={{
              marginTop: 5,
              backgroundColor: "#fff",
              borderRadius: 10,
              height: "auto",
              padding: 20,
            }}
          >
            <View style={styles.field}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <View style={{ flexDirection: "column", width: "45%" }}>
                  <Text
                    style={{
                      fontSize: 12,
                      alignSelf: "flex-start",
                    }}
                  >
                    #{item.id}
                    {/*    Category: {item.issue_category} */}
                  </Text>

                  <Text
                    style={{
                      marginTop: 5,
                      fontSize: 12,
                      alignSelf: "flex-start",
                    }}
                  >
                    Problem:{" "}
                    <Text
                      style={{
                        alignSelf: "flex-start",
                        fontSize: 11,
                        //  color: "#ccc",
                      }}
                    >
                      {item.issue_des}
                    </Text>
                  </Text>

                  {item.status != "1" ? (
                    <Text>
                      <Text
                        style={{
                          marginTop: 5,
                          fontSize: 12,
                          alignSelf: "flex-start",
                        }}
                      >
                        Admin Comment:
                      </Text>
                      <Text
                        style={{
                          alignSelf: "flex-start",
                          fontSize: 11,
                          //  color: "#ccc",
                        }}
                      >
                        {" "}
                        {item.comment}
                      </Text>
                    </Text>
                  ) : null}
                </View>
                <View style={{ flexDirection: "column", width: "45%" }}>
                  <Pressable
                    style={[styles.sm_btn, { justifyContent: "center" }]}
                    onPress={async () => {}}
                  >
                    {item.status === "1" ? (
                      <Text style={styles.btn_text}>Pending</Text>
                    ) : item.status == "0" ? (
                      <Text style={styles.btn_text}>Addressed</Text>
                    ) : (
                      <Text style={styles.btn_text}>Rejected</Text>
                    )}
                    {/* <Text style={styles.btn_text}>Leave Approved</Text> */}
                  </Pressable>
                </View>
              </View>
            </View>
          </View>
        ))}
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
  dropdown: {
    height: 50,
    width: "95%",
    alignSelf: "center",
    marginVertical: 20,
    borderColor: "#601d6a",
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 10,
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
    margin: 10,
    borderWidth: 1,
    padding: 10,
    borderColor: "#ccc",
  },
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

  container: {
    flex: 4,
    flexDirection: "column",
  },
  field: {},
  button: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 5,
    paddingHorizontal: 20,
    backgroundColor: "#601d6a",
    margin: 10,
  },
  sm_btn: {
    alignItems: "center",
    // justifyContent: 'center',
    paddingVertical: 5,
    paddingHorizontal: 15,
    // borderRadius: 10,
    // elevation: 1,
    height: 30,
    backgroundColor: "#601d6a",
    margin: 20,
    // width: "45%",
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
  btn_text: {
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: 0.25,
    color: "white",
  },
});
