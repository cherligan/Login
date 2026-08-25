import { Switch } from '@mantine/core';
import { useEffect, useState } from 'react';
export const Toggle = () =>
{
    const [checked, setChecked] = useState(() =>
    {
        const saved = localStorage.getItem('toggle');
        return saved === 'true';
    });

    useEffect(() =>
    {
        localStorage.setItem('toggle', checked);
    }, [checked]);

    return(
        <Switch
            checked={checked}
            onChange={(e) => setChecked(e.currentTarget.checked)}
            color='var(--mantine-primary-color-filled)'
            size='md'
        />
    )
}