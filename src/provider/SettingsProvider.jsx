import { createContext, useEffect, useState } from 'react';

export const SettingsContext = createContext();

export const SettingsProvider = ({children}) =>
{
    const [settings, setSettings] = useState(() =>
    {
        const saved = localStorage.getItem('settings');
        return saved ? JSON.parse(saved) : 
        {
            toggle: false,
        };
    })
    const updateSettings = (name, value) =>
    {
        setSettings(prev => 
        ({
            ...prev,
            [name]: value,
        }));
    };

    useEffect(() =>
    {
        localStorage.setItem('settings', JSON.stringify(settings));
    }, [settings]);
    return(
        <SettingsContext.Provider value={{settings, updateSettings}}>
            {children}
        </SettingsContext.Provider>
    )
}