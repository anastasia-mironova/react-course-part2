import { z } from 'zod';
import { loginFormValidatorSchema } from '../../4-features/auth/model/loginFormValidator';

export type TLoginFormValues = z.infer<typeof loginFormValidatorSchema>;

export type TUser = {
    id: string;
    email: string;
    name: string;
};

