import React, { use } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../../../contexts/AuthContext';

const Register = () => {
    const {createUser}=use(AuthContext);
   


    const handleRegister = (event) => {
        event.preventDefault();
        const name= event.target.name.value;
        const email= event.target.email.value;
        const password= event.target.password.value;
        console.log(name,email,password);

        // createUserWithEmailAndPassword(auth, email, password)
        // .then(result=>{
        //     console.log(result);
        // })
        // .catch(error=>{
        //     console.log(error);
        // })

        createUser(email,password)
        .then(result=>{
            console.log(result);
        })
        .catch(error=>{
            console.log(error);
        })
        

        
    };
    return (
        <div className="card bg-base-100 w-full max-w-sm shrink-0  mx-auto mt-12">
        <h1 className="text-3xl font-bold text-center">Register now!</h1>

          <div className="card-body">
            <form onSubmit={handleRegister} className="fieldset">
              <label className="label">Name</label>
              <input name='name' type="text" className="input" placeholder="Name" />
              <label className="label">Email</label>
              <input name="email" type="email" className="input" placeholder="Email" />
              <label className="label">Password</label>
              <input name="password" type="password" className="input" placeholder="Password" />
              <div><a className="link link-hover">Forgot password?</a></div>
              <button className="btn btn-neutral mt-4">Login</button>
            </form>
            <p>Already have an account?Please <Link className='text-blue-500 underline' to='/login'>Login</Link></p>
          </div>
        </div>
    );
};

export default Register;