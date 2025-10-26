
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = { 
  apiKey : "AIzaSyBtozC3lnHzEmmOJgWZFpT4JbgyjLYOR-4" , 
  authDomain : "amdeco-constraction.firebaseapp.com" , 
  projectId : "amdeco-constraction" , 
  storageBucket : "amdeco-constraction.firebasestorage.app" , 
  messagingSenderId : "774265551333" , 
  appId : "1:774265551333:web:537be512b25d5c90ed570c" 
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export default auth;
