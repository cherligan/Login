import { Link } from "react-router-dom"
import testData from '../sdui/testData.json';
import { Renderer } from '../sdui/Renderer';

const OverviewPage = () =>
{
    return(
        <Renderer data={testData.content}/>
    )
}
export {OverviewPage}