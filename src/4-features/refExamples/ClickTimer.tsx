import { Button, Box, Typography, Paper, Container } from '@mui/material';
import React, { useRef } from 'react';

interface ClickData {
    startTime: number | null;
    clickCount: number;
}

export const ClickTimer: React.FC = () => {
    const clickDataRef = useRef<ClickData>({
        startTime: null,
        clickCount: 0,
    });

    const handleClick = () => {
        const currentTime = Date.now();
        const { startTime, clickCount } = clickDataRef.current;

        if (startTime === null) {
            clickDataRef.current = {
                startTime: currentTime,
                clickCount: 1,
            };

            console.log('Первый клик!', new Date(currentTime).toLocaleTimeString());
        } else {
            const newClickCount = clickCount + 1;
            const timeDifference = currentTime - startTime;

            clickDataRef.current = {
                startTime: startTime,
                clickCount: newClickCount,
            };

            console.log(`Клик №${newClickCount}`);
            console.log(`Прошло времени с первого клика: ${timeDifference}мс`);
            console.log(`Всего кликов: ${newClickCount}`);
        }
    };

    const handleReset = () => {
        clickDataRef.current = {
            startTime: null,
            clickCount: 0,
        };
        console.log('Таймер сброшен');
    };

    return (
        <Container maxWidth="sm">
            <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
                <Typography variant="h4" gutterBottom align="center">
                    ClickTimer Component
                </Typography>
                <Typography variant="body1" color="text.secondary" align="center" sx={{ mb: 3 }}>
                    Использует useRef для хранения времени первого клика и счетчика
                </Typography>
                <Box sx={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
                    <Box sx={{ display: 'flex', gap: 2 }}>
                        <Button variant="contained" onClick={handleClick} size="large">
                            Нажми меня
                        </Button>
                        <Button variant="outlined" onClick={handleReset} size="large">
                            Сброс
                        </Button>
                    </Box>
                </Box>
            </Paper>
        </Container>
    );
};

export default ClickTimer;
