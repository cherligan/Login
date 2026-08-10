import styles from './Label.module.css';
const Label = ({text}) =>
{
    return(
        <h1 className={styles.text}>{text}</h1>
    )
}
export {Label}