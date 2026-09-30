import { View,  StyleSheet, Pressable, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';



export default function Footer() {
  const navigation = useNavigation();
  const styles = Styles();
  return (
      <View style={ styles.box }>
        <Pressable
          onPress={ () => {
            navigation.navigate('Home');
          } }
        >
          <View>
            <Icon name="home" size={ 30 } color='#601d6a' style={ styles.icon_style } />
          </View>
        </Pressable>
        <Pressable
          onPress={ () => {
            navigation.navigate("Subscription")}}
        >
          <View >
            <FontAwesome name="rupee" size={ 30 } color='#601d6a' style={ styles.icon_style } />
          </View>
        </Pressable>
        <Pressable
          onPress={ () => {
            navigation.navigate("Emergency");
          } }
        >
          <View >
            <MaterialCommunityIcons name="weather-sunset-up" size={ 30 } color='#601d6a' style={ styles.icon_style } />
          </View>
        </Pressable>
        
      </View>
  );
}

const Styles = () => {
  const insets = useSafeAreaInsets();
  return StyleSheet.create({
    box: {
      position: "absolute",
      bottom: insets.bottom + 30,
      flexDirection: "row",
      justifyContent: "space-evenly",
      backgroundColor: "#f8dffd",
      width: "80%",
      borderTopLeftRadius: 50,
      borderBottomLeftRadius: 50,
      borderTopRightRadius: 50,
      borderBottomRightRadius: 50,
      alignSelf: "center",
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
      padding: 10,
    },
  });
}

