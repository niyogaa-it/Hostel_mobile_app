import react, { useState } from 'react';
import {
  StyleSheet,
  Image,
  View,
  Text,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import Fontisto from 'react-native-vector-icons/Fontisto';

import Sub_header from '../components/Sub_header';
import Header from '../components/Header';
import Footer from '../components/Footer';
export default function Payment_query() {
  const [ number, onChangeNumber ] = react.useState( null );
  return (
    <SafeAreaView >
      <Header />
      <Sub_header title="Payments" />
      <ScrollView   style={ { marginBottom: "20%", height: "auto" } }>
        <View style={ { marginTop: 5, height: "auto",backgroundColor:"#ccc" } }>

        <View style={ styles.row }>
          <View style={ styles.field }>
            <Text style={ styles.label }>How do I See My Subscription</Text>
            <MaterialIcons name="arrow-forward-ios" size={ 30 } color='#ccc' />
          </View>
        </View>

        <View style={ styles.row }>
          <View style={ styles.field }>
            <Text style={ styles.label }>I am unable to make payment</Text>
            <MaterialIcons name="arrow-forward-ios" size={ 30 } color='#ccc' />
          </View>
        </View>
        
        <View style={ styles.row }>
          <View style={ styles.field }>
            <Text style={ styles.label }>My Payment did not get update</Text>
            <MaterialIcons name="arrow-forward-ios" size={ 30 } color='#ccc' />
          </View>
        </View>

        </View>
      </ScrollView>
      <Footer />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create( {
  container: {
    //  flex: 4,
      flexDirection: 'column',
  },
  field: {
    flexDirection: "row",
    justifyContent:"space-evenly",
     alignItems:"flex-start"
  },
  row:{
    height:45,
    marginBottom:1,
    marginTop:1,
    backgroundColor:"#fff",
    width:"100%",
    paddingVertical: 5,
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    paddingHorizontal: 32,
    borderRadius: 10,
    elevation: 1,
    backgroundColor: '#601d6a',
    margin: 8,
  },
  label: {
    fontSize: 16,
    letterSpacing: 0.20,
    padding: 5,
    width:"70%",
  },
  text: {
    fontSize: 16,
    lineHeight: 21,
    fontWeight: 'bold',
    letterSpacing: 0.25,
    color: 'white',
  },
  input: {
    height: 40,
    margin: 10,
    borderWidth: 0,
    padding: 10,
    backgroundColor: '#e6e6e6',
    borderRadius: 0,
  },
} );
