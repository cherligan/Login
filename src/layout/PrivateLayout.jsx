import { Outlet } from "react-router-dom"
import { Sidebar } from '../components/sideBar/SideBar';
import { Header } from "../components/header/Header";
import sidebar from '../sdui/sidebar.json';
import styles  from './PrivateLayout.module.css';
const PrivateLayout = () =>
{
    return(
        <div className={styles.layout}>
            <Header/>
            <Sidebar data={sidebar}/>
            <main className={styles.content}>
                <Outlet/>
            </main>
        </div>
    )
}
export {PrivateLayout}