import { Box, Button, Typography } from '@mui/material';

import { useNavigate } from 'react-router';
import { useAuthContext } from '6-shared/lib/authContext';
import { useGetUserInfo } from '../api/api';
export function ProfileForm() {
    const navigate = useNavigate();
    const {logout, accessToken} = useAuthContext();
    const { data: user, isLoading } = useGetUserInfo(accessToken);

    const handleLogout = (): void => {
        logout();
        navigate('/login', { replace: true });
    };

    return isLoading ? (
        <div>Загрузка...</div>
    ) : (
        <Box sx={{ textAlign: 'center' }}>
            <Typography>{user?.name}</Typography>

            <Button
                sx={{ marginTop: 1 }}
                onClick={handleLogout}
                variant="outlined"
            >
                Выйти
            </Button>
        </Box>
    );
}
