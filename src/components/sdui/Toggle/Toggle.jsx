import { Switch } from "@mantine/core"

import { useFormContext } from "../Form/Form.context";

export const Toggle = ({ name, label }) => {
    const form = useFormContext();

    const props = form.getInputProps(name)

    return (
        <Switch
            {...props}
            key={form.key(name)}
            name={name}
            label={label}
            checked={props.value}
        />
    )
}
