import { createContext, useState } from 'react';
export const SettingsContext = createContext();
const SettingsProvider = ({children}) =>
{
    const [toggle, setToggle] = useState(false);

    const toggleChange = () =>
    {
        setToggle(!toggle);
    }
    return(
        <SettingsContext.Provider value={{toggle, toggleChange}}>
            {children}
        </SettingsContext.Provider>
    )
}
export {SettingsProvider}