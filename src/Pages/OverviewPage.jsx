import { Link } from "react-router-dom"

import  testData  from '../sdui/testData.json';
import { Renderer } from '../sdui/Renderer';

const OverviewPage = () =>
{
    return(
        <>
        <div>
            {testData.map((item, index) => (
                    <Renderer
                    key={index}
                    data={item}
                />
            ))}
        </div>
        </>
    )
}
export {OverviewPage}