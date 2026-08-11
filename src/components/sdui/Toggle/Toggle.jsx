import { useContext, useState } from 'react';
import styles from './Toggle.module.css';
import { SettingsContext } from '../../../provider/SettingsProvider';
const Toggle = ({value}) =>
{
    const {toggle, toggleChange} = useContext(SettingsContext);

    const handleToggle = () =>
    {
        toggleChange();
        console.log(`toggle: ${toggle}`)
    }
    return(
        <div className={toggle ? styles.toggleOff : styles.toggleOn} onClick={handleToggle}>
            <div className={styles.round}></div>
        </div>
    )
}
export {Toggle}