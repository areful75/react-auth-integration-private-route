import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '../src/firebase.init';

const AuthProvider = ({children}) => {

    const [user,setUser]=useState(null);



    const createUser=(email,password)=>{
        return createUserWithEmailAndPassword(auth,email,password)
    }
    const loginUser=(email,password)=>{
        return signInWithEmailAndPassword(auth,email,password)
    }

    // onAuthStateChanged(auth,(currentUser)=>{
    //    if(currentUser){
    //     console.log('User is logged in',currentUser);
    //    }
    //      else{
    //       console.log('User is logged out',currentUser);
    //      }
    // })

    useEffect(
        ()=>{
            const unSubscribe=onAuthStateChanged(auth,(currentUser)=>{
                console.log('Auth state changed',currentUser);
                setUser(currentUser);
            })
            return ()=>{
                unSubscribe();
        }
     } ,[])

     const signOutUser=()=>{
        return signOut(auth);
     }

    const userInfo={
        user,
        createUser,
        loginUser,
        signOutUser

    }
    return (
        <AuthContext value={userInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;