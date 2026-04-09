import { useState, type FC } from 'react';
import styles from './PortalShowcasePage.module.css';
import { useTheme } from '6-shared/lib/themeContext';
import { useConfirmDialog } from '6-shared/portal/ConfirmDialog/useConfirmDialog';
import { Tooltip } from '6-shared/portal/Tooltip/Tooltip';
import { TooltipPosition } from '6-shared/portal/Tooltip/TooltipPosition';
import { ConfirmDialog } from '6-shared/portal/ConfirmDialog/ConfirmDialog';
import { toast } from 'react-toastify';
import { Box, Button, Container, Typography } from '@mui/material';

export const PortalShowcasePage: FC = () => {
  const [items, setItems] = useState(['Элемент 1', 'Элемент 2', 'Элемент 3']);
  const { theme, toggleTheme } = useTheme();

  const { isOpen, options, showConfirmDialog, handleConfirm, handleCancel } =
    useConfirmDialog();

  const handleDelete = async (index: number) => {
    const confirmed = await showConfirmDialog({
      title: 'Удалить элемент?',
      description: `Вы уверены, что хотите удалить "${items[index]}"?`,
    });

    if (confirmed) {
      setItems(prev => prev.filter((_, i) => i !== index));
      toast.success('Элемент удален');
    }
  };

  const handleParentClick = () =>
      toast.success('Клик на родителя');

  return (
    <Container className={`${styles.container} ${styles[theme]}`}>
      <Box className={styles.header}>
        <Typography variant='h1'>Пример порталов</Typography>
        <Button variant='contained' onClick={toggleTheme}>
          Переключить тему ({theme === 'light' ? '🌙' : '☀️'})
        </Button>
      </Box>
      <Box
        className={styles.section}
        onClick={handleParentClick}
      >
        <Typography variant='h2'>Tooltip + Всплытие к родителю</Typography>
        <div className={styles.tooltipDemo}>
          <Tooltip
            content='Верх'
            position={TooltipPosition.TOP}
          >
            <Button variant='outlined'>Сверху</Button>
          </Tooltip>
          <Tooltip
            content='Низ'
            position={TooltipPosition.BOTTOM}
          >
            <Button variant='outlined'>Снизу</Button>
          </Tooltip>
          <Tooltip
            content='Лево'
            position={TooltipPosition.LEFT}
          >
            <Button variant='outlined'>Слева</Button>
          </Tooltip>
          <Tooltip
            content='Право'
            position={TooltipPosition.RIGHT}
          >
            <Button variant='outlined'>Справа</Button>
          </Tooltip>
        </div>
      </Box>
      <Box className={styles.section}>
        <Typography variant='h2'>Confirm Dialog</Typography>
        <Box className={styles.itemsList}>
          {items.map((item, index) => (
            <div
              key={item}
              className={styles.item}
            >
              <Typography>{item}</Typography>
              <Button
                variant='outlined'
                color='error'
                onClick={() => handleDelete(index)}
              >
                Удалить
              </Button>
            </div>
          ))}
        </Box>
      </Box>
      <ConfirmDialog
        isOpen={isOpen}
        title={options.title}
        description={options.description}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </Container>
  );
};
