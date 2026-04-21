import { View,Text,Image } from 'react-native';
function LoadingSrc() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Image
          source={require('../../assets/temp_icons/logo.png')}
          style={{ width: 280, height: 80 }}
        />
      <Text>Please Wait While Loading...</Text>
    </View>
  );
}
export default LoadingSrc;
