import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../components/AuthProvider';
import { PrivateHomePage } from './PrivateHomePage';
const HomePage = () =>
{
    const {isAuth} = useContext(AuthContext);
    return(
        <>
            {isAuth ? <PrivateHomePage/> : 
            <div>
                <h1 style={{color: 'white'}}>Вы не авторизованы</h1>
                <Link to='/login'>Авторизоваться</Link>
            </div>
                }
        </>
    )
}
export {HomePage}