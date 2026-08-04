import { Link } from "react-router-dom"
import { useContext } from 'react';
import { ThemeContext } from '../components/ThemeProvider';
const PrivateHomePage = () =>
{
    const {isDark, toggleTheme} = useContext(ThemeContext);
    return(
        <>
        <h2 style={{color: 'white'}}>Вы авторизованы</h2>
        <Link to='/profile'>Профиль</Link>
        <button onClick={toggleTheme}>Поменять тему</button>
        <p>{isDark ? "Dark" : "light"}</p>
        </>
    )
}
export {PrivateHomePage}