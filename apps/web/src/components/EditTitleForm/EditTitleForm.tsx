import { FC, useEffect, useRef } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import FormActions from '@/components/FormActions/FormActions';
import InputController from '@/components/InputController/InputController';
import { useClickOutside } from '@/hooks/useClickOutside';
import { FormValues, Props } from './types';

const EditTitleForm: FC<Props> = ({ handleClose, title, onSave, onOpen, showActions = true }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const methods = useForm<FormValues>({
    defaultValues: {
      title,
    },
  });

  const handleOnSubmit = (data: FormValues) => {
    if (data.title) {
      onSave(data.title);
      handleClose();
    }
  };

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [onOpen]);

  useClickOutside(formRef, handleClose);

  return (
    <FormProvider {...methods}>
      <form ref={formRef} onSubmit={methods.handleSubmit(handleOnSubmit)} className="w-full">
        <InputController
          ref={inputRef}
          name="title"
          className="bg-transparent p-1 h-max border-0"
        />
        {showActions && <FormActions reset submitTitle="Save" handleClose={handleClose} />}
      </form>
    </FormProvider>
  );
};

export default EditTitleForm;
