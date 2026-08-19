import { Button as MantineButton } from '@mantine/core';

import styles from './Button.module.css';

export const Button = ({ text, buttonType }) => {
    return (
        <MantineButton type={buttonType} className={styles.button}>{text}</MantineButton>
    )
}
