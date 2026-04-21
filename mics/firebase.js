
import  firebase  from 'firebase/app';
import 'firebase/auth';
import 'firebase/database';
import 'firebase/storage';

const config = {
    apiKey: "AIzaSyBesZwTl8wOHGdNWURxEWwtfREiQ2pFyv0",
    authDomain: "chat-web-app-a8089.firebaseapp.com",
    projectId: "chat-web-app-a8089",
    storageBucket: "chat-web-app-a8089.appspot.com",
    messagingSenderId: "187247327698",
    appId: "1:187247327698:web:2066277fae069405f5300b"
  };

  // Initialize Firebase
 const app =  firebase.initializeApp(config);
 export const auth = app.auth();
 export const database = app.database();
 export const storage = app.storage();
