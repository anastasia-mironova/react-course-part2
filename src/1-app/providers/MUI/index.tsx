import CssBaseline from '@mui/material/CssBaseline';
import type { ComponentType } from 'react';
import { ThemeProvider } from '6-shared/lib/themeContext';

export const withTheme = (WrappedComponent: ComponentType) => () => (
    <ThemeProvider>
        <CssBaseline />
        <WrappedComponent />
    </ThemeProvider>
);
