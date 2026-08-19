import { Title } from '@mantine/core';

import styles from './Label.module.css';

export const Label = ({ text }) => {
    return (
        <Title order={1} className={styles.text}>{text}</Title>
    )
}
