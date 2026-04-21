import { View, Image, StyleSheet, Pressable, SafeAreaView, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import Rp_icons from 'react-native-vector-icons/FontAwesome';
import Mc_icons from 'react-native-vector-icons/MaterialCommunityIcons';
import Entypo_icon from 'react-native-vector-icons/Entypo';



export default function Footer() {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={ styles.container }>
      <View style={ styles.box }>
        <Pressable
          onPress={ () => {
            navigation.navigate( 'Home' );
          } }
        >
          <View>
            <Icon name="home" size={ 30 } color='#601d6a' style={ styles.icon_style } />
          </View>
        </Pressable>
        <Pressable
          onPress={ () => {
            navigation.navigate('Subscription')
          } }
        >
          <View >
            <Rp_icons name="rupee" size={ 30 } color='#601d6a' style={ styles.icon_style } />
          </View>
        </Pressable>
        <Pressable
          onPress={ () => {
            navigation.navigate('Emergency')
            // navigation.navigate( 'Profile' );
          } }
        >
          <View >
            <Mc_icons name="weather-sunset-up" size={ 30 } color='#601d6a' style={ styles.icon_style } />
          </View>
        </Pressable>
        
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create( {
  container: {
    maxHeight: 100,
    flexDirection:"column",
    //justifyContent:"flex-end",
    position:'absolute',
    bottom:18,
    width:Dimensions.get('window').width-10
  },
  box: {
    flexDirection: 'row',
    justifyContent: "space-evenly",
    backgroundColor: "#f8dffd",
    width: "80%",
    borderTopLeftRadius: 50,
    borderBottomLeftRadius: 50,
    borderTopRightRadius: 50,
    borderBottomRightRadius: 50,
    alignSelf:"center",
  },
  left_box: {
    borderTopLeftRadius: 50,
    borderBottomLeftRadius: 50,
  },
  right_box: {
    borderTopRightRadius: 50,
    borderBottomRightRadius: 50,
  },
  icon_style: {
    padding: 10
  },
} );
