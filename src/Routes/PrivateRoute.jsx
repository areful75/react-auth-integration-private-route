import React, { use } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({children}) => {
    const {user,loading}=use(AuthContext);
    const location=useLocation();
    //console.log('PrivateRoute location',location.pathname);
   // console.log('PrivateRoute user',user);
        if(loading){
            return <div className="flex justify-center  ">
            <span className="loading loading-dots loading-xl"></span>
          </div>

        }
    if(!user){
        return <Navigate state={location.pathname} to='/login'></Navigate>
    }
    return children;
};

export default PrivateRoute;