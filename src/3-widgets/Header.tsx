import { AppBar, Link, Toolbar, Typography } from '@mui/material';
import type { FC } from 'react';

export const Header: FC = () => {
    return (
        <AppBar
            position="static"
            color="default"
            elevation={0}
            sx={{
                borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
            }}
        >
            <Toolbar>
                <Link href={'/'} variant="button">
                    <Typography variant="h6" component="h6">
                        Главная
                    </Typography>
                </Link>
                <Link href="/login" sx={{ mx: 1 }}>
                    Login
                </Link>
                <Link href="/profile" sx={{ mx: 1 }}>
                    Profile
                </Link>
                <Link href="/public" sx={{ mx: 1 }}>
                    Public
                </Link>
                <Link href="/portalshowcase" sx={{ mx: 1 }}>
                    Portal Show Case
                </Link>
            </Toolbar>
        </AppBar>
    );
}
