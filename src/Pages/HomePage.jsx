import { Link } from 'react-router-dom';

const HomePage = () =>
{
    return(
        <>
            <h1 >Вы не авторизованы</h1>
            <Link to='/login'>Авторизоваться</Link>
        </>
    )
}
export {HomePage}