import { Link } from "react-router-dom"
import { useContext } from 'react';
import { ThemeContext } from '../provider/ThemeProvider';
const OverviewPage = () =>
{
    const {isDark, toggleTheme} = useContext(ThemeContext);
    return(
        <>
        <h2>Вы авторизованы</h2>
        <button onClick={toggleTheme}>Поменять тему</button>
        </>
    )
}
export {OverviewPage}