import  styles  from './SideBar.module.css';
import { NavLink as RouterNavLink } from 'react-router-dom';

import { NavLink } from '@mantine/core';

const Sidebar = ({data}) =>
{
    return(
        <aside className={styles.sidebar}>
            {data.items.map(item => (
                item.children ? 
                (
                    <NavLink 
                    key={item.to}
                    label={item.text}
                    >
                        {item.children.map(child => (
                            <NavLink
                                key={child.to}
                                label={child.text}
                                component={RouterNavLink}
                                to={child.to}
                            />
                        ))}
                    </NavLink>
                ) :
                (
                    <NavLink
                        key={item.to}
                        label={item.text}
                        component={RouterNavLink}
                        to={item.to}
                    />
                )
            ))}
        </aside>
    )
}
export {Sidebar}