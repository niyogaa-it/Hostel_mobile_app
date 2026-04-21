import react, { useState } from 'react';
import {
  StyleSheet,
  Image,
  SafeAreaView,
  View,
  Dimensions,
  Text,
  Pressable,
  TextInput,
  ScrollView
} from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
import Sub_header from '../components/Sub_header';
import Header from '../components/Header';
import Footer from '../components/Footer';
import getMeals from '../../query/get_meal';
import React, { useEffect, useContext } from 'react';
export default function NonVeg() {
  const [breakfast, ChangeName] = react.useState(null);
  const [lunch, ChangeRoom] = react.useState(null);
  const [dinner, ChangeNumber] = react.useState(null);
  const [snacks, ChangeSnacks] = react.useState(null);
 
  useEffect(() => {
    getMeals().then(data => {
      if (data.status === 200) {
        var res = data.result_data[0];
        
        ChangeName(res.eggetarian1_breakfast);
        ChangeRoom(res.eggetarian1_lunch);
        ChangeNumber(res.eggetarian1_dinner);
        ChangeSnacks(res.eggetarian1_snacks);
        // onCHangeEvent(true);
      } else {
        console.log("error");
        alert(data.message);
      }
    });
  }, []);
  return (
    <SafeAreaView style={{
      flex:1
    }}>
      <Header />
      <Sub_header title="Eggetarian Plan 1" />
      <ScrollView style={{ marginBottom: "60%", height: "auto", padding: 10 }}>
        <View style={{ marginTop: 5, height: "auto" }}>
          <View style={styles.field}>
            <Text style={styles.label}>Breakfast</Text>
            <Text
              style={styles.input}
              value={breakfast}
            >{breakfast}</Text>
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Lunch</Text>
            <Text
              style={styles.input}
              value={lunch}
            >{lunch}</Text>
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Dinner</Text>
            <Text
              style={styles.input}
              value={dinner}
            >{dinner}</Text>
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Snacks</Text>
            <Text
              style={styles.input}
              value={dinner}
            >{snacks}</Text>
          </View>
        
        </View>
      </ScrollView>
      <Footer />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    //  flex: 4,
    //  flexDirection: 'column',
  },
  field: {
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 5,
    borderRadius: 10,
    elevation: 1,
    backgroundColor: '#601d6a',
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
    fontWeight: 'bold',
    letterSpacing: 0.25,
    color: 'white',
  },
  input: {
    margin: 10,
    borderWidth: 0,
    padding: 10,
    backgroundColor: '#e6e6e6',
    borderRadius: 0,
    color:'#616060'
  },
  dropdown: {
    height: 40,
    width: 130,
    borderColor: '#601d6a',
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 10,
  },
});
