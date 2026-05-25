import { useState } from 'react'
import { gsap } from 'gsap'
import "./App.css"
import "./index.css"
import { FaCheck } from "react-icons/fa6";
export default function App() {
  const [checked, setChecked] = useState(false);
  function handleCheck()
  {
    setChecked(!checked);
  }
  const btn = gsap.timeline();
  const [clicked, setClick] = useState(false);
  function handleClick()
  {
    btn.to("button", {scale: 0.98, duration: 0.1})
    .to("button", {scale: 1, duration: 0.1});
    setClick(!clicked);
  }
  return (
    <>
      <div className="center">
        <div className="form">
          <h1>Login</h1>
          <input name='email' className='email' placeholder='Email' required></input>
          <input name='password' className='password' placeholder='Password' required type='password'></input>
          <div className='row'>
            <label className='checkbox'>
              <input type='checkbox' checked={checked} onChange={handleCheck}></input>
              <div className={`checkmark ${checked ? "active" : ""}`}><FaCheck opacity={checked ? 1 : 0}/></div>
              Remember me
            </label>
            <span>Forgot password?</span>
          </div>
          <button onClick={handleClick}>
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