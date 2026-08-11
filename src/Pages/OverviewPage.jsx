import overview from '../sdui/overview.json';
import { Renderer } from '../sdui/Renderer';

const OverviewPage = () =>
{
    return(
        <Renderer data={overview}/>
    )
}
export {OverviewPage}