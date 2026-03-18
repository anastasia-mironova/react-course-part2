import { TextField, Button, Paper, Typography, Box, Container } from '@mui/material';
import React, { useRef } from 'react';

interface FocusData {
    focusTransitions: number;
}

export const FocusTracker: React.FC = () => {
    const firstInputRef = useRef<HTMLInputElement>(null);
    const secondInputRef = useRef<HTMLInputElement>(null);
    const focusCountRef = useRef<FocusData>({
        focusTransitions: 0,
    });

    const handleFirstFocus = (event: React.FocusEvent<HTMLInputElement>) => {
        if (event.relatedTarget) {
            focusCountRef.current.focusTransitions += 1;
            console.log(`Перефокус на первом поле №${focusCountRef.current.focusTransitions}`);
            console.log(`Пришел с: ${event.relatedTarget.tagName.toLowerCase()}`);
        } else {
            console.log('Первый фокус на первом поле');
        }
    };

    const handleSecondFocus = (event: React.FocusEvent<HTMLInputElement>) => {
        if (event.relatedTarget) {
            focusCountRef.current.focusTransitions += 1;
            console.log(`Перефокус на втором поле №${focusCountRef.current.focusTransitions}`);
            console.log(`Пришел с: ${event.relatedTarget.tagName.toLowerCase()}`);
        }
    };

    const handleFocusFirst = () => {
        if (firstInputRef.current) {
            firstInputRef.current.focus();
        }
    };

    const handleReset = () => {
        focusCountRef.current.focusTransitions = 0;
        console.log('Счетчик сброшен');
    };

    return (
        <Container maxWidth="sm">
            <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
                <Typography variant="h4" gutterBottom align="center">
                    FocusTracker Component
                </Typography>
                <Typography variant="body1" color="text.secondary" align="center" sx={{ mb: 4 }}>
                    Отслеживает переходы фокуса между полями ввода
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <TextField
                        inputRef={firstInputRef}
                        fullWidth
                        label="Первое поле"
                        variant="outlined"
                        placeholder="Введите текст..."
                        onFocus={handleFirstFocus}
                        autoFocus
                    />
                    <TextField
                        inputRef={secondInputRef}
                        fullWidth
                        label="Второе поле"
                        variant="outlined"
                        placeholder="Введите текст..."
                        onFocus={handleSecondFocus}
                    />
                    <Button variant="contained" onClick={handleFocusFirst} size="large" fullWidth>
                        Сфокусировать на первом поле
                    </Button>
                    <Button variant="outlined" onClick={handleReset} size="large" fullWidth>
                        Сбросить счетчик
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
};
