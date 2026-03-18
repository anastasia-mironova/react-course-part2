import { TextField } from '@mui/material';

import type { FC } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import type { FormValues } from '../model';

export const ControlledTextField: FC<{ name: 'username' | 'email'; label: string }> = ({ name, label }) => {
    const { control } = useFormContext<FormValues>();

    return (
        <Controller
            name={name}
            control={control}
            render={({ field, fieldState }) => (
                <TextField
                    {...field}
                    sx={{ mb: 2 }}
                    fullWidth
                    label={label}
                    variant="outlined"
                    error={!!fieldState.error}
                    helperText={fieldState.error?.message}
                />
            )}
        />
    );
};
