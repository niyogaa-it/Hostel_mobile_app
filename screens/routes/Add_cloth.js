import { useState } from "react";
import {
  StyleSheet,
  View,
  Dimensions,
  Text,
  Pressable,
  TextInput,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
import Sub_header from "../components/Sub_header";
import { Dropdown } from "react-native-element-dropdown";
import Header from "../components/Header";
import Footer from "../components/Footer";
import helpers from "../../mics/helpers";
import LoadingSrc from "../components/LoadingSrc";

// import { useEffect } from "react/cjs/react.production.min";
export default function Add_cloth() {
  const [inputFields, setInputFields] = useState([
    // {
    //   // fullName: '',
    //   fullName: "",
    //   placeholder: "Cloth Name",
    //   type: 'Top wear',
    // },
    // {
    //   fullName: "",
    //   placeholder: "Cloth Name",
    //   type: 'Bottom wear',
    // },
    // {
    //   fullName: "",
    //   placeholder: "Cloth Name",
    //   type: 'Inner wear',
    // },
    // {
    //   fullName: "",
    //   placeholder: "Cloth Name",
    //   type: 'Extra wear',
    // },
  ]);

  const [loading, setLoading] = useState(false);

  const data = [
    {
      // fullName: '',
      label: "Top Wear",
      value: "0",
    },
    {
      label: "Bottom Wear",
      value: "1",
    },
    {
      label: "Inner Wear",
      value: "2",
    },
    {
      label: "Extra Wear",
      value: "3",
    },
  ];

  const [isClothFocus, setIsClothFocus] = useState(false);
  const [clothType, setClothType] = useState("");

  const addInputField = () => {
    setInputFields([
      ...inputFields,
      {
        fullName: "",
        placeholder: "Cloth Name",
      },
    ]);
  };
  const removeInputFields = (index) => {
    const rows = [...inputFields];
    rows.splice(index, 1);
    setInputFields(rows);
  };
  const handleChange = (index, value) => {
    // const { name, value } = evnt.target;
    const list = [...inputFields];
    list[index]["fullName"] = value;
    setInputFields(list);
  };
  const handleChangeQuantity = (index, value) => {
    // const { name, value } = evnt.target;
    const list = [...inputFields];
    list[index]["quantity"] = value;
    setInputFields(list);
  };

  const createField = (value) => {
    setClothType(value);
    if (value == 0) {
      setInputFields([
        ...inputFields,
        {
          fullName: "",
          placeholder: "Top wear Cloth Name",
          value: 0,
        },
      ]);
    } else if (value == 1) {
      setInputFields([
        ...inputFields,
        {
          fullName: "",
          placeholder: "Bottom wear Cloth Name",
          value: 1,
        },
      ]);
    } else if (value == 2) {
      setInputFields([
        ...inputFields,
        {
          fullName: "",
          placeholder: "Inner wear Cloth Name",
          value: 2,
        },
      ]);
    } else {
      setInputFields([
        ...inputFields,
        {
          fullName: "",
          placeholder: "Extra Wear Cloth Name",
          value: 3,
        },
      ]);
    }
  };

  // useEffect(() => {
  //   if(inputFields.length <= 0){
  //     setClothType('')
  //   }
  // }, [clothType])

  return loading ? (
    <LoadingSrc />
  ) : (
    <SafeAreaView style={styles.container}>
      <View>
        <Header />
        <Sub_header title="Add Clothes" />
        <Dropdown
          style={styles.dropdown}
          data={data}
          // search
          maxHeight={500}
          labelField="label"
          valueField="value"
          placeholder={!isClothFocus ? "Select Cloth Type" : "..."}
          //searchPlaceholder="Search..."
          value={clothType}
          onFocus={() => setIsClothFocus(true)}
          onBlur={() => setIsClothFocus(false)}
          onChange={(item) => {
            createField(item.value);
            setIsClothFocus(false);
          }}
        />
        <ScrollView
          style={{
            height: "82%",
          }}
        >
          {inputFields.length !== 0 &&
            inputFields.map((data, index) => {
              const { fullName, placeholder, value } = data;
              return (
                <View key={index} style={styles.row}>
                  <View style={[styles.field]}>
                    <Text style={styles.label}>{placeholder}</Text>
                    <TextInput
                      name="fullName"
                      style={styles.input}
                      onChangeText={(evnt) => handleChange(index, evnt)}
                      value={fullName}
                      placeholder=""
                    />
                    <View flexDirection="row">
                      <Pressable
                        style={[styles.button_sm]}
                        onPress={() => {
                          removeInputFields(index);
                        }}
                      >
                        <Text style={styles.text}>Remove</Text>
                      </Pressable>
                      <Pressable
                        style={[
                          styles.button_sm,
                          {
                            // marginTop: 10,
                            // marginEnd: 10,
                            alignSelf: "flex-start",
                          },
                        ]}
                        onPress={() => {
                          createField(value);
                        }}
                      >
                        <Text style={styles.text}>+ Add</Text>
                      </Pressable>
                    </View>
                  </View>
                  <View style={styles.row}>
                    {/* <View>
                    <Text style={ styles.icon_label }>-</Text>
                  </View> */}
                    <Text>Quantity:</Text>
                    <View>
                      <TextInput
                        style={styles.input_box}
                        onChangeText={(text) =>
                          handleChangeQuantity(index, text)
                        }
                        // value={item.value}
                        placeholder="0"
                        placeholderTextColor="#a0a0a0"
                        keyboardType="numeric"
                        maxLength={2}
                      />
                    </View>
                    {/* <View>
                    <Text style={ styles.icon_label }>+</Text>
                  </View> */}
                  </View>
                </View>
              );
            })}

          <Pressable
            style={[
              {
                marginTop: 100,
                marginEnd: 10,
                marginBottom: 100,
                alignSelf: "center",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 10,
                backgroundColor: "#601d6a",
                padding: 0,
                marginLeft: 10,
                width: 200,
                height: 50,
              },
            ]}
            onPress={async () => {
              setLoading(true);
              var totalCloth = 0;
              for (const iterator of inputFields) {
                console.log(iterator);
                totalCloth += parseInt(iterator.quantity);
              }
              console.log(totalCloth);
              var res = await helpers.postMethod("/student/secure/laundry", {
                no_cloth: totalCloth,
                cloths_json: JSON.stringify(inputFields),
              });
              setLoading(false);

              var data = res.data;
              var dt={
                
                no_cloth: totalCloth,
                cloths_json: JSON.stringify(inputFields),
              }
              console.log(dt);
              if (data.status == 201) {
                alert(data.message);
              } else {
                alert(data.message);
              }
            }}
          >
            <Text style={styles.text}>Submit</Text>
          </Pressable>
        </ScrollView>
        {/* <Footer />  */}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: windowHeight - 100,
    width: windowWidth,
  },
  row: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  field: {
    flex: 1,
    width: windowWidth,
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  button: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 10,
    elevation: 1,
    backgroundColor: "#601d6a",
    //margin: 8,
    width: 150,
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
  button_sm: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    backgroundColor: "#601d6a",
    padding: 0,
    marginLeft: 10,
    width: 80,
    height: 30,
  },
  label: {
    fontSize: 14,
    letterSpacing: 0.25,
    paddingLeft: 10,
    paddingTop: 5,
  },
  icon_label: {
    fontSize: 22,
    //fontWeight:400,
  },
  text: {
    fontSize: 16,
    letterSpacing: 0.25,
    color: "white",
  },
  input: {
    height: 35,
    width: 150,
    margin: 5,
    borderWidth: 0,
    padding: 10,
    borderBottomWidth: 1,
  },
  input_box: {
    height: 50,
    width: 100,
    fontSize: 20,
    alignSelf: "center",
    alignContent: "center",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ccc",
    margin: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    // alignItems: 'center'
  },
});
