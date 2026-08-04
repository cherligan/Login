import { Outlet } from "react-router-dom"

const PrivateLayout = () =>
{
    return(
        <>
            <header>HEADER</header>
            <div>Боковое меню</div>
            <Outlet/>
        </>
    )
}
export {PrivateLayout}