import LockIcon from '@mui/icons-material/Lock';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { IconButton, InputAdornment, TextField } from '@mui/material';

import { type FC, useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import type { FormValues } from '../model';

export const Password: FC<{ name: 'password' | 'confirmPassword'; label: string }> = ({ name, label }) => {
    const { control } = useFormContext<FormValues>();
    const [showPassword, setShowPassword] = useState({
        password: false,
        confirmPassword: false,
    });
    const handleTogglePassword = (field: 'password' | 'confirmPassword') => {
        setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }));
    };

    return (
        <Controller
            name={name}
            control={control}
            render={({ field, fieldState }) => (
                <TextField
                    {...field}
                    fullWidth
                    label={label}
                    sx={{ mb: 2 }}
                    variant="outlined"
                    type={showPassword.password ? 'text' : 'password'}
                    error={!!fieldState.error}
                    helperText={fieldState.error?.message}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <LockIcon color="action" />
                            </InputAdornment>
                        ),
                        endAdornment: (
                            <InputAdornment position="end">
                                <IconButton onClick={() => handleTogglePassword('password')} edge="end" size="small">
                                    {showPassword.password ? <VisibilityOff /> : <Visibility />}
                                </IconButton>
                            </InputAdornment>
                        ),
                    }}
                    placeholder="Введите пароль"
                />
            )}
        />
    );
};
