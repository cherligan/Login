import  styles  from './Header.module.css';
import { useContext } from 'react';
import { ThemeContext } from '../../provider/ThemeProvider';
const Header = () =>
{
    const {isDark, toggleTheme} = useContext(ThemeContext);
    return(
        <header className={styles.header}>
            <h1>Header</h1>
            <button onClick={toggleTheme}>Поменять тему</button>
        </header>
    )
}
export {Header}