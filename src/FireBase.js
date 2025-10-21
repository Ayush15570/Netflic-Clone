import { getAuth } from "firebase/auth";

import { initializeApp } from "firebase/app";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { toast } from "react-toastify";
const firebaseConfig = {
  apiKey: "AIzaSyAjRdvY4GeFzGD8uaX38f4VPLt5k6_0iVs",
  authDomain: "netflix-clone-bde66.firebaseapp.com",
  projectId: "netflix-clone-bde66",
  storageBucket: "netflix-clone-bde66.firebasestorage.app",
  messagingSenderId: "1021272826350",
  appId: "1:1021272826350:web:42a5a55902da09b89caeff"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app)

const db = getFirestore(app)

const signup = async(name,email,password)=>{
   try {
   const response = await createUserWithEmailAndPassword(auth,email,password)
   const user = response.user;
   await addDoc(collection(db,"user"),{
    uid:user.uid,
    name,
    authProvider: "local",
    email,
   })
   } catch (error) {
    console.log(error.message);
   toast.error(error.code.split('/')[1].split("_").join(" "))
   }
}

const login = async(email,password) =>{
    try {
      await signInWithEmailAndPassword(auth,email,password);

    } catch (error) {
        console.log(error)
        toast.error(error.code.split('/')[1].split("_").join(" "))
    }
}

const logout = async() =>{
    signOut(auth)
}

export {auth,db,login,logout,signup}