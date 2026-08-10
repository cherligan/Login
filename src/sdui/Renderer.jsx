import { componentMap } from './componentMap';

const Renderer = ({data}) =>
{
    const Component = componentMap[data.type];
    if(!Component) 
    {
        return null;
    }

    return <Component {...data} />
}
export {Renderer}