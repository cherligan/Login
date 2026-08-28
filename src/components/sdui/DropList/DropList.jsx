import { NativeSelect } from '@mantine/core';
import { useContext } from 'react';
import { SettingsContext } from '../../../provider/SettingsProvider.jsx';

export const DropList = ({id, group, items}) =>
{
    const {settings, updateSettings} = useContext(SettingsContext);
    
    return(
        <NativeSelect
            data={[
                {
                    group: group,
                    items: [...items]
                }
            ]}
            value={settings[id] ?? ''}
            onChange={(e) => updateSettings(id, e.currentTarget.value)}
        />
    )
}