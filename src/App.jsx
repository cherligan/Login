import { useState } from 'react'
import "./App.css"
import "./index.css"
import { FaCheck } from "react-icons/fa6";
export default function App() {
  const [checked, setChecked] = useState(false);
  function handleCheck()
  {
    setChecked(!checked);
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
              <div className={!checked ? 'checkmark' : 'checkmark-active'}><FaCheck opacity={!checked ? 0 : 100}/></div>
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