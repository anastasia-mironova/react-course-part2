import { useActionState, type JSX } from 'react';
import { TextField, Button, Box } from '@mui/material';
import { toast } from 'react-toastify';

type State = {
    status: 'idle' | 'saving' | 'success';
};

const FormWithAsyncSave = (): JSX.Element => {
    const [state, submitAction, isPending] = useActionState<State, FormData>(
        async (prevState: State, formData: FormData): Promise<State> => {
            await new Promise((resolve) => setTimeout(resolve, 1000));

            toast.success(`Сохранено: ${formData.get('input')}`);

            return { status: 'success' };
        },
        { status: 'idle' },
    );

    return (
        <Box sx={{ maxWidth: 400 }}>
            <form action={submitAction}>
                <TextField name="input" label="Input field" fullWidth margin="normal" required />
                <Button type="submit" variant="contained" disabled={isPending} fullWidth sx={{ mt: 2 }}>
                    {isPending ? 'Saving...' : state.status === 'success' ? 'Saved!' : 'Save'}
                </Button>
            </form>
        </Box>
    );
};

export default FormWithAsyncSave;
