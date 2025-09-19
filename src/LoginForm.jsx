import React from "react";
import { useState } from "react";
import "./LoginForm.css"

const LoginForm = () =>{
    const [email, setEmail] = useState('')
    const [password,setPassword] = useState('')
    const [activeTab, setActiveTab] = useState('signIn')
    return (
        <div className="login-container">
            {/*Phần bên trái*/}
            <div className="card-left">
                <div className="header-text">
                    <h2>Gradiator</h2>
                    <h2>Welcome Back Creative!</h2>
                    <p>We Are Happy To See You Again</p>
                </div>

                <div className="button-group">
                    <button 
                        className={activeTab==='signIn' ? 'active' : ''} 
                        onClick={()=>setActiveTab('signIn')}    
                    >Sign in</button>

                    <button 
                        className={activeTab==='signUp' ? 'active': ''}
                        onClick={()=>setActiveTab('signUp')}
                    >Sign up</button>
                </div>

                <form className="login-form">
                    <input type="email" placeholder="Enter your email" value={email} onChange={(e)=> setEmail(e.target.value)}/>
                    <input type="password" placeholder="Enter your password" value={password} onChange={(e)=> setPassword(e.target.value)} />
                    <div className="remember-forgot">
                        <label>
                            <input type="radio"/> Remember me
                        </label>
                        <a href="#">Forgot PassWord?</a>
                    </div>
                <button type="submit">Login</button>
                </form>

                <p className="or">OR</p>
                <button className="btn-apple">Login with Apple</button>
                <button className="btn-google">Login with Google</button>
            </div>

            {/**Phần bên phải*/}
            <div className="card-right"></div>
        </div>
    );
};

export default LoginForm;