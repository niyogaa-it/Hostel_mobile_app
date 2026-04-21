import 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import React, { useState, useEffect, useRef } from "react";
import Constants from "expo-constants";
import * as Notifications from "expo-notifications";
import { Provider as AppProvider } from './context/AppContext';
import MainStack from './navigations/MainStack' 
import LoadingSrc from './screens/components/LoadingSrc'

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
} );

export default function App() {
  const [Loading, setLoading] = useState( false );
  const [notification, setNotification] = useState( false );
  const notificationListener = useRef();
  const responseListener = useRef();

   useEffect(() => {
     notificationListener.current =
       Notifications.addNotificationReceivedListener((notification) => {
         setNotification(notification);
         console.log("notification:- ", notification);
       });
     responseListener.current =
       Notifications.addNotificationResponseReceivedListener((response) => {
         console.log("response:- ", response);
       });
     registerDeviceToken();

     return () => {
       Notifications.removeNotificationSubscription(
         notificationListener.current
       );
       Notifications.removeNotificationSubscription(responseListener.current);
     };

   }, [] );
  
  const registerDeviceToken = async () => {
    setLoading(false);
    let token;
    if (Constants.isDevice) {
      const { status: existingStatus } =
        await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== "granted") {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      if (finalStatus !== "granted") {
        alert("Failed to get push token for push notification!");
        return;
      }
      token = (await Notifications.getExpoPushTokenAsync()).data;
      //token = (await Notifications.getDevicePushTokenAsync()).data;
      console.log(token);
    } else {
      alert("Must use physical device for Push Notifications");
    }
  };
  return(<AppProvider>
      {Loading ? <LoadingSrc /> : <MainStack />}
  </AppProvider>);
}
