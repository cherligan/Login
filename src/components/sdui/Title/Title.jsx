import styles from './Title.module.css';
const Title = ({text}) =>
{
    return(
        <h1 className={styles.text}>{text}</h1>
    )
}
export {Title}