import { Outlet } from "react-router-dom"
import { Sidebar } from '../components/sidebar/Sidebar';
import { Header } from "../components/header/Header";
import testData from '../sdui/testData.json';
import  styles  from './PrivateLayout.module.css';
const PrivateLayout = () =>
{
    return(
        <div className={styles.layout}>
            <Header/>
            <Sidebar data={testData.sidebar}/>
            <main className={styles.content}>
                <Outlet/>
            </main>
        </div>
    )
}
export {PrivateLayout}