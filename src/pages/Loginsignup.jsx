import React from 'react'
import './CSS/loginsignup.css'
export default function Loginsignup(props) {
    

    return (
        <>
        <div className="loginsignup">
            <div className="loginsignup-containter">
                <h1>Sign Up</h1>
                <div className="loginsignup-fields">
                    <input type="text" placeholder='Your Name'/>
                    <input type="email" placeholder='Email Address' />
                    <input type="password" placeholder='Password' />
                </div>
                <button>Continue</button>
                <p className='loginsignup-login'>Already have an account? <span>Login here</span></p>
                <div className="loginsighnup-agree">
                    <input type="checkbox" />
                    <p>By continuing, i agree to the terms of use & privacy policy</p>    
                </div>
            </div>
        </div>

        </>
    )
}
