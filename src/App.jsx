import { useState } from 'react'
import "./App.css"
import "./index.css"
export default function App() {
  return (
    <>
      <div className="center">
        <div className="form">
          <h1>Login</h1>
          <input name='email' className='email' placeholder='Email' required></input>
          <input name='password' className='password' placeholder='Password' required type='password'></input>
          <div className='row'>
            <label className='checkbox'>
              <input type='checkbox'></input>
              <div className='checkmark'></div>
              Remember me
            </label>
            <span>Forgot password?</span>
          </div>
          <button>
            Login
          </button>
          <div>
            <span>Don`t have an account? </span>
            <a>Sign Up</a>
          </div>
        </div>
      </div>
    </>
  )
}