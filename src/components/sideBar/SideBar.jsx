import  styles  from './Sidebar.module.css';
import { Link } from 'react-router-dom';
const Sidebar = () =>
{
    return(
        <aside className={styles.sidebar}>
            <Link to='/overview'>Overview</Link>
            <Link to='/profile'>Profile</Link>
        </aside>
    )
}
export {Sidebar}