import react, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Image,
  View,
  Dimensions,
  Text,
  TextInput,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Dropdown } from 'react-native-element-dropdown';
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
import Sub_header from '../components/Sub_header';
import Header from '../components/Header';
import Footer from '../components/Footer';
import getStudentDetails from '../../query/get_student_details';
import Icon from 'react-native-vector-icons/FontAwesome';
import * as ImagePicker from 'expo-image-picker';
import helpers from '../../mics/helpers';


const data = [
  { label: 'Voter ID', value: 'voter_id' },
  { label: 'Pan Card', value: 'pan_card' },
  { label: 'Addhar Card', value: 'addhar_card' },
];

export default function Profile() {
  const [image, ChangeImage] = react.useState(null);
  const [name, ChangeName] = react.useState(null);
  const [room_no, ChangeRoom] = react.useState(null);
  const [mobile_no, ChangeNumber] = react.useState(null);
  const [email, ChangeEmail] = react.useState(null);
  const [type, ChangeType] = react.useState(null);
  const [value, setValue] = useState(null);
  const [isFocus, setIsFocus] = useState(false);
  useEffect(() => {
    getData();

  }, []);

  function getData(){
    
  getStudentDetails().then(data => {
    if (data.status === 200) {
      var res = data.details;
      ChangeImage(data.photo[0].StudimagepathBase);
      setValue(data.photo[0].docs_name);
      ChangeName(res.SFname);
      ChangeRoom(res.room_id);
      ChangeNumber(res.SmobNo);
      ChangeEmail(res.StudEmail);
      ChangeType(res.food_preference);
    } else {
      console.log("error");
      alert(data.message);
    }
  });
  }
  const pickImage = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,base64: true
    });

  

    if (result.base64) {
      // console.log('data:image/jpeg;base64,'+result.base64);
      var res = await helpers.postMethod('/student/secure/profile/change', {
        "StudimagepathBase": result.base64
      });
      var data = res.data;
      if (data.status == 200) {
        getData();
        alert(data.message);
      } else {
        alert(data.message);
      }
    }
  };

  const docsImage = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,base64: true
    });

  

    if (result.base64) {
      // console.log('data:image/jpeg;base64,'+result.base64);
      var res = await helpers.postMethod('/student/secure/profile/docs', {
        "docs_name": value,
        "docs_image": result.base64
      });
      var data = res.data;
      if (data.status == 200) {
        getData();
        alert(data.message);
      } else {
        alert(data.message);
      }
    }
  };
  return (
    <SafeAreaView >
      <Header />
      <Sub_header title="Profile" />
      <ScrollView style={{ marginBottom: "45%", height: "auto", padding: 10 }}>
        <View style={{ marginTop: 5, height: "auto" }}>
         
          <View style={styles.field}>
            <Text style={styles.label}>Name</Text>
            <TextInput
              editable={false}
              style={styles.input}
              onChangeText={(v) => { }}
              value={name}
            // placeholder="Rahul Das"
            />
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Room No</Text>
            <TextInput
              style={styles.input}
              editable={false}
              onChangeText={(v) => { }}
              value={room_no}
              // placeholder="104"
              keyboardType="numeric"
            />
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Phone No</Text>
            <TextInput
              style={styles.input}
              editable={false}
              onChangeText={(v) => { }}
              value={mobile_no}
              // placeholder="9XXXXXXXXXX"
              keyboardType="numeric"
            />
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              editable={false}
              onChangeText={(v) => { }}
              value={email}
            // placeholder="abcd@gmail.com"
            />
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Food Preference</Text>
            <TextInput
              style={styles.input}
              editable={false}
              onChangeText={(v) => { }}
              value={type}
            // placeholder="vegetarian"
            />
          </View>
         
        </View>
      </ScrollView>
      {/* <Footer /> */}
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
  button1: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 5,
    borderRadius: 10,
    elevation: 1,
    backgroundColor: '#DDDDDD',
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
  text1: {
    fontSize: 16,
    lineHeight: 21,
    fontWeight: 'bold',
    letterSpacing: 0.25,
    color: '#601d6a',
  },
  input: {
    height: 40,
    margin: 10,
    borderWidth: 0,
    padding: 10,
    backgroundColor: '#e6e6e6',
    borderRadius: 0,
  },
  dropdown: {
    height: 50,
    width: "50%",
    borderColor: '#601d6a',
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 10,
  },
});
