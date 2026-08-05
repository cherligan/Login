import { Outlet } from "react-router-dom"
import { Sidebar } from '../components/sidebar/Sidebar';
import { Header } from "../components/header/Header";
const PrivateLayout = () =>
{
    return(
        <>
            <Header/>
            <Sidebar/>
            <Outlet/>
        </>
    )
}
export {PrivateLayout}