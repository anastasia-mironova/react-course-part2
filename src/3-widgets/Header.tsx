import { AppBar, Box, Link, Toolbar, Typography } from '@mui/material';
import type { FC } from 'react';

export const Header: FC = () => {
    return (
        <AppBar
            position="static"
            color="default"
            elevation={0}
            sx={{ borderBottom: (theme) => `1px solid ${theme.palette.divider}` }}
        >
            <Toolbar>
                <Link href={'/'} variant="button">
                    <Typography variant="h6" component="h6">
                        Home
                    </Typography>
                </Link>
                <Box component="nav" sx={{ ml: 'auto' }}>
                    <Link href="/clickTimer" sx={{ mx: 1 }}>
                        ClickTimer
                    </Link>
                </Box>
                <Box component="nav" sx={{ ml: 'auto' }}>
                    <Link href="/previousInput" sx={{ mx: 1 }}>
                        PreviousInput
                    </Link>
                </Box>
                <Box component="nav" sx={{ ml: 'auto' }}>
                    <Link href="/focusTrackerPage" sx={{ mx: 1 }}>
                        FocusTrackerPage
                    </Link>
                </Box>
                <Box component="nav" sx={{ ml: 'auto' }}>
                    <Link href="/debouncedLogger" sx={{ mx: 1 }}>
                        DebouncedLogger
                    </Link>
                </Box>
            </Toolbar>
        </AppBar>
    );
};
