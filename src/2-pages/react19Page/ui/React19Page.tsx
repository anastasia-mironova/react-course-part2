import { Box, Container, Divider, Typography } from '@mui/material';
import FormWithAsyncSave from '4-features/react19Examples/FormWithAsyncSave.tsx';
import TodoListOptimistic from '4-features/react19Examples/ToDoListOptimistic.tsx';
import ActionStateWithReducer from '4-features/react19Examples/ActionStateWithReducer.tsx';
import type { FC } from 'react';

export const React19Page: FC = () => {
    return (
        <Container style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <Typography variant="h1">React 19 features</Typography>
            <Divider />
            <Box style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <Typography variant="h4">FormWithAsyncSave</Typography>
                <FormWithAsyncSave />
            </Box>
            <Divider />
            <Box style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <Typography variant="h4">TodoListOptimistic</Typography>
                <TodoListOptimistic />
            </Box>
            <Divider />
            <Box style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <Typography variant="h4">ActionStateWithReducer</Typography>
                <ActionStateWithReducer />
            </Box>
        </Container>
    );
};
