import { useActionState, type JSX } from 'react';
import { TextField, Button, Box } from '@mui/material';
import { toast } from 'react-toastify';
import { wait } from '6-shared/lib/wait.ts';

type State = {
    name: string;
    email: string;
    dirty: boolean;
    submitting: boolean;
    success: boolean;
};

type Action =
    | { type: 'SET_FIELD'; field: string; value: string }
    | { type: 'SUBMITTING' }
    | { type: 'SUCCESS' }
    | { type: 'RESET' };

const initialState: State = {
    name: '',
    email: '',
    dirty: false,
    submitting: false,
    success: false,
};

const getSuccess = async (state: State): Promise<void> => {
    reducer(state, { type: 'SUCCESS' });
    await wait(2e3);
};

const reducer = (state: State, action: Action): State => {
    switch (action.type) {
        case 'SET_FIELD':
            toast.success(`Статус: DIRTY`);
            return { ...state, [action.field]: action.value, dirty: true };
        case 'SUBMITTING':
            toast.success(`Статус: SUBMITTING`);
            return { ...state, submitting: true, success: false };
        case 'SUCCESS':
            toast.success(`Статус: SUCCESS`);
            return { ...state, submitting: false, success: true };
        case 'RESET':
            toast.success(`Статус: RESET`);
            return { ...initialState };
        default:
            return state;
    }
};

const ActionStateWithReducer = (): JSX.Element => {
    const [state, submitAction] = useActionState<State, FormData>(
        async (prevState: State, formData: FormData): Promise<State> => {
            const newState = reducer(prevState, { type: 'SUBMITTING' });

            await getSuccess(newState);

            console.log('Form data:', {
                name: formData.get('name'),
                email: formData.get('email'),
            })

            return reducer(newState, { type: 'RESET' });
        },
        initialState,
    );

    return (
        <Box sx={{ maxWidth: 400 }}>
            <form action={submitAction}>
                <TextField
                    name="name"
                    label="Name"
                    fullWidth
                    margin="normal"
                    slotProps={{
                        htmlInput: {
                            defaultValue: '',
                        },
                    }}
                    required
                />
                <TextField
                    name="email"
                    label="Email"
                    type="email"
                    fullWidth
                    margin="normal"
                    slotProps={{
                        htmlInput: {
                            defaultValue: '',
                        },
                    }}
                    required
                />
                <Button type="submit" variant="contained" disabled={state.submitting} fullWidth sx={{ mt: 2 }}>
                    {state.submitting ? 'Submitting...' : 'Submit'}
                </Button>
            </form>
        </Box>
    );
};

export default ActionStateWithReducer;
