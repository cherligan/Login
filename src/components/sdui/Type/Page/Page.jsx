import styles from './Page.module.css';
const Page = ({children}) =>
{
    return(
        <div className={styles.page}>{children}</div>
    )
}
export {Page}