import { useState } from 'react';
import styles from './Toggle.module.css';
const Toggle = ({value}) =>
{
    const [on, setOn] = useState(false);
    const handleToggle = () =>
    {
        setOn(prev => !prev);
    }
    return(
        <div className={on ? styles.toggle : styles.toggleOn} onClick={handleToggle}>
            <div className={styles.round}></div>
        </div>
    )
}
export {Toggle}