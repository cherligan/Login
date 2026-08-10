import  styles  from './Sidebar.module.css';
import { Link } from 'react-router-dom';

const Sidebar = ({data}) =>
{
    return(
        <aside className={styles.sidebar}>
            {data.items.map(item => (
                <Link
                    key={item.to}
                    to={item.to}
                >
                    {item.text}
                </Link>
            ))}
        </aside>
    )
}
export {Sidebar}