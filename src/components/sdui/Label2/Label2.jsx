import styles from './Label2.module.css';
const Label2 = ({text}) =>
{
    return(
        <h2 className={styles.text}>{text}</h2>
    )
}
export {Label2}