import styles from './Button.module.css';
import { Button as MantineButton } from '@mantine/core';

const Button = ({text}) =>
{
    return(
        <MantineButton variant='filled'>{text}</MantineButton>
    )
}
export {Button}