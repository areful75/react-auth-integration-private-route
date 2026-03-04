import React, { use } from 'react';
import { AuthContext } from '../../../contexts/AuthContext';

const Profile = () => {
    const {user}=use(AuthContext);
    return (
        <div className='max-w-sm mx-auto'>
           <p><span className='font-bold'>User Email</span>:{user.email}</p>
        </div>
    );
};

export default Profile;