import  styles  from './Header.module.css';
import themeIcon from '../../assets/theme.png';
import { useMantineColorScheme } from '@mantine/core';

const Header = () =>
{
    const {toggleColorScheme} = useMantineColorScheme();

    return(
        <header className={styles.header}>
            <img className={styles.logoImg} src='src/assets/logo.jpg' alt='logo'></img>
            <h1>Header</h1>
            <button className={styles.themeButton} onClick={toggleColorScheme}>
                <img src={themeIcon} alt='theme'></img>
            </button>
        </header>
    )
}
export {Header}