import { useDrop } from 'react-dnd';
import { DROP_TYPES } from '@/constants/dropTypes';
import { useOpen } from '@/hooks/useOpen';
import { useApi } from './useApi';

export const useColumn = (id: string) => {
  const { handleOpen, handleClose, open } = useOpen();
  const { updateColumnTitleMutation } = useApi();
  const [{ isOver }, drop] = useDrop({
    accept: DROP_TYPES.TASK,
    drop: () => ({ id }),
    collect: (monitor) => ({ isOver: monitor.isOver() }),
  });

  const handleUpdateColumnTitle = (newTitle: string) => {
    updateColumnTitleMutation({ id, title: newTitle });
  };

  return {
    handleOpen,
    handleClose,
    handleUpdateColumnTitle,
    open,
    drop,
    isOver,
  };
};
