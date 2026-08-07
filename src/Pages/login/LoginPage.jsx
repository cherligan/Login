import { useState, useRef, useContext } from 'react';
import { Navigate, replace, useNavigate } from 'react-router-dom';
import { FaCheck } from "react-icons/fa6";
import { AuthContext } from '../../provider/AuthProvider';
import styles from './LoginPage.module.css';
const LoginPage = () =>
{
  const [checked, setChecked] = useState(false);

  const [clicked, setClick] = useState(false);
  const {isAuth, login} = useContext(AuthContext);

  const navigate = useNavigate();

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
      login();
      navigate('/profile');
      console.log("Валидация пройдена! Данные: ", {email: emailValue, password: passwordValue, checked});
      setClick(!clicked);
  }

  return(
      <main className={styles.main}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <h1 className={styles.text__large}>Login</h1>
        <input 
          className={styles.input}
          name='email'
          type='email' 
          placeholder='Email' 
          required 
          ref={emailRef} 
        />
        <input 
          className={styles.input}
          name='password' 
          type='password'
          placeholder='Password' 
          required 
          ref={passwordRef}
        />
        <div className={styles.form__controls}>
          <label className={styles.checkbox}>
            <input type='checkbox' checked={checked} onChange={handleCheck}></input>
            <div className={`${styles.checkmark} ${checked ? "active" : ""}`}> {checked ? <FaCheck/> : ""} </div>
            Remember me
          </label>
          <span className={styles.text__small}>Forgot password?</span>
        </div>
        <button className={styles.button} type='submit'  >
          Login
        </button>
        <span className={styles.text__medium}>Don`t have an account? <b><a>Sign Up</a></b></span>
      </form>
    </main>
  )
}
export {LoginPage}