import { Switch } from '@mantine/core';
import { useContext} from 'react';
import { SettingsContext } from '../../../provider/SettingsProvider.jsx';
export const Toggle = ({id, defaultValue, size}) =>
{
    const {settings, updateSettings} = useContext(SettingsContext);

    const value = settings[id] ?? defaultValue;
    return(
        <Switch
            checked={value}
            onChange={(e) => updateSettings(id, e.currentTarget.checked)}
            color='var(--mantine-primary-color-filled)'
            size={size}
        />
    )
}