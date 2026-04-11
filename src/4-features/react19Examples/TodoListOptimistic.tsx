import { useOptimistic, type JSX, useTransition, useState } from 'react';
import { TextField, Button, List, ListItem, Typography, Box } from '@mui/material';
import { wait } from '6-shared/lib/wait';

type Todo = {
    id: number;
    text: string;
    isOptimistic?: boolean;
};

const TodoListOptimistic = (): JSX.Element => {
    const [todos, setTodos] = useState<Todo[]>([]);

    const [optimisticTodos, addOptimisticTodo] = useOptimistic<Todo[], Todo>(todos, (state, newTodo) => [
        ...state,
        newTodo,
    ]);
    const [isPending, startTransition] = useTransition();

    const handleSubmit = async (formData: FormData) => {
        const text = formData.get('text') as string;

        const optimisticTodo: Todo = {
            id: Date.now(),
            text,
        };
        startTransition(async () => {
            addOptimisticTodo({ ...optimisticTodo, isOptimistic: true });

            await wait(2e3);

            startTransition(() => {
                setTodos((prev) => {
                    return [...prev, optimisticTodo];
                });
            });
        });
    };

    return (
        <Box sx={{ maxWidth: 400 }}>
            <form action={handleSubmit}>
                <TextField name="text" label="New todo" fullWidth margin="normal" required />
                <Button type="submit" variant="contained" disabled={isPending} fullWidth>
                    {isPending ? 'Adding...' : 'Add Todo'}
                </Button>
            </form>

            <List>
                {optimisticTodos.map(({ id, text, isOptimistic }, index) => (
                    <ListItem key={id}>
                        <Typography sx={{ opacity: isOptimistic ? 0.5 : 1 }}>{`${index + 1}. ${text}`}</Typography>
                    </ListItem>
                ))}
            </List>
        </Box>
    );
};

export default TodoListOptimistic;
