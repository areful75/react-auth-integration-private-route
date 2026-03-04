import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '../src/firebase.init';

const AuthProvider = ({children}) => {

    const [user,setUser]=useState(null);
    const [loading,setLoading]=useState(true);



    const createUser=(email,password)=>{
        setLoading(true);
        return createUserWithEmailAndPassword(auth,email,password)
    }
    const loginUser=(email,password)=>{
        setLoading(true);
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
    const signOutUser=()=>{
        setLoading(true);
        return signOut(auth);
     }

    useEffect(
        ()=>{
            const unSubscribe=onAuthStateChanged(auth,(currentUser)=>{
                console.log('Auth state changed',currentUser);
                setUser(currentUser);
                setLoading(false);
            })
            return ()=>{
                unSubscribe();
        }
     } ,[])

    

    const userInfo={
        user,
        loading,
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