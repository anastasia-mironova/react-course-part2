import {
    Box,
    Button,
    Card,
    CardContent,
    Container,
    TextField,
    Typography,
    Alert,
    Stepper,
    Step,
    StepLabel,
    CircularProgress,
    Paper,
} from '@mui/material';
import { type ChangeEvent, type FC, useActionState, useState } from 'react';

type FormState = {
    step: number;
    email: string;
    message?: string;
    error?: string;
    success?: boolean;
};

const initialState: FormState = {
    step: 1,
    email: '',
};

async function submitForm(prevState: FormState, formData: FormData): Promise<FormState> {
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const action = formData.get('action') as string;

    if (action === 'next') {
        const email = formData.get('email') as string;

        if (!email || email.trim() === '') {
            return {
                step: 1,
                email: '',
                error: 'Email не может быть пустым',
                success: false,
            };
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return {
                step: 1,
                email: email,
                error: 'Введите корректный email адрес',
                success: false,
            };
        }

        return {
            step: 2,
            email: email,
            message: 'Email успешно проверен',
            error: undefined,
            success: false,
        };
    }

    if (action === 'subscribe') {
        const email = formData.get('email') as string;

        if (!email) {
            return {
                step: 1,
                email: '',
                error: 'Email не найден. Пожалуйста, начните заново.',
                success: false,
            };
        }

        return {
            step: 3,
            email: email,
            success: true,
            message: 'Вы успешно подписались на рассылку!',
            error: undefined,
        };
    }

    if (action === 'back') {
        const email = formData.get('email') as string;

        return {
            step: 1,
            email: email || prevState.email,
            error: undefined,
            success: false,
        };
    }

    return prevState;
}

const steps = ['Введите email', 'Подтверждение', 'Готово'];

export const NewsletterWizard: FC = () => {
    const [state, formAction, isPending] = useActionState(submitForm, initialState);
    const [localEmail, setLocalEmail] = useState(state.email);

    const activeStep = state.step - 1;

    const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
        setLocalEmail(e.target.value);
    };

    const handleReset = () => {
        setLocalEmail('');
        window.location.reload();
    };

    const handleNext = async (formData: FormData) => {
        formAction(formData);
    };

    const handleSubscribe = async (formData: FormData) => {
        formAction(formData);
    };

    const handleBack = async (formData: FormData) => {
        formAction(formData);
    };

    return (
        <Container maxWidth="sm">
            <Card sx={{ position: 'relative', overflow: 'hidden' }}>
                <CardContent sx={{ p: 4 }}>
                    <Typography variant="h4" align="center" gutterBottom fontWeight="600">
                        📬 Подписка на новости
                    </Typography>

                    <Typography variant="body2" align="center" color="text.secondary" sx={{ mb: 4 }}>
                        Получайте свежие статьи и новости каждую неделю
                    </Typography>
                    <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
                        {steps.map((label) => (
                            <Step key={label}>
                                <StepLabel>{label}</StepLabel>
                            </Step>
                        ))}
                    </Stepper>
                    {state.error && (
                        <Alert severity="error" sx={{ mb: 3 }}>
                            {state.error}
                        </Alert>
                    )}
                    {state.success && (
                        <Alert severity="success" sx={{ mb: 3 }}>
                            {state.message}
                        </Alert>
                    )}
                    {state.message && !state.error && !state.success && (
                        <Alert severity="info" sx={{ mb: 3 }}>
                            {state.message}
                        </Alert>
                    )}
                    {state.step === 1 && (
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                            <form action={handleNext}>
                                <TextField
                                    fullWidth
                                    name="email"
                                    label="Email адрес"
                                    type="email"
                                    value={localEmail}
                                    onChange={handleEmailChange}
                                    placeholder="example@mail.com"
                                    disabled={isPending}
                                    error={!!state.error}
                                    helperText={state.error}
                                    variant="outlined"
                                    autoFocus
                                    sx={{ mb: 3 }}
                                />
                                <input type="hidden" name="action" value="next" />
                                <Button type="submit" variant="contained" size="large" disabled={isPending} fullWidth>
                                    {isPending ? (
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <CircularProgress size={20} color="inherit" />
                                            <span>Проверка...</span>
                                        </Box>
                                    ) : (
                                        'Продолжить'
                                    )}
                                </Button>
                            </form>
                        </Box>
                    )}
                    {state.step === 2 && (
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                            <Paper variant="outlined" sx={{ p: 3, bgcolor: '#f8f9fa' }}>
                                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                                    Вы подписываетесь на рассылку по адресу:
                                </Typography>
                                <Typography variant="h6" sx={{ wordBreak: 'break-all' }}>
                                    {state.email}
                                </Typography>
                            </Paper>
                            <Box sx={{ display: 'flex', gap: 2 }}>
                                <form action={handleBack} style={{ flex: 1 }}>
                                    <input type="hidden" name="email" value={state.email} />
                                    <input type="hidden" name="action" value="back" />
                                    <Button
                                        type="submit"
                                        variant="outlined"
                                        size="large"
                                        disabled={isPending}
                                        fullWidth
                                    >
                                        Назад
                                    </Button>
                                </form>
                                <form action={handleSubscribe} style={{ flex: 2 }}>
                                    <input type="hidden" name="email" value={state.email} />
                                    <input type="hidden" name="action" value="subscribe" />
                                    <Button
                                        type="submit"
                                        variant="contained"
                                        size="large"
                                        disabled={isPending}
                                        fullWidth
                                    >
                                        {isPending ? (
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                <CircularProgress size={20} color="inherit" />
                                                <span>Подписка...</span>
                                            </Box>
                                        ) : (
                                            'Подтвердить подписку'
                                        )}
                                    </Button>
                                </form>
                            </Box>
                        </Box>
                    )}
                    {state.step === 3 && (
                        <Box sx={{ textAlign: 'center', py: 2 }}>
                            <Typography variant="h5" gutterBottom color="success.main">
                                ✓ Спасибо за подписку!
                            </Typography>
                            <Typography variant="body1" paragraph>
                                Мы отправили письмо с подтверждением на {state.email}
                            </Typography>
                            <Button variant="outlined" onClick={handleReset} sx={{ mt: 2 }}>
                                Подписать другой email
                            </Button>
                        </Box>
                    )}
                    {isPending && state.step !== 3 && (
                        <Box
                            sx={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0,
                                bgcolor: 'rgba(255,255,255,0.7)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: 2,
                                zIndex: 1,
                            }}
                        >
                            <CircularProgress />
                        </Box>
                    )}
                </CardContent>
            </Card>
        </Container>
    );
};

export default NewsletterWizard;
