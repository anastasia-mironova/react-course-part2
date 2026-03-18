import { zodResolver } from '@hookform/resolvers/zod';
import { Box, Button, Container, Paper, Typography } from '@mui/material';
import { type FC, useMemo } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { FORMS_LS_KEY } from '6-shared/config';
import { getMessageFromError } from '6-shared/lib/common';
import { formHandler } from '6-shared/lib/forms';
import { clearLS, loadFromLS } from '6-shared/lib/localStorage';
import { FORM_LS_KEY } from '../config';
import { createInitialsValues, type FormValues, validationSchema } from '../model';
import { ControlledTextField } from './ControlledTextField';
import { Links } from './Links';
import { Password } from './Password';

export const RegistrationForm: FC = () => {
    const navigate = useNavigate();
    const initialValues = useMemo(() => {
        const valuesFromLS = loadFromLS<FormValues>({
            key: FORMS_LS_KEY,
            subTitle: FORM_LS_KEY,
        });

        return createInitialsValues(valuesFromLS);
    }, []);

    const form = useForm<FormValues>({
        defaultValues: initialValues,
        mode: 'onChange',
        resolver: zodResolver(validationSchema),
    });

    const { handleSubmit, formState } = form;

    const submitHandler = async (values: FormValues) => {
        try {
            await formHandler(values);

            toast.success('Форма успешно отправлена');

            clearLS({
                key: FORMS_LS_KEY,
                subTitle: FORM_LS_KEY,
            });

            navigate('/');
        } catch (error) {
            toast.error(getMessageFromError(error));
        }
    };

    return (
        <FormProvider {...form}>
            <Box
                component="form"
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexFlow: 'column',
                }}
                onSubmit={handleSubmit(submitHandler)}
            >
                <Paper elevation={3} sx={{ p: 4 }}>
                    <Typography component="h1" variant="h4" align="center" gutterBottom fontWeight="600" sx={{ mb: 3 }}>
                        Регистрация
                    </Typography>

                    <Typography variant="body2" align="center" color="textSecondary" sx={{ mb: 4 }}>
                        Создайте аккаунт для доступа ко всем функциям
                    </Typography>

                    <Container maxWidth="sm" sx={{ width: '100%' }}>
                        <ControlledTextField name="username" label="Имя пользователя" />
                        <ControlledTextField name="email" label="Электронная почта" />
                        <Password name="password" label="Пароль" />
                        <Password name="confirmPassword" label="Подтверждение пароля" />
                        <Links />
                        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                            <Button
                                loading={formState.isSubmitting}
                                disabled={!formState.isValid || formState.isSubmitting}
                                sx={{ mb: 2 }}
                                variant="contained"
                                type="submit"
                            >
                                Зарегистрироваться
                            </Button>
                        </Box>
                    </Container>
                </Paper>
            </Box>
        </FormProvider>
    );
};
