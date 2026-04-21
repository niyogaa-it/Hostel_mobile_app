import React from "react";
import { TextInput, StyleSheet } from "react-native";

const TextField = ({ onChangeText, value }) => {
  return (
    <TextInput
      editable
      numberOfLines={1}
      maxLength={20}
      onChangeText={(text) => onChangeText(text)}
      value={value}
      style={Styles.inputStyle}
      keyboardType='default'
    />
  );
};

export default TextField;
const Styles = StyleSheet.create({
  inputStyle: {
    color: "black",
    fontWeight: "bold",
    borderWidth: 0.5,
    borderColor: "black",
    flex: 1,
    paddingHorizontal: 5,
  },
});
