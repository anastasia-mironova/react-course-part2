import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { Box, Button, IconButton, TextField } from '@mui/material';
import type { FC } from 'react';
import { Controller, useFieldArray, useFormContext, useFormState, useWatch } from 'react-hook-form';
import type { FormValues } from '../model';

export const Links: FC = () => {
    const { control } = useFormContext<FormValues>();
    const {
        fields: linksValues,
        append: linkAppend,
        remove: linkRemove,
    } = useFieldArray<FormValues>({
        name: 'links',
    });

    const { errors } = useFormState<FormValues>({
        name: 'links',
    });

    const links = useWatch({ name: 'links', control });

    return (
        <>
            {linksValues.map((skill, index) => (
                <Box key={skill.id} sx={{ display: 'flex', mb: 2, alignItems: 'flex-start' }}>
                    <Controller
                        name={`links.${index}.value` as const}
                        control={control}
                        render={({ field, fieldState }) => (
                            <TextField
                                {...field}
                                sx={{ mb: 2 }}
                                fullWidth
                                label={`Ссылка ${index + 1}`}
                                variant="outlined"
                                error={!!fieldState.error}
                                helperText={fieldState.error?.message}
                            />
                        )}
                    />

                    {!!index && (
                        <IconButton
                            onClick={() => linkRemove(index)}
                            sx={{ ml: 2, mt: '12px' }}
                            color="error"
                            size="small"
                        >
                            <DeleteIcon />
                        </IconButton>
                    )}
                </Box>
            ))}

            <Button
                disabled={!!errors.links || links.some((link) => !link.value.trim())}
                onClick={() => linkAppend({ value: '' })}
                color="primary"
                sx={{ mb: 4 }}
                startIcon={<AddIcon />}
            >
                Добавить навык
            </Button>
        </>
    );
};
