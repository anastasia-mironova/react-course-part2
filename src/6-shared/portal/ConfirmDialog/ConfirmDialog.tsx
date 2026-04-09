import { useContext, type FC, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import styles from './ConfirmDialog.module.css';
import { ThemeContext } from '../../lib/themeContext';
import { Box, Button, Typography } from '@mui/material';

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  description: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog: FC<ConfirmDialogProps> = ({
  isOpen,
  title,
  description,
  onConfirm,
  onCancel,
}) => {
  const { theme } = useContext(ThemeContext);

  const handleOverlayClick = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onCancel();
  };

  const dialogRoot = document.getElementById('dialog-root');

  if (!dialogRoot || !isOpen) return null;

  return createPortal(
    <div
      className={`${styles.overlay} ${styles[theme]}`}
      onClick={handleOverlayClick}
    >
      <Box className={styles.dialog}>
        <Typography>{title}</Typography>
        <p className={styles.description}>{description}</p>
        <Box className={styles.actions}>
          <Button
            variant="outlined"
            color="error"
            onClick={onCancel}
          >
            Отмена
          </Button>
          <Button
            color="success"
            variant="contained"
            onClick={onConfirm}
          >
            Подтвердить
          </Button>
        </Box>
      </Box>
    </div>,
    dialogRoot,
  );
};
