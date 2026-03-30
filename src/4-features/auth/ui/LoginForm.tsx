import { Box, Button, Container, TextField, Typography } from '@mui/material';
import { Controller, FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router';
import type { TLoginFormValues } from '6-shared/config/types.ts';
import { loginFormValidatorSchema } from '../model/loginFormValidator';
import { toast } from 'react-toastify';
import { useSignInApi } from '../api/api.ts';
import { parseErrorWithZod } from '6-shared/lib/common.ts';
import { useAuthContext } from '6-shared/lib/authContext';

export function LoginForm() {
    const navigate = useNavigate();
    const { login } = useAuthContext();
    const form = useForm<TLoginFormValues>({
        defaultValues: {
            email: '',
            password: '',
        },
        mode: 'onChange',
        resolver: zodResolver(loginFormValidatorSchema),
    });
    const {mutateAsync, isPending} = useSignInApi()


    const {
        formState: { errors, isValid, isSubmitted },
        control,
        handleSubmit,
    } = form;

    const submitHandler = async (formValues: TLoginFormValues) => {
        try {
            const response = await mutateAsync(formValues);
            if ('user' in response) {
                login({
                    accessToken: response.accessToken,
                    refreshToken: '',
                    userId: response.user.id,
                    name: '',
                })
            }

            toast.success('Вы успешно вошли в систему');
            navigate('/profile');
        } catch (error) {
            toast.error(parseErrorWithZod(error).message);
        }
    };

    return (
        <FormProvider {...form}>
            <Box component="form" onSubmit={handleSubmit(submitHandler)}>
                <Typography variant="h2" align="center" sx={{ mb: 6 }}>
                    Аутентификация
                </Typography>
                <Container
                    sx={{
                        display: 'flex',
                        flexFlow: 'column',
                        justifyContent: 'center',
                    }}
                    maxWidth="sm"
                >
                    <Controller
                        control={control}
                        name="email"
                        render={({ field }) => (
                            <TextField
                                {...field}
                                fullWidth
                                type="email"
                                error={!!errors.email}
                                helperText={errors.email?.message}
                                label="Email"
                                sx={{ mb: 2 }}
                            />
                        )}
                    />
                    <Controller
                        control={control}
                        name="password"
                        render={({ field }) => (
                            <TextField
                                {...field}
                                fullWidth
                                type="password"
                                autoComplete="current-password"
                                error={!!errors.password}
                                helperText={errors.password?.message}
                                label="Password"
                                sx={{ mb: 2 }}
                            />
                        )}
                    />
                    <Button
                        disabled={isSubmitted && !isValid}
                        loading={isPending}
                        type="submit"
                        variant="contained"
                    >
                        Вход
                    </Button>
                </Container>
            </Box>
        </FormProvider>
    );
}
