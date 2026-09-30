import { MaterialIcons } from '@expo/vector-icons';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import Header from '../components/Header';
import Sub_header from '../components/Sub_header';
import { StackActions, useNavigation } from '@react-navigation/native';
import helpers from '../../mics/helpers';
import { SafeAreaView } from 'react-native-safe-area-context';


function Drawer_guardian() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={{
     flex:1,
      backgroundColor: "#fff"
    }}>
      <Header />
      <Sub_header title="Menu" />
      <ScrollView style={{ marginBottom: "20%", height: "auto" }}>
        <TouchableOpacity onPress={() => {
              navigation.navigate('Transaction_History');

        }}>
          <View style={styles.row} >
            <View style={styles.field}>
              <View>
                <Text style={styles.label}>Payment Records</Text>
                {/* <Text style={ styles.lsubabel }>My Payment did not get update</Text> */}
              </View>
              <MaterialIcons name="arrow-forward-ios" size={24} color='#ccc' />
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => {

        }}>
          <View style={styles.row} >
            <View style={styles.field}>
              <View>
                <Text style={styles.label}>Attendance records</Text>
                {/* <Text style={ styles.lsubabel }>My Payment did not get update</Text> */}
              </View>
              <MaterialIcons name="arrow-forward-ios" size={24} color='#ccc' />
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => {
          navigation.navigate('Student_leave');
        }}>
          <View style={styles.row} >
            <View style={styles.field}>
              <View>
                <Text style={styles.label}>Leave application</Text>
                {/* <Text style={ styles.lsubabel }>My Payment did not get update</Text> */}
              </View>
              <MaterialIcons name="arrow-forward-ios" size={24} color='#ccc' />
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => {
          navigation.navigate('Guardian_profile')
        }}>
          <View style={styles.row} >
            <View style={styles.field}>
              <View>
                <Text style={styles.label}>My profile</Text>
                {/* <Text style={ styles.lsubabel }>My Payment did not get update</Text> */}
              </View>
              <MaterialIcons name="arrow-forward-ios" size={24} color='#ccc' />
            </View>
          </View>
        </TouchableOpacity>
      
        <TouchableOpacity onPress={() => {
          helpers.removeToken();
          navigation.goBack();

          navigation.dispatch(
            StackActions.replace('Welcome')
          );
        }}>
          <View style={styles.row} >
            <View style={styles.field}>
              <View>
                <Text style={styles.label}>Logout</Text>
                {/* <Text style={ styles.lsubabel }>My Payment did not get update</Text> */}
              </View>
              <MaterialIcons name="arrow-forward-ios" size={24} color='#ccc' />
            </View>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  )
}

export default Drawer_guardian


const styles = StyleSheet.create({
  container: {
    //  flex: 4,
    flexDirection: 'column',
  },
  field: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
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
    marginBottom: 2,
    fontSize: 14,
    letterSpacing: 0.20,
    fontWeight: '500',
    //   padding: 5,
    //   width:"70%",
  },
  lsubabel: {
    fontSize: 12,
    letterSpacing: 0.20,
    // fontWeight: '500',
    //   padding: 5,
    //   width:"70%",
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



//
//
//
//
//
//
//
//