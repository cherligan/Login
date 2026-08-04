import { Link, Outlet } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../components/AuthProvider';
const PrivateRouter = () =>
{
    const {isAuth} = useContext(AuthContext)
    if (!isAuth)
    {
        return(
            <>
            <h1>сюда нельзя</h1>
            <Link to='login'>иди регистрируйся</Link>
            </>
        )
    }
    else
    {
        return <Outlet/>
    }
}
export {PrivateRouter}