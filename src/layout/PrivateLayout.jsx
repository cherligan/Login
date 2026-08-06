import { Outlet } from "react-router-dom"
import { Sidebar } from '../components/sidebar/Sidebar';
import { Header } from "../components/header/Header";
import  styles  from './PrivateLayout.module.css';
const PrivateLayout = () =>
{
    return(
        <div className={styles.layout}>
            <Header/>
            <Sidebar/>
            <div className={styles.content}>
                <Outlet/>
            </div>
        </div>
    )
}
export {PrivateLayout}