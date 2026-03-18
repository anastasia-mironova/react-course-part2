import type { FormValues } from './types';

export const createInitialsValues = (values?: FormValues): FormValues => ({
    username: values?.username ?? '',
    email: values?.email ?? '',
    password: values?.email ?? '',
    confirmPassword: values?.confirmPassword ?? '',
    links: values?.links ?? [{ value: '' }],
});
