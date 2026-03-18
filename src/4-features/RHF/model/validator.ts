import { z } from 'zod';

export const validationSchema = z
    .object({
        username: z.string().min(3, 'Имя пользователя должно содержать минимум 3 символа'),
        email: z.string().trim().email('Некорректный email адрес').min(1, 'Email обязателен для заполнения'),
        password: z
            .string()
            .trim()
            .min(6, 'Пароль должен содержать минимум 6 символов')
            .regex(/[A-Z]/, 'Пароль должен содержать хотя бы одну заглавную букву')
            .regex(/[a-z]/, 'Пароль должен содержать хотя бы одну строчную букву')
            .regex(/[0-9]/, 'Пароль должен содержать хотя бы одну цифру')
            .regex(/[^A-Za-z0-9]/, 'Пароль должен содержать хотя бы один специальный символ'),
        confirmPassword: z.string().min(1, 'Подтверждение пароля обязательно'),
        links: z.array(z.object({ value: z.string().url('Некорректный URL') })).min(1, 'Добавьте хотя бы одну ссылку'),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Пароли не совпадают',
        path: ['confirmPassword'],
    });
