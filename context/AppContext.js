import createDataContext from "./createDataContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as RootNavigation from "../navigations/RootNavigation";
import * as RootNavigationReplace from "../navigations/RootNavigationReplace";
import helpers from "../mics/helpers";

const appReducer = (state, action) => {
  switch (action.type) {
    case "add_Loading":
      return { ...state, Loading: action.payload };
    case "add_isLogin":
      return { ...state, isLogin: action.payload };
    case "add_route":
      return { ...state, route: action.payload };
    case "addStudentType":
      return { ...state, userType: action.payload };
    case "add_Student":
      return { ...state, studentData: action.payload };
    case "selectedStd":
      return { ...state, selectedStd: action.payload };
    case "Student_Logout":
      return { ...state, studentData: [] };
    case "teacher_Logout":
      return { ...state, teacherData: [] };
    default:
      return state;
  }
};

const local_login = (dispatch) => async () => {
  const getData = await helpers.getToken();
  if (getData) {
    const type = await helpers.getUserType();
    if (type == "student") {
      RootNavigation.navigateReplace("Home");
    } else {
      RootNavigation.navigateReplace("Parents_home");
    }
  } else {
    RootNavigation.navigateReplace("Welcome");
  }
};

// const addLoading = (dispatch) => {
//   return (data) => {
//     dispatch({ type: 'add_Loading', payload: data });
//   };
// };
// const addisLogin = (dispatch) => {
//   return (data) => {
//     dispatch({ type: 'add_isLogin', payload: data });
//   };
// };
// const selectedStd = (dispatch) => {
//   return (data) => {
//     dispatch({ type: 'selectedStd', payload: data });
//   };
// };
// const addStudentType = (dispatch) => {
//   return (data) => {
//     dispatch({ type: 'addStudentType', payload: data });
//   };
// };
// const addStudent = (dispatch) => {
//   return async (data) => {
//     try {
//       await AsyncStorage.setItem('stdInfo', JSON.stringify(data));
//       dispatch({ type: 'add_Student', payload: data });
//       RootNavigation.navigate('Home');
//     } catch (err) {
//       dispatch({ type: 'add_Err', payload: 'Something went Wrong' });
//       RootNavigation.navigate('Login');
//     }
//   };
// };

// const std_Logout = (dispatch) => {
//   return async () => {
//     await AsyncStorage.removeItem('stdInfo');
//     dispatch({ type: 'Student_Logout' });
//     RootNavigation.navigate('Login');
//   };
// };
// const teacher_Logout = (dispatch) => {
//   return async () => {
//     await AsyncStorage.removeItem('teacher_data');
//     dispatch({ type: 'teacher_Logout' });
//     RootNavigation.navigate('Welcome');
//   };
// };
export const { Context, Provider } = createDataContext(
  appReducer,
  {
    // addLoading,
    // addisLogin,
    // addStudentType,
    // addStudent,
    // std_Logout,
    // teacher_Logout,
    // selectedStd,
    local_login,
  },
  {
    // Loading: true,
    // isLogin: false,
    // std_id: null,
    // userType: 'students',
    // selectedStd: false,
    // studentData: [],
    // teacherData: [],
    cur_date: new Date(), //new Date(new Date().toUTCString().slice(0, -3)),
  }
);
