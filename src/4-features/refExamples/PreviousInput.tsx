import { TextField, Paper, Typography, Box, Container } from '@mui/material';
import React, { useState, type ChangeEvent } from 'react';
import { usePrevValue } from '../../6-shared/lib/usePrevValue.ts';

export const PreviousInput: React.FC = () => {
    const [currentValue, setCurrentValue] = useState<string>('');
    const prevValue = usePrevValue(currentValue);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setCurrentValue(e.target.value);
    };

    return (
        <Container maxWidth="sm">
            <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
                <Typography variant="h4" gutterBottom align="center">
                    PreviousInput Component
                </Typography>
                <Typography variant="body1" color="text.secondary" align="center" sx={{ mb: 4 }}>
                    Использует useRef для хранения предыдущего значения
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <TextField
                        fullWidth
                        label="Введите текст"
                        value={currentValue}
                        onChange={handleChange}
                        variant="outlined"
                        placeholder="Начните печатать..."
                        autoFocus
                    />
                    <Paper variant="outlined" sx={{ p: 3, bgcolor: '#f5f5f5' }}>
                        <Typography variant="body1" gutterBottom>
                            <strong>Текущее значение:</strong> {currentValue || 'пусто'}
                        </Typography>
                        <Typography variant="body1" sx={{ mt: 2 }}>
                            <strong>Предыдущее значение:</strong> {prevValue || 'пусто'}
                        </Typography>
                    </Paper>
                </Box>
            </Paper>
        </Container>
    );
};

export default PreviousInput;
