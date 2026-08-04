import { createContext, useEffect, useState } from 'react';
export const ThemeContext = createContext();

const ThemeProvider = ({children}) =>
{
    const [isDark, setIsDark] = useState(true);
    const toggleTheme = () =>
    {
        setIsDark(prev => !prev);
    }
    useEffect(() => {
        document.documentElement.setAttribute(
            'data-theme',
            isDark ? 'dark' : 'light'
        )
    }, [isDark]);
    return(
        <ThemeContext.Provider
            value={{
                isDark,
                toggleTheme
            }}>
            {children}
        </ThemeContext.Provider>
    )
}
export {ThemeProvider}