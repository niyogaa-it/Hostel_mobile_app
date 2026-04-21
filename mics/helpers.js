import axios from "axios";
import * as SecureStore from "expo-secure-store";

var instance = axios.create({
  baseURL: "https://api.ranimeyyammaihostel.org", //production
  //  baseURL: "http://hostelapi.indusnettechnologies.com:8105", // staging

  headers: {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "*",
    // "auth-token": token
  },
});
// ?* endpoint baseUrl

async function setUserType(value) {
  // console.log(value);
  await SecureStore.setItemAsync("user_type", value);
}
async function getUserType(value) {
  return await SecureStore.getItemAsync("user_type");
}
async function setToken(value) {
  await SecureStore.setItemAsync("token", value);
}

async function getToken() {
  try {
    let result = await SecureStore.getItemAsync("token");
    return result;
  } catch (err) {
    console.log("Local Error", err);
    return false;
  }
}

async function removeToken() {
  await SecureStore.deleteItemAsync("token");
}

async function getMethod(url) {
  let token = await getToken();
  instance.defaults.headers.common["auth-token"] = token;
  console.log(token);
  return instance.get(url);
}

async function postMethod(url, data) {
  let token = await getToken();
  console.log("User-token", token);
  instance.defaults.headers.common["auth-token"] = token;
  return instance.post(url, data);
}

// async function postMethodLogin(url, data) {
//   return instance.post(url, data);
// }

async function putMethod(url, data) {
  let token = await getToken();
  instance.defaults.headers.common["auth-token"] = token;
  return instance.put(url, data);
}

async function deleteMethod(url) {
  let token = await getToken();
  instance.defaults.headers.common["auth-token"] = token;
  return instance.delete(url);
}

export default {
  getToken,
  setToken,
  setUserType,
  getUserType,
  removeToken,
  getMethod,
  // postMethodLogin,
  postMethod,
  putMethod,
  deleteMethod,
};
