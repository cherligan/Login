import { useContext, useState } from 'react';
import styles from './Toggle.module.css';
import { SettingsContext } from '../../../provider/SettingsProvider';
const Toggle = ({value}) =>
{
    const {toggle, toggleChange} = useContext(SettingsContext);
    return(
        <div className={toggle ? styles.toggleOff : styles.toggleOn} onClick={toggleChange}>
            <div className={styles.round}></div>
        </div>
    )
}
export {Toggle}