import { Button } from '../components/sdui/Button/Button.jsx';
import { Label } from '../components/sdui/Label/Label.jsx';
import { Label2 } from '../components/sdui/Label2/Label2.jsx';
import { Title } from '../components/sdui/Title/Title.jsx';
import { Toggle } from '../components/sdui/Toggle/Toggle.jsx';
import { Page } from '../components/sdui/Type/Page/Page.jsx';
import { Container } from '../components/sdui/Type/Container/Container.jsx';
import { DropList } from '../components/sdui/DropList/DropList.jsx';

const componentMap = {
    page: Page,
    container: Container,
    button: Button,
    title: Title,
    label: Label,
    label2: Label2,
    toggle: Toggle,
    dropList: DropList,
};
export {componentMap}