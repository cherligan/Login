import { useState, useRef, useContext } from 'react';
import { Navigate, replace, useNavigate } from 'react-router-dom';
import { FaCheck } from "react-icons/fa6";
import { AuthContext } from '../components/AuthProvider';
const LoginPage = () =>
{
    const [checked, setChecked] = useState(false);

    const [clicked, setClick] = useState(false);
    const {isAuth, login} = useContext(AuthContext);

    const navigate = useNavigate();
    const handleLogin = () =>
    {
      login();
      navigate('/', replace);
    }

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
        setClick(!clicked);
    }

    return(
        <main className="main__center">
        <form className="main__center--form" onSubmit={handleSubmit}>
          <h1 className='main__text--large'>Login</h1>
          <input 
            className='main__input'
            name='email'
            type='email' 
            placeholder='Email' 
            required 
            ref={emailRef} 
          />
          <input 
            className='main__input'
            name='password' 
            type='password'
            placeholder='Password' 
            required 
            ref={passwordRef}
          />
          <div className='form__controls'>
            <label className='main__checkbox'>
              <input type='checkbox' checked={checked} onChange={handleCheck}></input>
              <div className={`main__checkmark ${checked ? "active" : ""}`}> {checked ? <FaCheck/> : ""} </div>
              Remember me
            </label>
            <span className='main__text--small'>Forgot password?</span>
          </div>
          <button className='main__button' type='submit' onClick={handleLogin}>
            Login
          </button>
          <span className='main__text--medium'>Don`t have an account? <b><a>Sign Up</a></b></span>
        </form>
      </main>
    )
}
export {LoginPage}