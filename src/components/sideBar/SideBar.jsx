import  styles  from './Sidebar.module.css';
import { Link } from 'react-router-dom';
const Sidebar = () =>
{
    return(
        <aside className={styles.sidebar}>
            <Link to='/overview' className={styles.element}>Overview</Link>
            <Link to='/profile' className={styles.element}>Profile</Link>
        </aside>
    )
}
export {Sidebar}