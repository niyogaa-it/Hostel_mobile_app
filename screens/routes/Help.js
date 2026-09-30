

import react, { useState } from 'react';
import {
  StyleSheet,
  Image,
  View,
  Dimensions,
  Text,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import Fontisto from 'react-native-vector-icons/Fontisto';
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
import Sub_header from '../components/Sub_header';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useNavigation } from '@react-navigation/native';
export default function Feedback_queries() {
  const [number, onChangeNumber] = react.useState(null);
  const navigation = useNavigation();
  return (
    <SafeAreaView style={styles.container}>
      <Header />
      <Sub_header title="Help Us To Improve" />
      <ScrollView>
  <View style={{ 
    padding: 20
   }}>
  <Text style={{
    fontWeight:"bold"
  }}>How Do I See My Subscription?</Text>
        <Text>1. Go to subscription</Text>
        <Text>2. For monthly click "Monthly" and for term Click " term"</Text>
        <Text></Text>
        <Text style={{
    fontWeight:"bold"
  }}>How Do I Upgrade?</Text>
        <Text>1. Click on upgrade</Text>
        <Text>2. Choose your plan</Text>
        <Text>3. Choose your room</Text>
        <Text>4. Click on " Submit Request"</Text>
        <Text>5. If Admins approve then your plan will get upgraded accordingly.</Text>
  </View>
      </ScrollView>
      {/* <Footer /> */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    height: windowHeight * 50 / 50,
    flexDirection: 'column',
  },
  field: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "flex-start"
  },
  row: {
    height: 45,
    marginBottom: 5,
    backgroundColor: "#fff",
    width: "100%",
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
});
