import  styles  from './Header.module.css';
import { useContext } from 'react';
import { ThemeContext } from '../../provider/ThemeProvider';
import themeIcon from '../../assets/theme.png';
const Header = () =>
{
    const {isDark, toggleTheme} = useContext(ThemeContext);
    return(
        <header className={styles.header}>
            <img className={styles.logoImg} src='src/assets/logo.jpg' alt='logo'></img>
            <h1>Header</h1>
            <button className={styles.themeButton} onClick={toggleTheme}>
                <img src={themeIcon} alt='theme'></img>
            </button>
        </header>
    )
}
export {Header}