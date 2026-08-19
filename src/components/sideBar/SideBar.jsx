import  styles  from './SideBar.module.css';
import { NavLink } from 'react-router-dom';


const Sidebar = ({data}) =>
{
    return(
        <aside className={styles.sidebar}>
            {data.items.map(item => (
                <NavLink key={item.to} to={item.to} className={({isActive}) => isActive ? styles.active : styles.link}>
                    {item.text}
                </NavLink>
            ))}
        </aside>
    )
}
export {Sidebar}