import { componentMap } from './componentMap';

const Renderer = ({data}) =>
{
    const Component = componentMap[data.type];
    if(!Component) 
    {
        return null;
    }

    return(
        <Component {...data}>
            {data.children?.map((child, index) => (
                <Renderer
                    key={index}
                    data={child}
                />
            ))}
        </Component>
    )
}
export {Renderer}