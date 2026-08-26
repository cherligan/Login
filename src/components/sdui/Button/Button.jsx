import { Button as MantineButton } from '@mantine/core';
import { useContext} from 'react';
import { SettingsContext } from '../../../provider/SettingsProvider.jsx';

export const Button = ({text, variant, size}) =>
{
    const {settings} = useContext(SettingsContext);
    const handleClick = () =>
    {
        console.log(settings);
        // post - запрос
    };
    return(
        <MantineButton 
            size={size} 
            variant={variant}
            onClick={handleClick}
        >
            {text}
        </MantineButton>
    )
}