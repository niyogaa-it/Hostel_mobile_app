 import 'react-native-gesture-handler';
import  { useState, useEffect, useContext, useRef } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { navigationRef, isReadyRef } from './RootNavigation';
//? Comm Routes
import Empty from '../screens/routes/Empty';
import Welcome from '../screens/routes/Welcome';
import Login from '../screens/routes/Login';
import Otp from '../screens/routes/Otp';


//? Students Routes
import Profile from '../screens/routes/Profile';
import Home from '../screens/routes/Home';
import Leave_application from '../screens/routes/Leave_application';
import Laundry from '../screens/routes/Laundry';
import Add_cloth from '../screens/routes/Add_cloth';
import Feedback_queries from '../screens/routes/Feedback_queries';
import Add_Feedback_queries from '../screens/routes/Add_Feedback_queries';
import Daily_menu from '../screens/routes/Daily_menu';
import Payment_query from '../screens/routes/Payment_query';
import Drawer_Menu from '../screens/routes/Drawer_Menu';
import Events from '../screens/routes/Events';
import NonVeg from '../screens/routes/NonVeg';
import Veg from '../screens/routes/Veg';
import Egg from '../screens/routes/Egg';
import Leave_apply from '../screens/routes/Leave_apply';
import Add_emergency from'../screens/routes/Add_emergency';
import Emergency from '../screens/routes/Emergency';
import Drawer_guardian from '../screens/routes/Drawer_guardian';
import Notification from '../screens/routes/Notification';
import Subscription from '../screens/routes/Subscription';
import Guardian_profile from '../screens/routes/Guardian_profile';
import Payment_Gateway from '../screens/routes/Payment_Gateway';
import Upgrade from '../screens/routes/Upgrade';
import Help from '../screens/routes/Help';
//? Parents Routes
import Parents_home from '../screens/routes/Parents_home';
import Student_leave from '../screens/routes/Student_leave';
import Water_can from '../screens/routes/Water_can';
import Transaction_History from '../screens/routes/Transaction_History';
import Explore from '../screens/routes/Explore';
import SubscribeMyPlan from '../screens/routes/SubscribeMyPlan';
import MonthlyPayment from '../screens/routes/MonthlyPayment';
import PayDetails from '../screens/routes/PayDetails';
import RulesAndRegulations from '../screens/routes/Rules_pdf';
import TermsConditions from "../screens/routes/TermsScreen";
import VegEgg from '../screens/routes/VegEgg';
import NonVeg2 from '../screens/routes/NonVeg2';
import { StatusBar } from 'expo-status-bar';

const RootStack = createStackNavigator();

function MainStack() {
  useEffect(() => {
    return () => {
      isReadyRef.current = false;
    };
  }, []);
  const commonScreens = {
    Empty: Empty,
    Welcome: Welcome,
    Login: Login,
    Otp: Otp,
    Home: Home,
    Profile: Profile,
    Leave_application:Leave_application,
    Laundry:Laundry,
    RulesAndRegulations:RulesAndRegulations,
    Add_cloth:Add_cloth,
    Feedback_queries:Feedback_queries,
    Daily_menu:Daily_menu,
    Daily:Daily_menu,
    Payment_query:Payment_query,
    Parents_home:Parents_home,
    drawermenu: Drawer_Menu,
    Events: Events,
    NonVeg: NonVeg,
    Veg: Veg,
    Egg: Egg,
    NonVeg2: NonVeg2,
    VegEgg: VegEgg,
    Student_leave: Student_leave,
    Leave_apply: Leave_apply,
    Add_emergency: Add_emergency,
    Emergency: Emergency,
    Drawer_guardian: Drawer_guardian,
    Water_can: Water_can,
    Add_Feedback_queries: Add_Feedback_queries,
    Notification: Notification,
    Subscription:Subscription,
    SubscribeMyPlan:SubscribeMyPlan,
    MonthlyPayment:MonthlyPayment,
    PayDetails:PayDetails,
    Guardian_profile:Guardian_profile,
    Payment_Gateway: Payment_Gateway,
    Upgrade: Upgrade,
    Transaction_History: Transaction_History,
    Explore: Explore,
    Help:Help,
    TermsConditions: TermsConditions,
  };

  return (
    <NavigationContainer
      ref={navigationRef}
      onReady={() => {
        isReadyRef.current = true;
      }}
    >
      <StatusBar style='dark'/>
      <RootStack.Navigator
        initialRouteName="Empty"
        screenOptions={{
          headerShown: false,
        }}
      >
        {Object.entries({
          // Use the screens normally
          ...commonScreens,
          // Use some screens conditionally based on some condition
          ///...(state.userType == 'students' ? students : teachers),
        }).map(([name, component]) => (
          <RootStack.Screen
            key={name.toString()}
            name={name}
            component={component}
          />
        ))}
      </RootStack.Navigator>
    </NavigationContainer>
  );
}

export default MainStack;
