import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import "./App.css"
import "./index.css"
import { FaCheck } from "react-icons/fa6";
export default function App() {
  const [checked, setChecked] = useState(false);
  const btn = gsap.timeline();
  const [clicked, setClick] = useState(false);
  function handleCheck()
  {
    setChecked(!checked);
  }

  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const validateEmail = (email) =>
  {
    const cleanEmail = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(cleanEmail);
  };
  const handleSubmit = (e) =>
  {
    e.preventDefault();

    const emailValue = emailRef.current.value;
    const passwordValue = passwordRef.current.value;

    const isEmailValid = validateEmail(emailValue);
    if(!isEmailValid)
    {
      alert('Укажите корректный адрес электронной почты');
      return;
    }
    console.log("Валидация пройдена! Данные: ", {email: emailValue, password: passwordValue, checked});

    btn.to("button", {scale: 0.98, duration: 0.1}).to("button", {scale: 1, duration: 0.1});
    setClick(!clicked);
  }
  return (
    <>
      <div className="center">
        <form className="form" onSubmit={handleSubmit}>
          <h1>Login</h1>
          <input 
            name='email'
            type='email' 
            className='email' 
            placeholder='Email' 
            required 
            ref={emailRef} 
          />
          <input 
            name='password' 
            type='password'
            className='password' 
            placeholder='Password' 
            required 
            ref={passwordRef}
          />
          <div className='row'>
            <label className='checkbox'>
              <input type='checkbox' checked={checked} onChange={handleCheck}></input>
              <div className={`checkmark ${checked ? "active" : ""}`}> {checked ? <FaCheck/> : ""} </div>
              Remember me
            </label>
            <span id='span-loginForgotPass'>Forgot password?</span>
          </div>
          <button type='submit'>
            Login
          </button>
          <div>
            <span>Don`t have an account? </span>
            <a>Sign Up</a>
          </div>
        </form>
      </div>
    </>
  )
}