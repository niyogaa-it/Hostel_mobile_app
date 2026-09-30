import {
  StyleSheet,
  Image,
  View,
  Dimensions,
  Text,
  Pressable,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
import Header from '../components/Header';
import Slider from '../components/Slider';
import Footer from '../components/Footer';

export default function Parents_home({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <Header />
      <Slider />
      <ScrollView >
        <View style={[styles.grid]}>
          <Pressable
            onPress={() => {
              navigation.navigate('Transaction_History');
            }} style={styles.left_box}>
            <MaterialIcons name="payments" size={50} color='#601d6a' style={styles.icon_style} />

            <Text style={styles.caption}>Payment Records</Text>
          </Pressable>


          <Pressable

            onPress={() => {
              // navigation.navigate('Laundry');
            }} style={styles.right_box}>
            <MaterialIcons name="dvr" size={50} color='#601d6a' style={styles.icon_style} />

            <Text style={styles.caption}>Attendance Records</Text>
          </Pressable>


        </View>
        <View style={[styles.grid, {
          marginTop: 20
        }]}>
          <Pressable
            onPress={() => {
              navigation.navigate('Student_leave');
            }} style={styles.right_box}>
            <MaterialIcons name="history" size={50} color='#601d6a' style={styles.icon_style} />

            <Text style={styles.caption}>Leave Application</Text>
          </Pressable>
          {/* </View> */}
          <Pressable
            onPress={() => {
              navigation.navigate('Guardian_profile');
            }}
            style={styles.right_box} >
            <MaterialIcons name="person" size={50} color='#601d6a' style={styles.icon_style} />

            <Text style={styles.caption}>Profile</Text>
          </Pressable>
          {/* </View> */}
        </View>

      </ScrollView>
      {/* <Footer navigation={navigation} /> */}
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    height: windowHeight,
    width: windowWidth,
  },
  grid: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',

  },
  grid_start: {
    paddingVertical: 20,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

  },
  left_box: {
    width: windowWidth / 2.5,
    borderBottomLeftRadius: 25,
    borderTopRightRadius: 25,
    backgroundColor: '#601d6a',
  },
  right_box: {
    width: windowWidth / 2.5,
    borderBottomRightRadius: 25,
    borderTopLeftRadius: 25,
    backgroundColor: '#601d6a',
  },

  caption: {
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    alignSelf: "center",
    fontSize: 14,
    color: "#fff",
    marginTop: "20%",
    marginBottom: "10%",
    lineHeight: 15,
    letterSpacing: 0.25,
  },
  icon_style: {
    alignSelf: "center",
    marginTop: 20,
    backgroundColor: "#fff",
    borderRadius: 50,
    padding: 10,
  },
});
