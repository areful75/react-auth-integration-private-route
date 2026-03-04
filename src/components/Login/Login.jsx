import React, { use } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../../../contexts/AuthContext';

const Login = () => {

    const {loginUser}=use(AuthContext);
    const location=useLocation();
    console.log('Login location',location);
    const navigate=useNavigate();
   // console.log(loginUser); 
    const handleLogin = (event) => {
        event.preventDefault();
        const email= event.target.email.value;
        const password= event.target.password.value;
        console.log(email,password);

        loginUser(email,password)
        .then(result=>{
            console.log(result);
            console.log('Login successful');
            navigate(location.state ||'/');
        })
        .catch(error=>{
            console.log(error);
        })

    }
    return (
      
         
          <div className="card bg-base-100 w-full max-w-sm shrink-0  mx-auto mt-12">
          <h1 className="text-3xl font-bold text-center">Login now!</h1>

            <div className="card-body">
              <form onSubmit={handleLogin} className="fieldset">
                <label className="label">Email</label>
                <input name='email' type="email" className="input" placeholder="Email" />
                <label className="label">Password</label>
                <input name='password' type="password" className="input" placeholder="Password" />
                <div><a className="link link-hover">Forgot password?</a></div>
                <button className="btn btn-neutral mt-4">Login</button>
              </form>
              <p>New to this website?Please <Link className='text-blue-500 underline' to='/register'>Register</Link></p>
            </div>
          </div>
        
      
    );
};

export default Login;