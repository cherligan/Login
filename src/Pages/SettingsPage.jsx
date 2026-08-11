import { Renderer } from '../sdui/Renderer';
import  settings  from '../sdui/settings.json';
const SettingsPage = () =>
{
    return(
        <Renderer data={settings} />
    )
}
export {SettingsPage}