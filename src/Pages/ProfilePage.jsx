import { Renderer } from '../sdui/Renderer';
import  profile  from '../sdui/profile.json';
const ProfilePage = () =>
{
    return(
        <Renderer data={profile} />
    )
}
export {ProfilePage}