import { StyleSheet, Dimensions, View, Pressable, Text } from 'react-native';
const { width } = Dimensions.get('window').width;
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
function Sub_header(props) {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <View style={{ flex: 1, paddingLeft: 5 }}>
        <Pressable
          onPress={() => {
            navigation.goBack();
          }}
        >
          <Icon name="arrow-back" size={32} color='#fff'  />
        </Pressable>
        </View>
        {/* <View style={{ flex: 2, paddingRight: 0,width:'100%' }}> */}
          <Text style={[styles.title,{ textAlign:'center' }]}>{props.title}</Text>
        {/* </View> */}
        <View
          style={{ flex: 1, paddingRight: 5 }}>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
     //marginTop:60,
     maxHeight: 200,
  },
  box: {
    paddingHorizontal: 10,
    flexDirection: 'row', 
    justifyContent: 'space-between',
     backgroundColor: '#601d6a',
     height:60,
     alignItems: 'center'
  },
  title: {
    color: '#fff',
    fontSize: 18,
    letterSpacing: 0.20,
  },
});
export default Sub_header;
