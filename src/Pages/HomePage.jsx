import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../components/AuthProvider';
const HomePage = () =>
{
    const {isAuth} = useContext(AuthContext);
    return(
        <>
            {isAuth ? <h1>Вы авторизованы</h1> : <h1>Вы не авторизованы</h1>}
        </>
    )
}
export {HomePage}