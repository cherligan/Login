import { createTheme } from '@mantine/core';

export const theme = createTheme({
    fontFamily: 'Montserrat, sans-serif',
    primaryColor: 'brand',
    primaryShade:
    {
        light: 4,
        dark: 6,
    },
    colors:
    {
        brand:
        [
            '#f8f0fc',
            '#f3d9fa',
            '#eebefa',
            '#e599f7',
            '#da77f2',
            '#cc5de8',
            '#be4bdb',
            '#ae3ec9',
            '#9c36b5',
            '#862e9c'
        ]
    },
});