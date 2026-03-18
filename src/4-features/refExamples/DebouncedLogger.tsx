import { TextField, Paper, Typography, Box, Container } from '@mui/material';
import React, { useRef, type ChangeEvent, useState } from 'react';

export const DebouncedLogger: React.FC = () => {
    const [inputValue, setInputValue] = useState<string>('');
    const timeoutRef = useRef<number | null>(null);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setInputValue(newValue);

        if (timeoutRef.current !== null) {
            clearTimeout(timeoutRef.current);
            console.log('таймер очищен');
        }

        timeoutRef.current = window.setTimeout(() => {
            console.log('📝 Введенный текст через 1с:', newValue);
            timeoutRef.current = null;
        }, 1000);
    };

    return (
        <Container maxWidth="sm">
            <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
                <Typography variant="h4" gutterBottom align="center">
                    DebouncedLogger Component
                </Typography>
                <Typography variant="body1" color="text.secondary" align="center" sx={{ mb: 4 }}>
                    Логирует текст через 1 секунду после остановки печати
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <TextField
                        fullWidth
                        label="Введите текст"
                        value={inputValue}
                        onChange={handleChange}
                        variant="outlined"
                        placeholder="Начните печатать..."
                        autoFocus
                    />
                </Box>
            </Paper>
        </Container>
    );
};

export default DebouncedLogger;
